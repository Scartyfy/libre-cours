/* Libre Cours — application installée : cartographie, fiches, lecture du dossier */
(async function () {
  const { api, rendre, echapper, infosEntretien } = window.LC;
  const $ = s => document.querySelector(s);
  const { projet, enquetes, grille, fichiers, transcriptions = {} } = await api.contenu();
  const installation = await api.etat();
  const personnes = enquetes.personnes;
  const ctx = { enquetes, grille, transcriptions };
  document.title = projet.nom;
  $('#logo-nom').textContent = projet.nom.toUpperCase();

  // ---------- Onglets ----------
  function montrer(vue) {
    document.querySelectorAll('#onglets button').forEach(b => b.classList.toggle('actif', b.dataset.vue === vue));
    document.querySelectorAll('.vue').forEach(v => { v.hidden = v.id !== 'vue-' + vue; });
  }
  document.querySelectorAll('#onglets button').forEach(b => b.onclick = () => montrer(b.dataset.vue));

  // ---------- Cartographie (SVG partagé avec l'installateur) ----------
  const { IA, STATUT, categorieStatut, carteSVG } = window.LC;
  let modeCouleur = 'ia';
  let choisi = null;

  function dessinerCarte() {
    const svg = $('#carte');
    svg.innerHTML = carteSVG(personnes, { mode: modeCouleur, choisi });
    svg.querySelectorAll('.point').forEach(g => g.addEventListener('click', () => choisir(g.dataset.id)));
    const dico = modeCouleur === 'ia' ? IA : STATUT;
    const presents = new Set(personnes.map(p => modeCouleur === 'ia' ? p.iaCamp : categorieStatut(p.statut)));
    $('#legende').innerHTML = Object.entries(dico).filter(([k]) => presents.has(k))
      .map(([, v]) => `<span class="tag" style="background:${v.f};color:${v.c}"><i style="background:${v.c}"></i>${v.lib}</span>`).join('');
    $('#note-carte').textContent = 'Positions d\u2019après la partie 1.2';
  }

  // ---------- Lecteur d'entretien ----------
  function lireEntretien(id) {
    const p = personnes.find(x => x.id === id); if (!p || !transcriptions[id]) return;
    $('#lecteur-titre').textContent = `entretiens/${id}.md`;
    $('#lecteur-texte').innerHTML = rendre(transcriptions[id], ctx);
    $('#lecteur-texte').scrollTop = 0;
    $('#lecteur').hidden = false;
  }
  $('#lecteur-fermer').onclick = () => { $('#lecteur').hidden = true; };
  $('#lecteur').addEventListener('click', e => { if (e.target.id === 'lecteur') $('#lecteur').hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#lecteur').hidden = true; });

  // ---------- Fiche personne ----------
  function choisir(id) {
    choisi = id;
    const p = personnes.find(x => x.id === id);
    dessinerCarte();
    if (!p) return;
        $('#fiche').innerHTML = `
      <div class="retro-barre"><button class="retro-btn" id="fiche-fermer" title="Fermer">×</button><span class="retro-btn">□</span><span class="retro-btn">_</span><span class="titre">fiches/${p.id}.txt</span></div>
      <div class="fiche-corps scroll">
        <h2 class="fiche-nom">${echapper(p.nom)}</h2>
        <p class="fiche-role">${echapper(p.role)}</p>
        <div class="fiche-traits">
          ${grille ? grille.blocs.map(b => `<div class="trait-bloc">${b.num} · ${echapper(b.titre)}</div>` + b.dimensions.map(d => `<div class="trait"><span class="etiquette"><span class="num-dim">${d}</span> ${echapper(grille.dimensions[d])}</span><span>${echapper(grille.valeurs[p.id]?.[d] || '')}</span></div>`).join('')).join('') : ''}
        </div>
        ${transcriptions[p.id] ? `<div class="fiche-actions"><button class="w95 petit" id="fiche-entretien">Lire l'entretien complet</button> <span class="discret">${echapper(infosEntretien(transcriptions[p.id]))}</span></div>` : ''}
        <h3>Verbatims</h3>
        ${p.verbatims.map(v => `<div class="citation">« ${echapper(v.texte)} »<br><button class="w95 petit lien-partie" data-partie="${v.partie}">Lire la partie ${v.partie}</button></div>`).join('')}
      </div>`;
    $('#fiche-fermer').onclick = () => { choisi = null; ficheVide(); dessinerCarte(); };
    $('#fiche-entretien')?.addEventListener('click', () => lireEntretien(p.id));
    $('#fiche').querySelectorAll('.lien-partie').forEach(b => b.onclick = () => allerPartie(b.dataset.partie));
  }
  function ficheVide() {
    $('#fiche').innerHTML = `<div class="retro-barre"><span class="retro-btn">×</span><span class="retro-btn">□</span><span class="retro-btn">_</span><span class="titre">fiches/</span></div>
      <div class="fiche-vide">SÉLECTIONNEZ<br>UN·E ENQUÊTÉ·E<br></div>`;
  }

  document.querySelectorAll('#bascule-couleur button').forEach(b => b.onclick = () => {
    modeCouleur = b.dataset.couleur;
    document.querySelectorAll('#bascule-couleur button').forEach(x => x.classList.toggle('actif', x === b));
    dessinerCarte(); if (choisi) choisir(choisi);
  });

  // ---------- Grille des enquêté·es ----------
  const initiales = n => n.split(/[\s.-]+/).filter(Boolean).slice(0, 2).map(m => m[0]).join('').toUpperCase();
  $('#grille-personnes').innerHTML = personnes.map(p => `
    <div class="carte-personne" data-id="${p.id}">
      <div class="cp-haut"><div class="initiales">${echapper(initiales(p.nom))}</div><div><div class="cp-nom">${echapper(p.nom)}</div><div class="cp-role">${echapper(p.role)}</div></div></div>
      <div class="cp-tags">
        <span class="tag gris">${echapper(p.porte)}</span>
        <span class="tag" style="background:${STATUT[categorieStatut(p.statut)].f};color:${STATUT[categorieStatut(p.statut)].c}">${echapper(p.statut)}</span>
        <span class="tag" style="background:${IA[p.iaCamp].f};color:${IA[p.iaCamp].c}">IA : ${echapper(p.ia)}</span>
      </div>
      <div class="cp-citation">« ${echapper(p.verbatims[0].texte)} »</div>
      <div class="cp-actions">
        <button class="w95 petit" data-carte="${p.id}">Voir sur la carte</button>
        ${transcriptions[p.id] ? `<button class="w95 petit" data-entretien="${p.id}">Lire l'entretien</button>` : ''}
      </div>
    </div>`).join('');
  document.querySelectorAll('[data-carte]').forEach(b => b.onclick = () => { montrer('carte'); choisir(b.dataset.carte); });
  document.querySelectorAll('[data-entretien]').forEach(b => b.onclick = () => lireEntretien(b.dataset.entretien));

  // ---------- Dossier complet ----------
  const installes = installation?.composants ? projet.composants.filter(c => installation.composants.includes(c.id)) : projet.composants;
  const ordre = [projet.etapes.bienvenue, projet.etapes.licence, ...installes.filter(c => c.fichier).map(c => c.fichier)];
  $('#lecture').innerHTML = [...new Set(ordre)].map(f => rendre(fichiers[f] || '', ctx)).join('<hr class="separateur">');
  const titres = [...$('#lecture').querySelectorAll('h1, h2, h3')];
  titres.forEach((h, k) => { h.id = 't' + k; });
  $('#sommaire').innerHTML = '<span class="etiquette">Sommaire</span>' + titres.map(h => {
    const niv = h.tagName === 'H3' ? 'niv3' : 'niv2';
    return `<a class="${niv}" data-cible="${h.id}">${echapper(h.textContent)}</a>`;
  }).join('');
  $('#sommaire').addEventListener('click', e => {
    const a = e.target.closest('a[data-cible]'); if (!a) return;
    document.getElementById(a.dataset.cible).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#lecture').addEventListener('scroll', () => {
    const haut = $('#lecture').getBoundingClientRect().top + 40;
    let actif = titres[0];
    for (const h of titres) if (h.getBoundingClientRect().top <= haut) actif = h;
    document.querySelectorAll('#sommaire a').forEach(a => a.classList.toggle('actif', a.dataset.cible === actif?.id));
  });
  function allerPartie(num) {
    montrer('dossier');
    const h = titres.find(t => t.tagName === 'H3' && t.textContent.trim().startsWith(num));
    if (h) { h.scrollIntoView({ block: 'start' }); h.classList.remove('surligne'); void h.offsetWidth; h.classList.add('surligne'); }
  }

  // ---------- Grille complète ----------
  $('#grille-complete').innerHTML = rendre(':::grille tout\n:::\n', ctx);

  // ---------- Sources & crédits ----------
  $('#annexes').innerHTML = rendre(fichiers['95-annexes.md'] || '', ctx);
  $('#credits').innerHTML = `
    <span class="etiquette">Programme</span>${echapper(projet.nom)} ${echapper(projet.version)} — ${echapper(projet.sousTitre)}
    <span class="etiquette">Auteur·ices</span>${projet.auteurs.map(echapper).join('<br>')}
    <span class="etiquette">Responsable</span>${echapper(projet.responsable)}
    <span class="etiquette">Licence</span>Textes : CC BY-SA 4.0 · Code : GPL-3.0 ou ultérieure · Polices : SIL OFL (VT323, IBM Plex)
    <span class="etiquette">Fabriqué avec</span>Electron, marked — logiciels libres
    ${installation ? `<span class="etiquette">Installé dans</span><code>${echapper(installation.dossier)}</code>` : ''}
    <div class="actions">
      ${installation ? '<button class="w95" id="ouvrir-dossier">Ouvrir le dossier</button>' : ''}
      <button class="w95" id="reinstaller">Réinstaller…</button>
    </div>`;
  $('#ouvrir-dossier')?.addEventListener('click', () => api.ouvrirDossier(installation.dossier));
  $('#reinstaller').onclick = () => api.reinstaller();

  dessinerCarte();
  ficheVide();
  const q = new URLSearchParams(location.search);
  if (q.get('vue')) montrer(q.get('vue'));
  if (q.get('choisir')) choisir(q.get('choisir'));
  if (q.get('entretien')) lireEntretien(q.get('entretien'));
})();
