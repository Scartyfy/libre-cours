/* Libre Cours — application : dossier, cartographie, grille, sources, documentation, désinstallation */
(async function () {
  const LC = window.LC;
  const { api, rendre, echapper, infosEntretien, carteSVG, IA, STATUT, categorieStatut, libelle } = LC;
  const $ = s => document.querySelector(s);
  const T = k => LC.T(k);
  const q = new URLSearchParams(location.search);
  const installation = await api.etat();
  const langue = q.get('langue') || installation?.langue || 'fr';
  LC.setLangue(langue);
  const data = await api.contenu(langue);
  const { projet, enquetes, grille, fichiers, transcriptions } = data;
  const ctx = data;
  const personnes = enquetes.personnes;
  document.title = projet.nom;
  $('#logo-nom').textContent = projet.nom.toUpperCase();

  // ---------- Onglets (ordre : Dossier, Cartographie, Grille, Sources, Making-of) ----------
  const ong = T('onglets');
  document.querySelectorAll('#onglets button').forEach(b => { b.textContent = ong[b.dataset.vue]; b.onclick = () => montrer(b.dataset.vue); });
  function montrer(vue) {
    document.querySelectorAll('#onglets button').forEach(b => b.classList.toggle('actif', b.dataset.vue === vue));
    document.querySelectorAll('.vue').forEach(v => { v.hidden = v.id !== 'vue-' + vue; });
  }
  $('#btn-langue').textContent = T('langue');
  $('#btn-langue').onclick = async () => {
    const autre = langue === 'fr' ? 'en' : 'fr';
    await api.langue(autre);
    const u = new URL(location.href); u.searchParams.set('langue', autre); location.href = u.toString();
  };

  // ---------- Lecteur d'entretien (avec passage surligné) ----------
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  function lireEntretien(id, extrait) {
    if (!transcriptions[id]) return;
    $('#lecteur-titre').textContent = `entretiens/${id}.md`;
    $('#lecteur-texte').innerHTML = rendre(transcriptions[id], ctx);
    $('#lecteur').hidden = false;
    $('#lecteur-texte').scrollTop = 0;
    if (!extrait) return;
    const mots = norm(extrait).split(' ');
    const paras = [...$('#lecteur-texte').querySelectorAll('p')];
    const textes = paras.map(p => norm(p.textContent));
    for (let n = Math.min(6, mots.length); n >= 2; n--) {
      for (let s = 0; s + n <= mots.length; s++) {
        const bout = mots.slice(s, s + n).join(' ');
        const k = textes.findIndex(t => t.includes(bout));
        if (k >= 0) { paras[k].classList.add('surligne'); paras[k].scrollIntoView({ block: 'center' }); return; }
      }
    }
  }
  $('#lecteur-fermer').onclick = () => { $('#lecteur').hidden = true; };
  $('#lecteur').addEventListener('click', e => { if (e.target.id === 'lecteur') $('#lecteur').hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#lecteur').hidden = true; });

  // Liens internes : verbatims → entretien, personnes → cartographie
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-entretien]');
    if (a) { e.preventDefault(); lireEntretien(a.dataset.entretien, a.dataset.extrait); return; }
    const p = e.target.closest('[data-personne]');
    if (p && !p.closest('#carte')) { e.preventDefault(); montrer('carte'); choisir(p.dataset.personne); }
  });

  // ---------- Dossier complet ----------
  const installes = installation?.composants ? projet.composants.filter(c => installation.composants.includes(c.id)) : projet.composants;
  const ordre = [projet.etapes.bienvenue, projet.etapes.licence, ...installes.filter(c => c.fichier).map(c => c.fichier)];
  const lecture = $('#lecture');
  lecture.innerHTML = [...new Set(ordre)].map(f => rendre(fichiers[f] || '', ctx)).join('');
  const titres = [...lecture.querySelectorAll('h1, h2, h3')];
  titres.forEach((h, k) => { h.id = 't' + k; });
  lecture.querySelectorAll('li.hypothese').forEach(li => { li.id = 'hyp-' + li.dataset.h; });
  $('#sommaire').innerHTML = `<span class="etiquette">${T('sommaire')}</span>` +
    titres.map(h => `<a class="${h.tagName === 'H3' ? 'niv3' : 'niv2'}" data-cible="${h.id}">${echapper(h.textContent)}</a>`).join('');
  $('#sommaire').addEventListener('click', e => { const a = e.target.closest('a[data-cible]'); if (a) document.getElementById(a.dataset.cible).scrollIntoView({ block: 'start' }); });
  lecture.addEventListener('scroll', () => {
    const haut = lecture.getBoundingClientRect().top + 60;
    let actif = titres[0];
    for (const h of titres) if (h.getBoundingClientRect().top <= haut) actif = h;
    document.querySelectorAll('#sommaire a').forEach(a => a.classList.toggle('actif', a.dataset.cible === actif?.id));
  });

  // Renvois internes cliquables : « 2.1 », « partie 3 », « (H5) »
  const cibleSection = num => titres.find(t => t.tagName === 'H3' && t.textContent.trim().startsWith(num));
  const ciblePartie = n => titres.find(t => t.tagName === 'H2' && new RegExp(`^(Partie|Part)\\s*${n}\\b`).test(t.textContent.trim()));
  const walker = document.createTreeWalker(lecture, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('h1,h2,h3,h4,h5,a,figure,table,code') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const noeuds = []; while (walker.nextNode()) noeuds.push(walker.currentNode);
  const RE = /\b([1-3]\.[12])\b|\b((?:[Pp]artie|[Pp]art)\s+([1-3]))\b|\((H\d{1,2}[ab]?)\)/g;
  for (const n of noeuds) {
    if (!RE.test(n.nodeValue)) continue; RE.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, m;
    while ((m = RE.exec(n.nodeValue))) {
      let cible = null;
      if (m[1]) cible = cibleSection(m[1]); else if (m[2]) cible = ciblePartie(m[3]); else if (m[4]) cible = document.getElementById('hyp-' + m[4]);
      if (!cible) continue;
      frag.append(n.nodeValue.slice(last, m.index));
      const a = document.createElement('a'); a.className = 'lien-section'; a.textContent = m[0]; a.dataset.cible = cible.id || '';
      a.onclick = () => { cible.scrollIntoView({ block: 'start' }); cible.classList.remove('flash'); void cible.offsetWidth; cible.classList.add('flash'); };
      frag.append(a); last = m.index + m[0].length;
    }
    if (last) { frag.append(n.nodeValue.slice(last)); n.replaceWith(frag); }
  }

  // ---------- Cartographie ----------
  $('#carte-titre').textContent = T('carteTitre'); $('#carte-chapo').textContent = T('carteChapo');
  $('#lib-couleur').textContent = T('couleur');
  document.querySelector('[data-couleur=ia]').textContent = T('ia'); document.querySelector('[data-couleur=statut]').textContent = T('statut');
  let mode = 'ia', choisi = null;
  function dessinerCarte() {
    const svg = $('#carte');
    svg.innerHTML = carteSVG(personnes, { mode, choisi });
    svg.querySelectorAll('.point').forEach(g => { g.onclick = () => choisir(g.dataset.personne); g.onkeydown = e => { if (e.key === 'Enter') choisir(g.dataset.personne); }; });
    const dico = mode === 'ia' ? IA : STATUT;
    const presents = new Set(personnes.map(p => mode === 'ia' ? p.iaCamp : categorieStatut(p.statut)));
    $('#legende').innerHTML = Object.entries(dico).filter(([k]) => presents.has(k)).map(([, v]) => `<span class="tag" style="background:${v.f};color:${v.c}">■ ${libelle(v)}</span>`).join('');
    $('#note-carte').textContent = T('notePos');
  }
  function choisir(id) {
    choisi = id; dessinerCarte();
    const p = personnes.find(x => x.id === id); if (!p) return;
    $('#fiche').innerHTML = `
      <h2 class="fiche-nom">${echapper(p.nom)}</h2>
      <p class="fiche-role">${echapper(p.role)}</p>
      <p class="fiche-entretien">${echapper(infosEntretien(p.id, ctx))}${transcriptions[p.id] ? `<br><a data-entretien="${p.id}">${T('lireEntretien')}</a>` : ''}</p>
      ${grille.blocs.map(b => `<div class="trait-bloc">${b.num} · ${echapper(b.titre)}</div>` + b.dimensions.map(d => `<div class="trait"><span class="etiquette"><span class="num-dim">${d}</span> ${echapper(grille.dimensions[d])}</span><span class="valeur">${echapper(grille.valeurs[p.id]?.[d] || '')}</span></div>`).join('')).join('')}
      <h3>${T('verbatims')}</h3>
      ${p.verbatims.map(v => `<p class="citation">« ${echapper(v.texte)} »<span class="meta">${T('partie')} <a class="lien-section-carte" data-section="${v.partie}">${v.partie}</a>${transcriptions[p.id] ? ` · <a data-entretien="${p.id}" data-extrait="${echapper(v.texte.split(' ').slice(0, 8).join(' '))}">${T('lireDansEntretien')}</a>` : ''}</span></p>`).join('')}`;
    $('#fiche').scrollTop = 0;
    $('#fiche').querySelectorAll('[data-section]').forEach(a => a.onclick = () => { montrer('dossier'); const c = cibleSection(a.dataset.section); if (c) { c.scrollIntoView({ block: 'start' }); c.classList.add('flash'); } });
  }
  document.querySelectorAll('#bascule-couleur button').forEach(b => b.onclick = () => {
    mode = b.dataset.couleur; document.querySelectorAll('#bascule-couleur button').forEach(x => x.classList.toggle('actif', x === b)); dessinerCarte();
  });
  dessinerCarte();
  $('#fiche').innerHTML = `<div class="fiche-vide">${T('selection').toUpperCase()}</div>`;

  // ---------- Grille ----------
  $('#grille-titre').textContent = T('grilleTitre'); $('#grille-chapo').textContent = T('grilleChapo');
  $('#grille-complete').innerHTML = rendre(':::grille tout\n:::\n', ctx);

  // ---------- Sources ----------
  const annexes = fichiers['95-annexes.md'] || '';
  const reseau = annexes.slice(annexes.search(/^### (Réseau|Network)/m));
  const p3 = fichiers['30-partie-3.md'] || '';
  const sourcesHyp = (p3.match(/^##### Sources[^\n]*\n([\s\S]*?)(?=^##### |(?![\s\S]))/m) || [])[1] || '';
  $('#sources').innerHTML = `<h1>${T('sourcesTitre')}</h1>
    <h3>${T('sourcesEntretiens')}</h3>
    <ul class="liste-entretiens">${personnes.map((p, k) => `<li><span class="num">${String(k + 1).padStart(2, '0')}</span><div>
      <div class="nom"><a data-personne="${p.id}">${echapper(p.nom)}</a></div><div>${echapper(p.role)}</div>
      <div class="meta">${echapper(infosEntretien(p.id, ctx))}${transcriptions[p.id] ? ` · <a data-entretien="${p.id}">${T('lireEntretien')}</a>` : ''}</div></div></li>`).join('')}</ul>
    ${rendre(reseau.replace(/^### /m, '### '), ctx)}
    ${sourcesHyp ? `<h3>${langue === 'fr' ? 'Sources de la partie 3' : 'Sources for Part 3'}</h3>${rendre(sourcesHyp, ctx)}` : ''}
    <div class="apropos">
      <span class="etiquette">${T('apropos')}</span>${echapper(projet.nom)} ${echapper(projet.version)} — ${echapper(projet.sousTitre)}<br>${echapper(projet.auteurs.join(', '))}<br>${echapper(projet.responsable)} · ${echapper(projet.ecole || '')}
      ${installation?.dossier ? `<span class="etiquette">${T('installeDans')}</span><code>${echapper(installation.dossier)}</code>` : ''}
      <div style="margin-top:12px;display:flex;gap:8px">${installation?.dossier ? `<button class="w95" id="ouvrir-dossier">${T('ouvrirDossier')}</button>` : ''}<button class="w95" id="reinstaller">${T('reinstaller')}</button></div>
    </div>`;
  $('#ouvrir-dossier')?.addEventListener('click', () => api.ouvrirDossier(installation.dossier));
  $('#reinstaller').onclick = () => api.reinstaller();

  // ---------- Making-of ----------
  $('#making').innerHTML = rendre(fichiers[projet.makingOf] || '', ctx);

  // ---------- Désinstaller : remerciements, puis désinstallation réelle ----------
  function vueAdieu() {
    $('#adieu').innerHTML = `
      <canvas id="adieu-globe" width="360" height="360"></canvas>
      <h1 class="titre-adieu">${T('merciTitre')}</h1>
      <p class="adieu-texte">${T('merciTexte')}</p>
      <p class="adieu-texte discret">${T('merciLibre')}</p>
      <p class="adieu-credits">${echapper(projet.auteurs.join(' · '))}<br>${echapper(projet.ecole || '')}</p>
      <div class="adieu-action">
        <p class="adieu-texte">${echapper(T('desinstTexte')(installation?.dossier))}</p>
        <button class="w95 principal" id="btn-desinstaller">${T('desinstBtn')}</button>
      </div>`;
    LC.trame($('#adieu-globe'), LC.dessinGlobe(0.4));
    $('#btn-desinstaller').onclick = () => { $('#voile-desinst').hidden = false; };
  }
  $('#q-desinst').textContent = T('desinstConfirme'); $('#q-desinst-note').textContent = T('desinstNote');
  $('#desinst-oui').textContent = T('oui'); $('#desinst-non').textContent = T('non');
  $('#desinst-non').onclick = () => { $('#voile-desinst').hidden = true; };
  $('#desinst-oui').onclick = async () => {
    $('#voile-desinst').hidden = true;
    const r = await api.desinstaller();
    if (!r.ok) { $('.adieu-action').innerHTML = `<p class="adieu-texte">${echapper(r.erreur || '')}</p>`; return; }
    document.querySelectorAll('#onglets button').forEach(b => { b.disabled = true; });
    $('#adieu').innerHTML = `<h1 class="titre-adieu">${T('auRevoir')}</h1><p class="adieu-texte">${T('auRevoirTexte')}</p>
      <div class="adieu-action"><button class="w95 principal" data-fenetre="fermer">${T('fermer')}</button></div>`;
  };
  vueAdieu();

  montrer(q.get('vue') || 'dossier');
  if (q.get('choisir')) { montrer('carte'); choisir(q.get('choisir')); }
  if (q.get('entretien')) lireEntretien(q.get('entretien'), q.get('extrait'));
})();
