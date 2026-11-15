/* Libre Cours — logique de l'assistant d'installation */
(async function () {
  const { api, rendre, sections, mots, echapper, trame, dessinGlobe, dessinLibertes } = window.LC;
  const $ = s => document.querySelector(s);
  const data = await api.contenu();
  const { projet, enquetes, fichiers } = data;
  const ctx = { enquetes };

  const ETAPES = [
    { id: 'bienvenue', nom: 'Bienvenue' },
    { id: 'licence', nom: 'Licence' },
    { id: 'dossier', nom: 'Dossier' },
    { id: 'composants', nom: 'Composants' },
    { id: 'installation', nom: 'Installation' },
    { id: 'fin', nom: 'Terminé' },
  ];
  const etat = {
    i: 0,
    licenceLue: false,
    licenceAcceptee: false,
    dossier: await api.dossierDefaut(),
    composants: new Set(projet.composants.map(c => c.id)),
    selection: { comp: projet.composants[0].id, sec: null },
    installee: false,
    resultat: null,
    ouvrirDossier: false,
    lancer: true,
  };

  document.title = `Installation — ${projet.nom}`;
  $('#entete-version').textContent = `${projet.nom} ${projet.version}`;

  // ---------- OSD : chronomètre façon magnétoscope ----------
  const t0 = Date.now();
  setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000);
    $('#chrono').textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }, 1000);

  // ---------- Barre d'étapes ----------
  function dessinerEtapes() {
    $('#etapes').innerHTML = ETAPES.map((e, k) =>
      `<span class="etape ${k === etat.i ? 'active' : ''} ${k < etat.i ? 'faite' : ''}"><span class="point"></span>${e.nom}</span>`).join('');
    $('#osd-ch').textContent = String(etat.i + 1).padStart(2, '0');
    $('#osd-hg').textContent = etat.i === 4 && !etat.installee ? '● REC' : '▶ PLAY';
  }

  // ---------- Visuels tramés ----------
  let animGlobe = null;
  function visuel(type, legende) {
    return `<div class="visuel">
      <div class="retro">
        <div class="retro-barre"><span class="retro-btn">✕</span><span class="retro-btn">□</span><span class="retro-btn">—</span><span class="titre">${type}.png</span></div>
        <canvas data-visuel="${type}" width="460" height="560"></canvas>
      </div>
      <div class="legende">${legende}</div>
    </div>`;
  }
  function dessinDossier(t, w, h) {
    t.fillStyle = '#ffffff'; t.fillRect(0, 0, w, h);
    const x = w * 0.16, y = h * 0.34, W = w * 0.68, H = h * 0.36;
    t.fillStyle = '#5a5a5a'; t.fillRect(x, y - H * 0.14, W * 0.42, H * 0.2);
    let g = t.createLinearGradient(x, y, x, y + H); g.addColorStop(0, '#111'); g.addColorStop(1, '#555');
    t.fillStyle = g; t.fillRect(x, y, W, H);
    // feuilles qui dépassent
    t.fillStyle = '#fff'; t.fillRect(x + W * 0.08, y - H * 0.08, W * 0.7, H * 0.4);
    t.fillStyle = '#eee'; t.fillRect(x + W * 0.16, y - H * 0.18, W * 0.66, H * 0.4);
    g = t.createLinearGradient(x, y + H * 0.2, x, y + H); g.addColorStop(0, '#444'); g.addColorStop(1, '#999');
    t.fillStyle = g; t.beginPath(); t.moveTo(x - W * 0.04, y + H * 0.22); t.lineTo(x + W * 1.04, y + H * 0.22); t.lineTo(x + W, y + H); t.lineTo(x, y + H); t.fill();
    t.fillStyle = '#fff'; t.font = `bold ${Math.round(H * 0.22)}px monospace`; t.fillText('{ }', x + W * 0.38, y + H * 0.75);
  }
  function peindreVisuels() {
    if (animGlobe) { clearInterval(animGlobe); animGlobe = null; }
    document.querySelectorAll('canvas[data-visuel]').forEach(c => {
      const type = c.dataset.visuel;
      if (type === 'globe') {
        let r = 0;
        const peindre = () => { trame(c, dessinGlobe(r), { pixel: 3 }); r += 0.06; };
        peindre(); animGlobe = setInterval(peindre, 140);
      } else if (type === 'copyleft') trame(c, dessinLibertes, { pixel: 3 });
      else if (type === 'dossier') trame(c, dessinDossier, { pixel: 3 });
    });
  }

  // ---------- Rendu de chaque étape ----------
  const corps = $('#corps');

  const vues = {
    bienvenue() {
      corps.className = 'corps-etape';
      corps.innerHTML = visuel('globe', 'BIENVENUE<br>DANS LE COMMUN') + `
        <div class="colonne">
          <h1 class="titre-etape">Bienvenue dans l'installation de ${echapper(projet.nom)}</h1>
          <p class="chapo">Cet assistant va installer sur votre ordinateur une enquête sur les designers et les logiciels libres. Lisez chaque étape : c'est le dossier lui-même.</p>
          <div class="boite scroll texte" style="background:#fff;border:1px solid var(--trait);border-radius:12px">${rendre(fichiers[projet.etapes.bienvenue], ctx)}</div>
        </div>`;
      $('#pied-info').textContent = `Par ${projet.auteurs.join(', ')}`;
    },

    licence() {
      corps.className = 'corps-etape';
      corps.innerHTML = visuel('copyleft', 'UTILISER · ÉTUDIER<br>MODIFIER · PARTAGER') + `
        <div class="colonne">
          <h1 class="titre-etape">Contrat de licence</h1>
          <p class="chapo">Veuillez lire le contrat suivant. Vous devez l'accepter pour poursuivre l'installation.</p>
          <div class="boite creux scroll licence texte" id="licence">${rendre(fichiers[projet.etapes.licence], ctx)}</div>
          <div class="choix">
            <label class="${etat.licenceLue ? '' : 'desactive'}" id="lab-ok"><input type="radio" name="lic" value="ok" ${etat.licenceAcceptee ? 'checked' : ''} ${etat.licenceLue ? '' : 'disabled'}> J'accepte les termes du contrat de licence
              ${etat.licenceLue ? '' : '<span class="indice clignote" id="indice">▼ FAITES DÉFILER JUSQU\'EN BAS</span>'}</label>
            <label><input type="radio" name="lic" value="non" ${etat.licenceAcceptee ? '' : 'checked'}> Je n'accepte pas les termes du contrat de licence</label>
          </div>
        </div>`;
      const box = $('#licence');
      const verifier = () => {
        if (!etat.licenceLue && box.scrollTop + box.clientHeight >= box.scrollHeight - 24) {
          etat.licenceLue = true;
          $('#lab-ok').classList.remove('desactive');
          $('#lab-ok input').disabled = false;
          $('#indice')?.remove();
        }
      };
      box.addEventListener('scroll', verifier); verifier();
      corps.querySelectorAll('input[name=lic]').forEach(r => r.addEventListener('change', () => {
        etat.licenceAcceptee = r.value === 'ok' && r.checked; boutons();
      }));
      $('#pied-info').textContent = `${enquetes.personnes.length} entretiens · 12 dimensions · 3 blocs`;
    },

    dossier() {
      const total = projet.composants.reduce((n, c) => n + mots(fichiers[c.fichier] || ''), 0);
      corps.className = 'corps-etape';
      corps.innerHTML = visuel('dossier', 'OÙ DÉPOSER<br>LE COMMUN ?') + `
        <div class="colonne">
          <h1 class="titre-etape">Dossier de destination</h1>
          <p class="chapo">${echapper(projet.nom)} va être installé dans le dossier suivant. Pour choisir un autre dossier, cliquez sur Parcourir.</p>
          <div class="champ"><div class="valeur creux" id="valeur-dossier">${echapper(etat.dossier)}</div><button class="w95" id="parcourir">Parcourir…</button></div>
          <div class="mesures">
            <div class="mesure"><div class="chiffre">${enquetes.personnes.length}</div><span class="etiquette">entretiens</span></div>
            <div class="mesure"><div class="chiffre">${(total / 1000).toFixed(1).replace('.', ',')}k</div><span class="etiquette">mots à installer</span></div>
            <div class="mesure"><div class="chiffre">4</div><span class="etiquette">libertés incluses</span></div>
          </div>
          <p class="note-dossier">Contrairement à beaucoup d'installateurs, celui-ci copie vraiment ses <strong>sources</strong> sur votre disque : les textes de l'enquête en Markdown (<code>.md</code>) et les données des entretiens (<code>.json</code>). Vous pourrez les ouvrir, les lire, les modifier et les redistribuer.</p>
        </div>`;
      $('#parcourir').onclick = async () => {
        const d = await api.choisirDossier(etat.dossier);
        if (d) { etat.dossier = d; $('#valeur-dossier').textContent = d; }
      };
      $('#pied-info').textContent = 'Espace requis : un peu d’attention';
    },

    composants() {
      corps.className = 'corps-etape pleine';
      const arbre = projet.composants.map(c => {
        const md = fichiers[c.fichier] || '';
        const s = sections(md);
        const coche = etat.composants.has(c.id);
        const sel = etat.selection.comp === c.id && !etat.selection.sec;
        const sous = s.sections.map((x, k) => {
          const selS = etat.selection.comp === c.id && etat.selection.sec === k;
          return `<div class="noeud sous ${selS ? 'choisi' : ''}" data-comp="${c.id}" data-sec="${k}"><span class="lib">${echapper(x.titre)}</span><span class="poids">${mots(x.md)} mots</span></div>`;
        }).join('');
        return `<div class="noeud ${sel ? 'choisi' : ''}" data-comp="${c.id}">
            <input type="checkbox" data-coche="${c.id}" ${coche ? 'checked' : ''} ${c.requis ? 'disabled title="Composant requis"' : ''}>
            <span class="lib">${echapper(c.titre)}</span><span class="poids">${c.requis ? 'requis' : mots(md) + ' mots'}</span>
          </div>${sous}`;
      }).join('');
      const comp = projet.composants.find(c => c.id === etat.selection.comp);
      const md = fichiers[comp.fichier] || '';
      const contenu = etat.selection.sec == null ? md : sections(md).sections[etat.selection.sec].md;
      const titre = etat.selection.sec == null ? comp.titre : sections(md).sections[etat.selection.sec].titre;
      const totalChoisi = projet.composants.filter(c => etat.composants.has(c.id)).reduce((n, c) => n + mots(fichiers[c.fichier] || ''), 0);
      corps.innerHTML = `
        <div class="colonne">
          <h1 class="titre-etape">Choisir les composants</h1>
          <p class="chapo">Sélectionnez une partie pour lire sa description complète. Les trois parties et la conclusion sont requises ; les annexes sont facultatives.</p>
          <div class="composants">
            <div class="arbre creux scroll">${arbre}</div>
            <div class="description">
              <div class="description-barre"><span class="etiquette">Description · ${echapper(titre)}</span><button class="btn-plat" id="agrandir">Lire en grand ⤢</button></div>
              <article class="texte scroll" id="desc">${rendre(contenu, ctx)}</article>
            </div>
          </div>
        </div>`;
      corps.querySelectorAll('.noeud').forEach(n => n.addEventListener('click', e => {
        if (e.target.matches('input')) return;
        etat.selection = { comp: n.dataset.comp, sec: n.dataset.sec == null ? null : +n.dataset.sec };
        vues.composants(); corps.querySelectorAll('.corps-etape > *').forEach(x => x.style.animation = 'none');
      }));
      corps.querySelectorAll('input[data-coche]').forEach(c => c.addEventListener('change', () => {
        c.checked ? etat.composants.add(c.dataset.coche) : etat.composants.delete(c.dataset.coche);
        vues.composants();
      }));
      $('#agrandir').onclick = () => ouvrirLecteur(titre, contenu);
      $('#pied-info').textContent = `Espace requis : ${totalChoisi.toLocaleString('fr-FR')} mots ≈ ${Math.round(totalChoisi / 230)} min de lecture`;
    },

    installation() {
      corps.className = 'corps-etape pleine';
      corps.innerHTML = `
        <div class="installation">
          <h1 class="titre-etape">Installation de ${echapper(projet.nom)}</h1>
          <p class="chapo" style="margin-bottom:10px">Veuillez patienter pendant que l'enquête est installée sur votre ordinateur.</p>
          <div class="statut" id="statut">Préparation…</div>
          <div class="progression creux" id="barre">${'<span class="bloc"></span>'.repeat(32)}</div>
          <div class="temps"><span id="pourcent">0 %</span><span>Temps restant estimé : <span id="restant">non déterminé…</span></span></div>
          <div class="verbatim">
            <div class="haut"><span id="v-num">VERBATIM 01</span><span id="v-partie"></span></div>
            <blockquote id="v-texte"></blockquote>
            <div class="qui" id="v-qui"></div>
          </div>
          <div class="commandes-install">
            <button class="btn-plat" id="details">Afficher les détails</button>
            <button class="btn-plat" id="avance">⏩ Avance rapide</button>
          </div>
          <div class="journal creux scroll" id="journal"></div>
        </div>`;
      $('#details').onclick = () => { const j = $('#journal'); j.classList.toggle('visible'); document.querySelector('.installation').classList.toggle('details', j.classList.contains('visible')); $('#details').textContent = j.classList.contains('visible') ? 'Masquer les détails' : 'Afficher les détails'; };
      lancerInstallation();
      $('#pied-info').textContent = '';
    },

    fin() {
      corps.className = 'corps-etape';
      corps.innerHTML = visuel('globe', 'INSTALLATION<br>TERMINÉE') + `
        <div class="colonne">
          <h1 class="titre-etape">Fin de l'installation de ${echapper(projet.nom)}</h1>
          <p class="chapo">${echapper(projet.nom)} a été installé dans <strong>${echapper(etat.dossier)}</strong>. Voici ce que l'enquête vous laisse.</p>
          <div class="fin-texte scroll texte">${rendre(fichiers[projet.etapes.fin], ctx)}</div>
          <div class="fin-options">
            <label><input type="checkbox" id="opt-lancer" ${etat.lancer ? 'checked' : ''}> Lancer ${echapper(projet.nom)}</label>
            <label><input type="checkbox" id="opt-dossier" ${etat.ouvrirDossier ? 'checked' : ''}> Ouvrir le dossier installé</label>
          </div>
        </div>`;
      $('#opt-lancer').onchange = e => { etat.lancer = e.target.checked; };
      $('#opt-dossier').onchange = e => { etat.ouvrirDossier = e.target.checked; };
      $('#pied-info').textContent = 'Merci aux neuf personnes enquêtées.';
    },
  };

  // ---------- Installation : écriture réelle + mise en scène ----------
  async function lancerInstallation() {
    const citations = enquetes.personnes.flatMap(p => p.verbatims.map(v => ({ ...v, nom: p.nom })));
    for (let k = citations.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [citations[k], citations[j]] = [citations[j], citations[k]]; }
    let resultat;
    try {
      resultat = await api.installer({ dossier: etat.dossier, composants: [...etat.composants] });
    } catch (err) {
      $('#statut').textContent = 'Erreur : ' + (err.message || err);
      return;
    }
    etat.resultat = resultat;
    const fichiersEcrits = resultat.ecrits.length ? resultat.ecrits : [{ fichier: 'aperçu (navigateur)', octets: 0 }];
    const DUREE = 42000; // ms, durée de la mise en scène à vitesse normale
    let vitesse = 1, ecoule = 0, dernier = performance.now(), vIndex = -1, journalIndex = 0;
    $('#avance').onclick = () => { vitesse = vitesse === 1 ? 5 : 1; $('#avance').textContent = vitesse === 1 ? '⏩ Avance rapide' : '▶ Vitesse normale'; };
    const blocs = [...document.querySelectorAll('#barre .bloc')];
    const journal = $('#journal');
    const ajouterJournal = l => { journal.insertAdjacentHTML('beforeend', `<div>${echapper(l)}</div>`); journal.scrollTop = journal.scrollHeight; };
    ajouterJournal(`Dossier de destination : ${etat.dossier}`);

    function montrerCitation(k) {
      const c = citations[k % citations.length];
      const els = ['#v-texte', '#v-qui'].map(s => $(s));
      els.forEach(e => e.classList.add('fondu'));
      setTimeout(() => {
        $('#v-texte').textContent = `« ${c.texte} »`;
        $('#v-qui').textContent = `— ${c.nom}`;
        $('#v-num').textContent = `VERBATIM ${String(k % citations.length + 1).padStart(2, '0')}/${citations.length}`;
        $('#v-partie').textContent = `PARTIE ${c.partie}`;
        els.forEach(e => e.classList.remove('fondu'));
      }, k === 0 ? 0 : 420);
    }

    function tick(now) {
      if (etat.i !== 4) return; // l'utilisateur a quitté l'étape
      ecoule += (now - dernier) * vitesse; dernier = now;
      const p = Math.min(1, ecoule / DUREE);
      blocs.forEach((b, k) => b.classList.toggle('plein', k < Math.round(p * blocs.length)));
      $('#pourcent').textContent = `${Math.floor(p * 100)} %`;
      $('#restant').textContent = p < 0.15 ? 'non déterminé…' : `${Math.ceil((DUREE - ecoule) / 1000 / vitesse)} s`;
      const vi = Math.floor(ecoule / 4200);
      if (vi !== vIndex) { vIndex = vi; montrerCitation(vi); }
      const ji = Math.min(fichiersEcrits.length, Math.floor(p * (fichiersEcrits.length + 1)));
      while (journalIndex < ji) {
        const f = fichiersEcrits[journalIndex++];
        $('#statut').textContent = `Copie : ${f.fichier}`;
        ajouterJournal(`Extraction : ${f.fichier} … ${(f.octets / 1024).toFixed(1)} Ko … OK`);
      }
      if (p < 1) requestAnimationFrame(tick);
      else {
        $('#statut').textContent = 'Installation terminée.';
        ajouterJournal('Terminé. Le commun est installé.');
        etat.installee = true; dessinerEtapes(); boutons();
        $('#restant').textContent = '0 s';
      }
    }
    requestAnimationFrame(t => { dernier = t; tick(t); });
  }

  // ---------- Lecteur ----------
  function ouvrirLecteur(titre, md) {
    $('#lecteur-titre').textContent = `libre-cours/${titre.toLowerCase().replace(/[^a-z0-9àâäéèêëïîôöùûüç]+/gi, '-').replace(/^-|-$/g, '')}.md`;
    $('#lecteur-texte').innerHTML = rendre(md, ctx);
    $('#lecteur-texte').scrollTop = 0;
    $('#lecteur').hidden = false;
  }
  $('#lecteur-fermer').onclick = () => { $('#lecteur').hidden = true; };
  $('#lecteur').addEventListener('click', e => { if (e.target.id === 'lecteur') $('#lecteur').hidden = true; });

  // ---------- Navigation ----------
  function boutons() {
    const id = ETAPES[etat.i].id;
    const prec = $('#btn-precedent'), suiv = $('#btn-suivant'), ann = $('#btn-annuler');
    prec.disabled = etat.i === 0 || id === 'installation' || id === 'fin';
    suiv.textContent = id === 'composants' ? 'Installer' : id === 'fin' ? 'Terminer' : 'Suivant >';
    suiv.disabled = (id === 'licence' && !etat.licenceAcceptee) || (id === 'installation' && !etat.installee);
    ann.disabled = id === 'fin' || (id === 'installation' && !etat.installee);
  }
  function aller(i) {
    etat.i = Math.max(0, Math.min(ETAPES.length - 1, i));
    vues[ETAPES[etat.i].id]();
    dessinerEtapes(); boutons(); peindreVisuels();
  }
  async function terminer() {
    if (etat.ouvrirDossier && etat.resultat) await api.ouvrirDossier(etat.dossier);
    if (etat.lancer) api.lancerApp(); else api.fenetre('fermer');
  }
  $('#btn-suivant').onclick = () => { if ($('#btn-suivant').disabled) return; ETAPES[etat.i].id === 'fin' ? terminer() : aller(etat.i + 1); };
  $('#btn-precedent').onclick = () => { if (!$('#btn-precedent').disabled) aller(etat.i - 1); };
  const demanderAnnulation = () => { if (etat.installee) { api.fenetre('fermer'); return; } $('#voile-annuler').hidden = false; };
  $('#btn-annuler').onclick = demanderAnnulation;
  $('#btn-fermer-fenetre').onclick = demanderAnnulation;
  $('#annuler-non').onclick = () => { $('#voile-annuler').hidden = true; };
  $('#annuler-oui').onclick = () => api.fenetre('fermer');
  document.addEventListener('keydown', e => {
    if (!$('#lecteur').hidden) { if (e.key === 'Escape') $('#lecteur').hidden = true; return; }
    if (e.key === 'Enter' && !e.target.matches('button')) $('#btn-suivant').click();
    if (e.key === 'Escape') $('#btn-precedent').click();
  });

  // Aperçu : ?etape=3 pour ouvrir directement une étape
  const q = new URLSearchParams(location.search);
  if (q.has('etape')) { etat.licenceLue = etat.licenceAcceptee = true; }
  aller(+(q.get('etape') || 0));
})();
