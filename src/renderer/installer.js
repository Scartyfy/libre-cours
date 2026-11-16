/* Libre Cours — assistant d'installation */
(async function () {
  const LC = window.LC;
  const { api, rendre, planPartie, echapper, trame, dessinGlobe, dessinCopyleft } = LC;
  const $ = s => document.querySelector(s);
  const T = k => LC.T(k);

  // ---------- 0. Choix de la langue ----------
  const etatPrecedent = await api.etat();
  if (etatPrecedent?.langue === 'en') document.querySelector('input[name=langue][value=en]').checked = true;
  const qs = new URLSearchParams(location.search);
  if (qs.get('langue')) document.querySelector(`input[name=langue][value=${qs.get('langue')}]`).checked = true;
  if (!qs.get('langue')) await new Promise(res => {
    $('#langue-ok').onclick = res;
    document.addEventListener('keydown', function k(e) { if (e.key === 'Enter' && !$('#choix-langue').hidden) { document.removeEventListener('keydown', k); res(); } });
  });
  const langue = document.querySelector('input[name=langue]:checked').value;
  LC.setLangue(langue);
  await api.langue(langue);
  $('#choix-langue').hidden = true;
  $('#assistant').hidden = false;

  const data = await api.contenu(langue);
  const { projet, enquetes, fichiers } = data;
  const ctx = data;
  const ETAPES = ['bienvenue', 'licence', 'dossier', 'composants', 'installation', 'fin'];
  const etat = {
    i: 0, max: 0, licenceLue: false, licenceAcceptee: false,
    dossier: await api.dossierDefaut(),
    composants: new Set(projet.composants.map(c => c.id)),
    selection: projet.composants[0].id,
    enCours: false, installee: false, resultat: null, lancer: true, ouvrirDossier: false,
  };
  document.title = projet.nom;
  $('#entete').textContent = `${T('installation')} — ${projet.nom} ${projet.version}`;
  $('#btn-annuler').textContent = T('annuler');
  $('#q-quitter').textContent = T('quitter'); $('#q-quitter-note').textContent = T('quitterNote');
  $('#annuler-oui').textContent = T('oui'); $('#annuler-non').textContent = T('non');

  // ---------- Étapes cliquables ----------
  const accessible = k => !etat.enCours && (etat.installee ? k >= 4 : k <= etat.max && k < 4);
  function dessinerEtapes() {
    $('#etapes').innerHTML = T('etapes').map((nom, k) =>
      `<button class="etape ${k === etat.i ? 'active' : ''} ${accessible(k) && k !== etat.i ? 'accessible' : ''}" data-k="${k}" ${accessible(k) ? '' : 'disabled'}><span class="num">${String(k + 1).padStart(2, '0')}</span>${nom}</button>`).join('');
    $('#etapes').querySelectorAll('.etape.accessible').forEach(b => b.onclick = () => aller(+b.dataset.k));
  }

  // ---------- Visuels tramés ----------
  let anim = null;
  const visuel = (type, legende) => `<div class="visuel"><canvas data-visuel="${type}" width="440" height="560"></canvas><div class="legende">${legende}</div></div>`;
  function peindre() {
    if (anim) { clearInterval(anim); anim = null; }
    document.querySelectorAll('canvas[data-visuel]').forEach(c => {
      if (c.dataset.visuel === 'globe') { let r = 0; const f = () => { trame(c, dessinGlobe(r)); r += 0.06; }; f(); anim = setInterval(f, 140); }
      else trame(c, dessinCopyleft);
    });
  }

  const corps = $('#corps');
  const vues = {
    bienvenue() {
      corps.className = 'corps-etape';
      corps.innerHTML = visuel('globe', langue === 'fr' ? 'BIENVENUE<br>DANS LE COMMUN' : 'WELCOME<br>TO THE COMMONS') + `
        <div class="colonne">
          <h1 class="titre-vt">${echapper(T('bienvenueTitre')(projet.nom))}</h1>
          <p class="chapo">${T('bienvenueChapo')}</p>
          <div class="lecture-zone scroll texte">${rendre(fichiers[projet.etapes.bienvenue], ctx)}</div>
        </div>`;
      $('#pied-info').textContent = projet.auteurs.join(', ');
    },
    licence() {
      corps.className = 'corps-etape pleine';
      corps.innerHTML = `
        <div class="colonne">
          <h1 class="titre-vt">${T('licenceTitre')}</h1>
          <p class="chapo">${T('licenceChapo')}</p>
          <div class="lecture-zone scroll texte" id="licence">${rendre(fichiers[projet.etapes.licence], ctx)}</div>
          <div class="choix">
            <label class="${etat.licenceLue ? '' : 'desactive'}" id="lab-ok"><input type="radio" name="lic" value="ok" ${etat.licenceAcceptee ? 'checked' : ''} ${etat.licenceLue ? '' : 'disabled'}> ${T('accepte')}
              ${etat.licenceLue ? '' : `<span class="indice" id="indice">${T('lireBas')} ↓</span>`}</label>
            <label><input type="radio" name="lic" value="non" ${etat.licenceAcceptee ? '' : 'checked'}> ${T('refuse')}</label>
          </div>
        </div>`;
      const box = $('#licence');
      const verifier = () => {
        if (!etat.licenceLue && box.scrollTop + box.clientHeight >= box.scrollHeight - 24) {
          etat.licenceLue = true; $('#lab-ok').classList.remove('desactive'); $('#lab-ok input').disabled = false; $('#indice')?.remove();
        }
      };
      box.addEventListener('scroll', verifier); verifier();
      corps.querySelectorAll('input[name=lic]').forEach(r => r.addEventListener('change', () => { etat.licenceAcceptee = r.value === 'ok' && r.checked; boutons(); }));
      $('#pied-info').textContent = projet.ecole || '';
    },
    dossier() {
      corps.className = 'corps-etape pleine';
      corps.innerHTML = `
        <div class="colonne">
          <h1 class="titre-vt">${T('dossierTitre')}</h1>
          <p class="chapo">${echapper(T('dossierChapo')(projet.nom))}</p>
          <div class="champ"><div class="valeur" id="valeur-dossier">${echapper(etat.dossier)}</div><button class="w95" id="parcourir">${T('parcourir')}</button></div>
          <div class="mesures">
            <div class="mesure"><div class="chiffre">${enquetes.personnes.length}</div><span class="etiquette">${T('entretiens')}</span></div>
            <div class="mesure"><div class="chiffre">12</div><span class="etiquette">${T('dimensions')}</span></div>
            <div class="mesure"><div class="chiffre">4</div><span class="etiquette">${T('libertes')}</span></div>
          </div>
          <p class="note-dossier">${T('dossierNote')}</p>
        </div>`;
      $('#parcourir').onclick = async () => { const d = await api.choisirDossier(etat.dossier); if (d) { etat.dossier = d; $('#valeur-dossier').textContent = d; } };
      $('#pied-info').textContent = '';
    },
    composants() {
      corps.className = 'corps-etape pleine';
      const liste = projet.composants.map((c, k) => `
        <div class="noeud ${etat.selection === c.id ? 'choisi' : ''}" data-comp="${c.id}">
          <input type="checkbox" data-coche="${c.id}" ${etat.composants.has(c.id) ? 'checked' : ''} ${c.requis ? 'disabled' : ''}>
          <span class="num-partie">${k < 3 ? k + 1 : '·'}</span>
          <span class="lib">${echapper(c.titre)}</span><span class="poids">${c.requis ? T('requis') : T('facultatif')}</span>
        </div>`).join('');
      corps.innerHTML = `
        <div class="colonne">
          <h1 class="titre-vt">${T('composantsTitre')}</h1>
          <p class="chapo">${T('composantsChapo')}</p>
          <div class="plan"><div class="plan-liste">${liste}</div><div class="plan-detail scroll" id="plan-detail"></div></div>
        </div>`;
      detailComposant();
      corps.querySelectorAll('.noeud').forEach(n => n.addEventListener('click', e => {
        if (e.target.matches('input')) return;
        etat.selection = n.dataset.comp;
        corps.querySelectorAll('.noeud').forEach(x => x.classList.toggle('choisi', x === n));
        detailComposant();
      }));
      corps.querySelectorAll('input[data-coche]').forEach(c => c.addEventListener('change', () => {
        c.checked ? etat.composants.add(c.dataset.coche) : etat.composants.delete(c.dataset.coche); infoComposants();
      }));
      infoComposants();
    },
    installation() {
      corps.className = 'corps-etape pleine';
      const phases = langue === 'fr' ? ['Préparation', 'Textes', 'Données', 'Images', 'Transcriptions', 'Fin'] : ['Preparing', 'Texts', 'Data', 'Images', 'Transcriptions', 'Done'];
      corps.innerHTML = `
        <div class="installation">
          <h1 class="titre-vt">${echapper(T('installTitre')(projet.nom))}</h1>
          <p class="chapo">${T('installChapo')}</p>
          <div class="phases" id="phases">${phases.map((p, k) => `<div class="phase" data-p="${k}">${String(k + 1).padStart(2, '0')} ${p}</div>`).join('')}</div>
          <div class="statut"><span id="statut-fichier">…</span><span id="compteur"></span></div>
          <div class="journal" id="journal"></div>
          <div class="commandes-install"><button class="w95 petit" id="avance">${T('avance')}</button></div>
        </div>`;
      $('#pied-info').textContent = '';
      lancerInstallation();
    },
    fin() {
      corps.className = 'corps-etape';
      const comp = projet.composants.filter(c => etat.composants.has(c.id)).map(c => `<li>${echapper(c.titre)}</li>`).join('');
      corps.innerHTML = visuel('globe', langue === 'fr' ? 'INSTALLATION<br>TERMINÉE' : 'SETUP<br>COMPLETE') + `
        <div class="colonne">
          <h1 class="titre-vt">${echapper(T('finTitre')(projet.nom))}</h1>
          <p class="chapo">${echapper(T('finChapo')(etat.dossier))}</p>
          <ul class="fin-liste">${comp}</ul>
          <p class="chapo">${T('finSuite')}</p>
          <div class="fin-options">
            <label><input type="checkbox" id="opt-lancer" ${etat.lancer ? 'checked' : ''}> ${echapper(T('lancer')(projet.nom))}</label>
            <label><input type="checkbox" id="opt-dossier" ${etat.ouvrirDossier ? 'checked' : ''}> ${T('ouvrirDossier')}</label>
          </div>
        </div>`;
      $('#opt-lancer').onchange = e => { etat.lancer = e.target.checked; };
      $('#opt-dossier').onchange = e => { etat.ouvrirDossier = e.target.checked; };
      $('#pied-info').textContent = T('merci');
    },
  };

  function infoComposants() { $('#pied-info').textContent = T('selectionnes')(etat.composants.size, projet.composants.length); }

  function detailComposant() {
    const c = projet.composants.find(x => x.id === etat.selection);
    const el = $('#plan-detail');
    if (c.dossier === 'transcriptions') {
      el.innerHTML = `<h3>${echapper(c.titre)}</h3><div class="resume-texte">${enquetes.personnes.map(p => `<div class="sous-partie"><h4>${echapper(p.nom)}</h4><div class="discret">${echapper(LC.infosEntretien(p.id, ctx))}</div></div>`).join('')}</div>`;
      return;
    }
    const md = fichiers[c.fichier] || '';
    const plan = planPartie(md);
    if (!plan.sous.some(s => s.question)) {
      el.innerHTML = `<h3>${echapper(plan.titre || c.titre)}</h3>` + plan.sous.map(s => `<div class="sous-partie"><h4>${echapper(s.titre)}</h4></div>`).join('');
      return;
    }
    el.innerHTML = `<h3>${echapper(plan.titre)}</h3>${plan.intro ? `<p class="intro">${echapper(plan.intro)}</p>` : ''}` +
      plan.sous.map(s => `<div class="sous-partie"><h4>${echapper(s.titre)}</h4>
        ${s.question ? `<p class="q"><span class="question-etiquette">${T('question')}</span>${echapper(s.question)}</p>` : ''}
        ${s.hypotheses.length ? `<div class="badges">${s.hypotheses.map(h => `<span class="badge-h">${h}</span>`).join('')}</div>` : ''}</div>`).join('');
  }

  // ---------- Installation réelle, journal affiché en grand ----------
  async function lancerInstallation() {
    etat.enCours = true; dessinerEtapes(); boutons();
    const j = $('#journal');
    const ligne = (cls, txt) => { j.insertAdjacentHTML('beforeend', `<div class="${cls}">${echapper(txt)}</div>`); j.scrollTop = j.scrollHeight; };
    ligne('l-cmd', `$ libre-cours install --lang ${langue} --target "${etat.dossier}"`);
    let res;
    try { res = await api.installer({ dossier: etat.dossier, composants: [...etat.composants], langue }); }
    catch (err) { ligne('l-apercu', 'ERREUR / ERROR : ' + (err.message || err)); etat.enCours = false; boutons(); return; }
    etat.resultat = res;
    const fichiersE = res.ecrits;
    const phaseDe = f => f.startsWith('transcriptions/') ? 4 : f.startsWith('images/') ? 3 : f.startsWith('donnees/') ? 2 : /^(LISEZMOI|LICENCE)/.test(f) ? 0 : 1;
    let vitesse = 1;
    $('#avance').onclick = () => { vitesse = vitesse === 1 ? 6 : 1; $('#avance').textContent = vitesse === 1 ? T('avance') : T('normale'); };
    const attendre = ms => new Promise(r => setTimeout(r, ms / vitesse));
    const ko = o => `${(o / 1024).toFixed(1).replace('.', langue === 'fr' ? ',' : '.')} ${langue === 'fr' ? 'Ko' : 'KB'}`;
    for (let k = 0; k < fichiersE.length; k++) {
      if (etat.i !== 4) return;
      const f = fichiersE[k], ph = phaseDe(f.fichier);
      document.querySelectorAll('.phase').forEach(p => { const n = +p.dataset.p; p.classList.toggle('faite', n < ph); p.classList.toggle('en-cours', n === ph); });
      $('#statut-fichier').textContent = `${T('ecriture')} : ${f.fichier}`;
      $('#compteur').textContent = `${T('fichier')} ${k + 1}/${fichiersE.length} · ${Math.round(((k + 1) / fichiersE.length) * 100)} %`;
      ligne('l-fichier', `→ ${f.fichier}  (${ko(f.octets)})`);
      if (f.apercu) for (const l of f.apercu) { ligne('l-apercu', '  │ ' + l.slice(0, 110)); await attendre(55); }
      else { ligne('l-apercu', '  │ [binaire / binary]'); await attendre(140); }
      ligne('l-ok', '  ✓ OK');
      await attendre(120);
    }
    document.querySelectorAll('.phase').forEach(p => { p.classList.remove('en-cours'); p.classList.add('faite'); });
    ligne('l-cmd', `$ ${T('termine')} ${fichiersE.length} ${T('fichier')}s → ${etat.dossier}`);
    $('#statut-fichier').textContent = T('termine');
    etat.enCours = false; etat.installee = true; dessinerEtapes(); boutons();
  }

  // ---------- Navigation ----------
  function boutons() {
    const id = ETAPES[etat.i];
    const prec = $('#btn-precedent'), suiv = $('#btn-suivant'), ann = $('#btn-annuler');
    prec.textContent = T('precedent');
    suiv.textContent = id === 'composants' ? T('installer') : id === 'fin' ? T('terminer') : T('suivant');
    prec.disabled = etat.i === 0 || id === 'installation' || id === 'fin';
    suiv.disabled = (id === 'licence' && !etat.licenceAcceptee) || (id === 'installation' && !etat.installee);
    ann.disabled = id === 'fin' || etat.enCours;
  }
  function aller(i) {
    etat.i = Math.max(0, Math.min(ETAPES.length - 1, i));
    etat.max = Math.max(etat.max, etat.i);
    vues[ETAPES[etat.i]]();
    dessinerEtapes(); boutons(); peindre();
  }
  async function terminer() {
    if (etat.ouvrirDossier && etat.resultat) await api.ouvrirDossier(etat.dossier);
    if (etat.lancer) api.lancerApp(); else api.fenetre('fermer');
  }
  $('#btn-suivant').onclick = () => { if ($('#btn-suivant').disabled) return; ETAPES[etat.i] === 'fin' ? terminer() : aller(etat.i + 1); };
  $('#btn-precedent').onclick = () => { if (!$('#btn-precedent').disabled) aller(etat.i - 1); };
  const demanderAnnulation = () => { if (etat.installee) { api.fenetre('fermer'); return; } $('#voile-annuler').hidden = false; };
  $('#btn-annuler').onclick = demanderAnnulation;
  $('#btn-fermer-fenetre').onclick = demanderAnnulation;
  $('#annuler-non').onclick = () => { $('#voile-annuler').hidden = true; };
  $('#annuler-oui').onclick = () => api.fenetre('fermer');
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.target.matches('button, input')) $('#btn-suivant').click();
    if (e.key === 'Escape') $('#btn-precedent').click();
  });

  const q = new URLSearchParams(location.search);
  if (q.has('etape')) { etat.licenceLue = etat.licenceAcceptee = true; etat.max = 3; }
  aller(+(q.get('etape') || 0));
})();
