/* Libre Cours — fonctions partagées (installateur + application) */
(function () {
  // ---------- Textes de l'interface (FR / EN) ----------
  const TEXTES = {
    fr: {
      langueTitre: 'Langue de l’installation', langueTexte: 'Choisissez la langue de l’installation et de l’application.',
      ok: 'OK', annuler: 'Annuler', precedent: '< Précédent', suivant: 'Suivant >', installer: 'Installer', terminer: 'Terminer',
      installation: 'Installation', etapes: ['Bienvenue', 'Licence', 'Dossier', 'Composants', 'Installation', 'Terminé'],
      bienvenueTitre: n => `Bienvenue dans l’installation de ${n}`,
      bienvenueChapo: 'Cet assistant installe sur votre ordinateur une enquête sur les designers et les logiciels libres. Chaque étape présente une partie du projet ; le dossier complet se lira dans l’application, à la fin.',
      licenceTitre: 'Contrat de licence', licenceChapo: 'Lisez le contrat suivant jusqu’en bas pour pouvoir l’accepter.',
      accepte: 'J’accepte les termes du contrat de licence', refuse: 'Je n’accepte pas les termes du contrat de licence', lireBas: 'Lire jusqu’en bas',
      dossierTitre: 'Dossier de destination', dossierChapo: n => `${n} va copier les sources de l’enquête dans le dossier suivant.`, parcourir: 'Parcourir…',
      dossierNote: 'Ce programme copie vraiment ses sources sur votre disque : les textes en Markdown (.md), les données des entretiens (.json), les images et les transcriptions. Vous pourrez les ouvrir, les étudier, les modifier et les redistribuer.',
      entretiens: 'entretiens', dimensions: 'dimensions d’analyse', libertes: 'libertés incluses',
      composantsTitre: 'Plan de l’enquête', composantsChapo: 'Voici le plan de l’enquête. Les trois parties et la conclusion sont requises ; les annexes et les transcriptions sont facultatives. Le texte complet se lit dans l’application.',
      requis: 'requis', facultatif: 'facultatif', selectionnes: (a, b) => `${a} composants sur ${b} sélectionnés`,
      question: 'Question', hypotheses: 'Hypothèses',
      installTitre: n => `Installation de ${n}`, installChapo: 'Les fichiers de l’enquête sont copiés sur votre ordinateur.',
      fichier: 'fichier', ecriture: 'Écriture', termine: 'Installation terminée.', avance: 'Avance rapide', normale: 'Vitesse normale',
      finTitre: n => `${n} est installé`, finChapo: d => `Les sources de l’enquête ont été copiées dans ${d}.`,
      finSuite: 'L’application va s’ouvrir : vous y lirez le dossier complet, puis la cartographie des enquêté·es, la grille de codage et les sources.',
      lancerBtn: 'Lancer', ouvrirDossier: 'Ouvrir le dossier installé', merci: 'Merci aux neuf personnes enquêtées.',
      quitter: 'Voulez-vous vraiment quitter l’installation ?', quitterNote: 'Le commun ne sera pas installé sur cet ordinateur.', oui: 'Oui', non: 'Non',
      // app
      onglets: { dossier: 'Dossier', carte: 'Cartographie', grille: 'Grille', sources: 'Sources', making: 'Documentation', desinstaller: 'Désinstaller' },
      merciTitre: 'Merci de nous avoir lu.',
      merciTexte: 'Vous avez parcouru notre enquête sur les designers et les logiciels libres : neuf entretiens, une grille de codage, trois parties et quinze hypothèses. Merci de votre attention, et merci aux neuf personnes qui ont accepté de partager leur pratique.',
      merciLibre: 'Comme tout logiciel libre, vous pouvez aussi garder les sources installées, les étudier, les modifier et les partager.',
      desinstTexte: d => `La désinstallation place dans la corbeille le dossier installé${d ? ` (${d})` : ''} et efface la trace de l\u2019installation. L\u2019application se fermera ensuite ; vous pourrez la mettre elle-même à la corbeille.`,
      desinstBtn: 'Désinstaller Libre Cours', desinstConfirme: 'Voulez-vous vraiment désinstaller Libre Cours ?', desinstNote: 'Le dossier installé sera placé dans la corbeille.',
      auRevoir: 'Libre Cours a été désinstallé.', auRevoirTexte: 'Le dossier des sources est dans la corbeille. À bientôt.', fermer: 'Fermer',
      carteTitre: 'Capital-code × politisation', carteChapo: 'Neuf designers, placé·es selon leur maîtrise du code et leur rapport politique au libre. Cliquez sur un nom.',
      couleur: 'Couleur', ia: 'IA', statut: 'Statut', notePos: 'Positions d’après la partie 1.2',
      selection: 'Sélectionnez un nom sur la carte', lireEntretien: 'Lire l’entretien complet', lireDansEntretien: 'lire dans l’entretien',
      verbatims: 'Verbatims', partie: 'partie', sommaire: 'Sommaire',
      grilleTitre: 'Grille de codage', grilleChapo: 'Une même grille de douze dimensions, en trois blocs, appliquée aux neuf entretiens.',
      sourcesTitre: 'Sources', sourcesEntretiens: 'Les neuf entretiens', sourcesBiblio: 'Références',
      apropos: 'À propos', reinstaller: 'Relancer l’installation', installeDans: 'Installé dans',
      langue: 'English', personne: 'Personne', dimension: 'Dimension', entretien: 'Entretien', menePar: 'mené par', duree: 'durée',
      visio: 'visio', ecrit: 'par écrit', enAnglais: 'en anglais', grilleLegende: d => `Grille de codage, dimension${d.length > 1 ? 's' : ''} ${d.join(', ')}.`,
      chaine: ['Création', 'Mise en page', 'Export', 'Livraison'], chaineOutils: ['Inkscape · GIMP · Penpot', 'Scribus ou HTML/CSS', '.ai · .fig · PDF', 'client · imprimeur'],
      chaineNotes: ['', 'passage par l’outil (2.1, obs. 1)', 'passage par le format (2.1, obs. 2)', ''], chaineLegende: 'La chaîne de travail d’un designer, et les deux moments où il repasse par le propriétaire.',
    },
    en: {
      langueTitre: 'Installer language', langueTexte: 'Choose the language for the installer and the application.',
      ok: 'OK', annuler: 'Cancel', precedent: '< Back', suivant: 'Next >', installer: 'Install', terminer: 'Finish',
      installation: 'Setup', etapes: ['Welcome', 'Licence', 'Folder', 'Components', 'Installing', 'Finished'],
      bienvenueTitre: n => `Welcome to the ${n} setup`,
      bienvenueChapo: 'This wizard installs on your computer a survey about designers and free software. Each step presents part of the project; the full survey is read in the application, at the end.',
      licenceTitre: 'Licence agreement', licenceChapo: 'Read the following agreement to the end to be able to accept it.',
      accepte: 'I accept the terms of the licence agreement', refuse: 'I do not accept the terms of the licence agreement', lireBas: 'Read to the end',
      dossierTitre: 'Destination folder', dossierChapo: n => `${n} will copy the survey's sources into the following folder.`, parcourir: 'Browse…',
      dossierNote: 'This program really copies its sources onto your disk: Markdown texts (.md), interview data (.json), images and transcriptions. You will be able to open, study, modify and redistribute them.',
      entretiens: 'interviews', dimensions: 'analysis dimensions', libertes: 'freedoms included',
      composantsTitre: 'Survey outline', composantsChapo: 'Here is the outline of the survey. The three parts and the conclusion are required; the appendices and transcriptions are optional. The full text is read in the application.',
      requis: 'required', facultatif: 'optional', selectionnes: (a, b) => `${a} of ${b} components selected`,
      question: 'Question', hypotheses: 'Hypotheses',
      installTitre: n => `Installing ${n}`, installChapo: 'The survey files are being copied to your computer.',
      fichier: 'file', ecriture: 'Writing', termine: 'Installation complete.', avance: 'Fast forward', normale: 'Normal speed',
      finTitre: n => `${n} is installed`, finChapo: d => `The survey's sources were copied to ${d}.`,
      finSuite: 'The application will open: you will read the full survey there, then the map of interviewees, the coding grid and the sources.',
      lancerBtn: 'Launch', ouvrirDossier: 'Open the installed folder', merci: 'Thanks to the nine interviewees.',
      quitter: 'Do you really want to quit the setup?', quitterNote: 'The commons will not be installed on this computer.', oui: 'Yes', non: 'No',
      onglets: { dossier: 'Survey', carte: 'Map', grille: 'Grid', sources: 'Sources', making: 'Documentation', desinstaller: 'Uninstall' },
      merciTitre: 'Thank you for reading.',
      merciTexte: 'You have gone through our survey on designers and free software: nine interviews, a coding grid, three parts and fifteen hypotheses. Thank you for your attention, and thanks to the nine people who agreed to share their practice.',
      merciLibre: 'As with any free software, you can also keep the installed sources, study them, modify them and share them.',
      desinstTexte: d => `Uninstalling moves the installed folder${d ? ` (${d})` : ''} to the Trash and erases the record of the installation. You can then close the application and move it to the Trash yourself.`,
      desinstBtn: 'Uninstall Libre Cours', desinstConfirme: 'Do you really want to uninstall Libre Cours?', desinstNote: 'The installed folder will be moved to the Trash.',
      auRevoir: 'Libre Cours has been uninstalled.', auRevoirTexte: 'The sources folder is in the Trash. See you soon.', fermer: 'Close',
      carteTitre: 'Code capital × politicisation', carteChapo: 'Nine designers, placed according to their command of code and their political relationship to free software. Click a name.',
      couleur: 'Colour', ia: 'AI', statut: 'Status', notePos: 'Positions based on section 1.2',
      selection: 'Select a name on the map', lireEntretien: 'Read the full interview', lireDansEntretien: 'read in the interview',
      verbatims: 'Verbatims', partie: 'section', sommaire: 'Contents',
      grilleTitre: 'Coding grid', grilleChapo: 'The same twelve-dimension grid, in three blocks, applied to all nine interviews.',
      sourcesTitre: 'Sources', sourcesEntretiens: 'The nine interviews', sourcesBiblio: 'References',
      apropos: 'About', reinstaller: 'Run the setup again', installeDans: 'Installed in',
      langue: 'Français', personne: 'Person', dimension: 'Dimension', entretien: 'Interview', menePar: 'conducted by', duree: 'length',
      visio: 'video call', ecrit: 'in writing', enAnglais: 'in English', grilleLegende: d => `Coding grid, dimension${d.length > 1 ? 's' : ''} ${d.join(', ')}.`,
      chaine: ['Creation', 'Layout', 'Export', 'Delivery'], chaineOutils: ['Inkscape · GIMP · Penpot', 'Scribus or HTML/CSS', '.ai · .fig · PDF', 'client · printer'],
      chaineNotes: ['', 'passage through the tool (2.1, obs. 1)', 'passage through the format (2.1, obs. 2)', ''], chaineLegende: 'A designer’s workflow, and the two moments when they go back to proprietary software.',
    },
  };
  let LANGUE = 'fr';
  const T = k => TEXTES[LANGUE][k];

  // ---------- Accès aux données : Electron (window.api) ou aperçu navigateur ----------
  const shim = {
    async contenu(langue = 'fr') {
      const base = '../../content/';
      const j = async f => (await fetch(base + f)).json();
      const projet = await j(`${langue}/projet.json`);
      const noms = ['00-bienvenue.md', '01-licence.md', projet.makingOf, ...projet.composants.map(c => c.fichier)].filter(Boolean);
      const fichiers = {};
      for (const n of [...new Set(noms)]) fichiers[n] = await (await fetch(`${base}${langue}/${n}`)).text();
      const enquetes = await j(`${langue}/enquetes.json`);
      const transcriptions = {};
      for (const p of enquetes.personnes) { const r = await fetch(`${base}transcriptions/${p.id}.md`); if (r.ok) transcriptions[p.id] = await r.text(); }
      return { langue, projet, enquetes, grille: await j(`${langue}/grille.json`), entretiens: await j('entretiens.json'), fichiers, transcriptions, plateforme: 'web' };
    },
    async etat() { try { return JSON.parse(localStorage.getItem('lc-etat')); } catch { return null; } },
    async langue(l) { const s = (await this.etat()) || {}; s.langue = l; try { localStorage.setItem('lc-etat', JSON.stringify(s)); } catch {} return s; },
    async dossierDefaut() { return '~/Documents/Libre Cours'; },
    async choisirDossier(a) { return a; },
    async installer({ dossier, composants, langue }) {
      const c = await this.contenu(langue);
      const ecrits = Object.entries(c.fichiers).map(([f, t]) => ({ fichier: f, octets: t.length, apercu: t.split('\n').filter(Boolean).slice(0, 6) }));
      const etat = { dossier, composants, langue, date: new Date().toISOString() };
      try { localStorage.setItem('lc-etat', JSON.stringify(etat)); } catch {}
      return { ecrits, etat };
    },
    async lancerApp() { location.href = 'app.html'; },
    async reinstaller() { location.href = 'installer.html'; },
    async desinstaller() { const e = await this.etat(); try { localStorage.removeItem('lc-etat'); } catch {} return { ok: true, dossier: e?.dossier }; },
    async ouvrirDossier() {},
    async ouvrirLien(u) { window.open(u, '_blank'); },
    fenetre() {},
  };
  const api = window.api || shim;

  // ---------- Utilitaires ----------
  const echapper = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MOIS = { fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  function fmtDate(iso) {
    const [a, m, j] = (iso || '').split('-').map(Number);
    if (!a) return '';
    const mois = MOIS[LANGUE][m - 1];
    if (!j) return `${mois} ${a}`;
    return LANGUE === 'fr' ? `${j === 1 ? '1er' : j} ${mois} ${a}` : `${j} ${mois} ${a}`;
  }
  function infosEntretien(id, ctx) {
    const e = ctx.entretiens?.[id]; if (!e) return '';
    const mode = e.mode === 'ecrit' ? T('ecrit') : T('visio');
    return [fmtDate(e.date), mode + (e.langue === 'en' && LANGUE === 'fr' ? `, ${T('enAnglais')}` : ''), e.duree, e.par ? `${T('menePar')} ${e.par}` : ''].filter(Boolean).join(' · ');
  }
  // Retrouve l'identifiant d'une personne à partir du nom écrit dans une attribution de verbatim
  function idDepuisNom(txt) {
    const t = txt.toLowerCase();
    if (/ingénieur|engineer|anonym/.test(t)) return 'freecad';
    if (/jan c/.test(t)) return 'jan-c';
    if (/jan d/.test(t)) return 'jan-d';
    if (/julien/.test(t)) return 'julien';
    if (/\bjulia\b/.test(t)) return 'julia';
    if (/adéla/.test(t)) return 'adelaide';
    if (/anne-sophie/.test(t)) return 'anne-sophie';
    if (/louis/.test(t)) return 'louis';
    if (/eriol/.test(t)) return 'eriol';
    return null;
  }

  // ---------- Blocs personnalisés ----------
  function tableEnquetes(ctx) {
    const lignes = ctx.enquetes.personnes.map((p, i) => `
      <tr><td class="num">${String(i + 1).padStart(2, '0')}</td>
      <td><strong>${echapper(p.nom)}</strong><br><span class="discret">${echapper(p.role)}</span></td>
      <td>${echapper(infosEntretien(p.id, ctx))}</td></tr>`).join('');
    return `<table class="enquetes"><thead><tr><th>#</th><th>${T('personne')}</th><th>${T('entretien')}</th></tr></thead><tbody>${lignes}</tbody></table>`;
  }

  function tableGrille(arg, ctx) {
    const g = ctx.grille, personnes = ctx.enquetes?.personnes || [];
    if (!g) return '';
    if (arg === 'tout') {
      const tete = `<tr><th>${T('dimension')}</th>${personnes.map(p => `<th>${echapper(p.nom)}</th>`).join('')}</tr>`;
      const corps = g.blocs.map(b => `<tr class="bloc-ligne"><td colspan="${personnes.length + 1}">${b.num} · ${echapper(b.titre)}</td></tr>` +
        b.dimensions.map(d => `<tr><td class="dim"><span class="num-dim">${d}</span> ${echapper(g.dimensions[d])}</td>${personnes.map(p => `<td>${echapper(g.valeurs[p.id]?.[d] || '')}</td>`).join('')}</tr>`).join('')).join('');
      return `<div class="grille-defile scroll"><table class="grille grille-complete">${tete}${corps}</table></div>`;
    }
    const dims = arg.split(/[ ,]+/).filter(d => g.dimensions[d]);
    const tete = `<tr><th>${T('personne')}</th>${dims.map(d => `<th><span class="num-dim">${d}</span> ${echapper(g.dimensions[d])}</th>`).join('')}</tr>`;
    const corps = personnes.map(p => `<tr><td><a class="lien-personne" data-personne="${p.id}">${echapper(p.nom)}</a></td>${dims.map(d => `<td>${echapper(g.valeurs[p.id]?.[d] || '')}</td>`).join('')}</tr>`).join('');
    return `<figure class="figure"><table class="grille">${tete}${corps}</table><figcaption>${T('grilleLegende')(dims)}</figcaption></figure>`;
  }

  function listeDimensions(ctx) {
    const g = ctx.grille; if (!g) return '';
    return `<div class="dimensions">${g.blocs.map(b => `<div class="dim-bloc"><div class="dim-titre">${b.num} · ${echapper(b.titre)}</div>${b.dimensions.map(d => `<div><span class="num-dim">${d}</span> ${echapper(g.dimensions[d])}</div>`).join('')}</div>`).join('')}</div>`;
  }

  function schemaChaine() {
    const e = T('chaine'), o = T('chaineOutils'), n = T('chaineNotes');
    return `<figure class="figure"><div class="chaine">${e.map((x, i) => `
      <div class="chaine-etape ${n[i] ? 'passage' : ''}"><div class="chaine-num">${String(i + 1).padStart(2, '0')}</div><div class="chaine-nom">${x}</div><div class="chaine-outils">${o[i]}</div>${n[i] ? `<div class="chaine-note">${n[i]}</div>` : ''}</div>${i < e.length - 1 ? '<div class="chaine-fleche">→</div>' : ''}`).join('')}
      </div><figcaption>${T('chaineLegende')}</figcaption></figure>`;
  }

  // ---------- Cartographie capital-code × politisation ----------
  const IA = {
    contre: { fr: 'Refus de l’IA', en: 'Refuses AI', c: '#c8325f', f: '#fbe6ed' },
    reticent: { fr: 'Réticence, usage très limité', en: 'Reluctant, very limited use', c: '#c25113', f: '#fdeee4' },
    usage: { fr: 'Usage (ponctuel à favorable)', en: 'Uses it (occasional to favourable)', c: '#1d17ff', f: '#e9e8ff' },
    nc: { fr: 'Non documenté', en: 'Not documented', c: '#6b6b73', f: '#efeeea' },
  };
  const STATUT = {
    salarie: { fr: 'Salarié·e', en: 'Employed', c: '#1d17ff', f: '#e9e8ff' },
    independant: { fr: 'Indépendant·e / freelance', en: 'Freelance', c: '#c25113', f: '#fdeee4' },
    fonctionnaire: { fr: 'Fonctionnaire', en: 'Civil servant', c: '#1a7f45', f: '#e2f3e8' },
  };
  const categorieStatut = s => /fonctionnaire|civil servant/i.test(s) ? 'fonctionnaire' : /indépendant|freelance/i.test(s) ? 'independant' : 'salarie';
  const libelle = v => v[LANGUE];

  function carteSVG(personnes, { mode = 'ia', choisi = null } = {}) {
    const W = 760, H = 520, M = { g: 70, d: 24, h: 24, b: 56 };
    const X = v => M.g + v * (W - M.g - M.d);
    const Y = v => H - M.b - v * (H - M.h - M.b);
    const fort = LANGUE === 'fr' ? ['faible', 'fort', 'Capital-code →', 'Politisation →', 'utilitaire', 'militant'] : ['low', 'high', 'Code capital →', 'Politicisation →', 'utilitarian', 'activist'];
    let s = '';
    for (let k = 1; k < 4; k++) {
      s += `<line class="grille" x1="${X(k / 4)}" y1="${Y(0)}" x2="${X(k / 4)}" y2="${Y(1)}"/>`;
      s += `<line class="grille" x1="${X(0)}" y1="${Y(k / 4)}" x2="${X(1)}" y2="${Y(k / 4)}"/>`;
    }
    s += `<line class="axe" x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(0)}"/><line class="axe" x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(1)}"/>`;
    s += `<path d="M${X(1)} ${Y(0)} l-8 -5 v10z M${X(0)} ${Y(1)} l-5 8 h10z" fill="#101014"/>`;
    s += `<text class="lib-axe" x="${X(0)}" y="${Y(0) + 26}">${fort[0]}</text><text class="lib-axe" x="${X(1)}" y="${Y(0) + 26}" text-anchor="end">${fort[1]}</text>`;
    s += `<text class="lib-axe" x="${X(0.5)}" y="${Y(0) + 44}" text-anchor="middle" style="fill:#101014">${fort[2]}</text>`;
    s += `<text class="lib-axe" transform="translate(${X(0) - 44} ${Y(0.5)}) rotate(-90)" text-anchor="middle" style="fill:#101014">${fort[3]}</text>`;
    s += `<text class="lib-axe" transform="translate(${X(0) - 22} ${Y(0)}) rotate(-90)">${fort[4]}</text>`;
    s += `<text class="lib-axe" transform="translate(${X(0) - 22} ${Y(1)}) rotate(-90)" text-anchor="end">${fort[5]}</text>`;
    for (const p of personnes) {
      const x = X(p.code), y = Y(p.politique);
      const c = mode === 'ia' ? (IA[p.iaCamp] || IA.nc) : STATUT[categorieStatut(p.statut)];
      const etq = p.etiquette ? ` · ${p.etiquette}` : '';
      const larg = (p.nom.length + etq.length) * 7.2 + 34;
      const aGauche = x + larg > W - 4;
      const rx = aGauche ? x - larg - 6 : x + 6;
      s += `<g class="point ${choisi === p.id ? 'choisi' : ''}" data-personne="${p.id}" tabindex="0" role="button">
        <rect class="fond" x="${rx}" y="${y - 13}" width="${larg}" height="26" fill="${c.f}"/>
        <rect class="pastille" x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${c.c}"/>
        <text x="${rx + (aGauche ? 12 : 16)}" y="${y + 4}" fill="${c.c}">${echapper(p.nom)}<tspan class="etq" fill="#55555e">${echapper(etq)}</tspan></text>
      </g>`;
    }
    return s;
  }
  function legendeIA(personnes) {
    const presents = new Set(personnes.map(p => p.iaCamp));
    return Object.entries(IA).filter(([k]) => presents.has(k)).map(([, v]) => `<span class="tag" style="background:${v.f};color:${v.c}">■ ${libelle(v)}</span>`).join(' ');
  }

  // ---------- Références connues → liens ----------
  const LIENS = {
    'Superbloom': 'https://user-project.superbloom.design/process/literature-review/',
    'Open Source Design': 'https://opensourcedesign.net',
    'Framasoft': 'https://framasoft.org',
    'PrePostPrint': 'https://prepostprint.org',
    'OSP': 'https://osp.kitchen',
    'Designers Éthiques': 'https://designersethiques.org',
    'Aria.dog': 'https://aria.dog/barks/gnu-imp-manipulation-program/',
    'Open Source Initiative': 'https://opensource.org',
    'etienne.design/tools': 'https://etienne.design/tools',
  };

  // ---------- Markdown → HTML ----------
  function rendre(md, ctx = {}) {
    const blocs = [];
    md = md.replace(/^:::([\w-]+(?:[ \t][^\n]*)?)\n([\s\S]*?)^:::\s*$/gm, (_, nom, interieur) => {
      nom = nom.trim();
      let html = '';
      if (nom === 'enquetes' && ctx.enquetes) html = tableEnquetes(ctx);
      else if (nom.startsWith('grille')) html = tableGrille(nom.slice(6).trim() || 'tout', ctx);
      else if (nom === 'dimensions') html = listeDimensions(ctx);
      else if (nom === 'chaine') html = schemaChaine();
      else if (nom === 'carte' && ctx.enquetes) html = `<figure class="figure"><svg class="carte-statique" viewBox="0 0 760 520">${carteSVG(ctx.enquetes.personnes)}</svg><div class="legende-carte">${legendeIA(ctx.enquetes.personnes)}</div><figcaption>${marked.parseInline(interieur.trim())}</figcaption></figure>`;
      else if (nom === 'figure') html = `<figure class="figure">${marked.parse(interieur)}</figure>`;
      else if (nom === 'a-venir') html = `<div class="a-venir">${marked.parse(interieur)}</div>`;
      else html = marked.parse(interieur);
      blocs.push(html);
      return `\n<div data-bloc="${blocs.length - 1}"></div>\n`;
    });
    let html = marked.parse(md);
    html = html.replace(/<div data-bloc="(\d+)"><\/div>/g, (_, i) => blocs[+i]);
    html = html.replace(/src="images\//g, 'src="../../content/images/');
    html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" data-externe');
    // Figures : la dernière ligne de texte devient la légende
    html = html.replace(/<figure class="figure">([\s\S]*?)<\/figure>/g, (m, inner) => {
      if (inner.includes('<figcaption')) return m;
      const parts = inner.trim().split(/(?=<p>)/);
      const last = parts[parts.length - 1];
      if (parts.length > 1 && !last.includes('<img')) return `<figure class="figure">${parts.slice(0, -1).join('')}<figcaption>${last.replace(/<\/?p>/g, '')}</figcaption></figure>`;
      return m;
    });
    // Mise en forme sémantique (hypothèses, questions, verbatims)
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    tmp.querySelectorAll('li').forEach(li => {
      const m = li.innerHTML.match(/^(?:<p>)?\s*Hypoth(?:è|e)s[ei]s?\s+\d+[ab]?\s*\((H\d+[ab]?)\)\s*(?:&nbsp;| |\s)*:\s*/);
      if (m) { li.classList.add('hypothese'); li.dataset.h = m[1]; li.innerHTML = li.innerHTML.replace(m[0], li.innerHTML.startsWith('<p>') ? '<p>' : ''); li.closest('ul')?.classList.add('hypotheses'); }
    });
    tmp.querySelectorAll('p').forEach(p => {
      const m = p.innerHTML.match(/^Question (?:soulevée|raised)\s*(?:&nbsp;| |\s)*:\s*/);
      if (m) { p.classList.add('question'); p.innerHTML = `<span class="question-etiquette">${T('question')}</span>` + p.innerHTML.replace(m[0], ''); }
    });
    tmp.querySelectorAll('blockquote').forEach(bq => {
      const ps = bq.querySelectorAll('p');
      const der = ps[ps.length - 1];
      if (!der || !/^\s*—/.test(der.textContent)) return;
      const id = idDepuisNom(der.textContent);
      if (!id) return;
      bq.classList.add('verbatim-cite');
      const citation = ps[0].textContent.replace(/^[«"\s ]+/, '').replace(/[»"\s ]+$/, '');
      const extrait = citation.replace(/\[[^\]]*\]/g, ' ').split(/\s+/).filter(w => w.length > 2).slice(0, 7).join(' ');
      const info = infosEntretien(id, ctx);
      der.classList.add('attribution');
      der.insertAdjacentHTML('beforeend', `${info ? `<span class="date-verbatim"> · ${echapper(fmtDate(ctx.entretiens?.[id]?.date))}</span>` : ''}${ctx.transcriptions?.[id] ? ` · <a class="lien-entretien" data-entretien="${id}" data-extrait="${echapper(extrait)}">${T('lireDansEntretien')}</a>` : ''}`);
    });
    // Références connues dans les bibliographies → liens
    tmp.querySelectorAll('h5').forEach(h => {
      if (!/Biblio|Réseau|Network|Références|References/i.test(h.textContent)) return;
      let el = h.nextElementSibling;
      while (el && !/^H[1-5]$/.test(el.tagName)) {
        for (const [nom, url] of Object.entries(LIENS)) {
          if (el.innerHTML.includes(nom) && !el.innerHTML.includes(url)) el.innerHTML = el.innerHTML.replace(nom, `<a href="${url}" data-externe>${nom}</a>`);
        }
        el = el.nextElementSibling;
      }
    });
    return tmp.innerHTML;
  }

  // Découpe un fichier en sous-sections (### …)
  function sections(md) {
    const parts = md.split(/^(?=### )/m);
    const out = [];
    for (const p of parts) { const m = p.match(/^### (.+)$/m); if (m && p.startsWith('### ')) out.push({ titre: m[1].trim(), md: p }); }
    return { titre: ((md.match(/^## (.+)$/m) || [])[1] || ''), sections: out };
  }
  // Plan d'une partie : question, sous-parties, questions et hypothèses (pour l'installateur)
  function planPartie(md) {
    const s = sections(md);
    const intro = (md.split(/^### /m)[0].match(/^\*(.+)\*$/m) || [])[1] || '';
    return {
      titre: s.titre, intro,
      sous: s.sections.map(x => ({
        titre: x.titre,
        question: ((x.md.match(/^Question (?:soulevée|raised)\s*\S?\s*:\s*(.+?\?)/m) || [])[1] || ''),
        hypotheses: [...x.md.matchAll(/^- Hypoth(?:è|e)s[ei]s?\s+\d+[ab]?\s*\((H\d+[ab]?)\)\s*\S?\s*:\s*(.+)$/gm)].map(m => {
          let t = m[2].replace(/\*\*/g, '').replace(/\s*\(.*?\)/g, '');
          const fin = t.search(/[.;](\s|$)/); if (fin > 40) t = t.slice(0, fin);
          if (t.length > 170) t = t.slice(0, 167).replace(/\s+\S*$/, '') + '…';
          return { h: m[1], texte: t.charAt(0).toUpperCase() + t.slice(1) };
        }),
      })),
    };
  }

  // ---------- Image tramée (dithering) ----------
  const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  function trame(canvas, dessin, { pixel = 3, encre = [29, 23, 255], papier = [251, 251, 248] } = {}) {
    const W = canvas.width, H = canvas.height, w = Math.ceil(W / pixel), h = Math.ceil(H / pixel);
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const t = tmp.getContext('2d'); dessin(t, w, h);
    const src = t.getImageData(0, 0, w, h).data, ctx = canvas.getContext('2d'), img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const sx = Math.floor(x / pixel), sy = Math.floor(y / pixel), i = (sy * w + sx) * 4;
      const lum = (src[i] * 0.3 + src[i + 1] * 0.59 + src[i + 2] * 0.11) / 255;
      const c = lum > (BAYER[(sy % 8) * 8 + (sx % 8)] + 0.5) / 64 ? papier : encre;
      const o = (y * W + x) * 4; img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  function dessinGlobe(rot = 0) {
    return (t, w, h) => {
      t.fillStyle = '#fff'; t.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.52, r = Math.min(w, h) * 0.38;
      const rg = t.createRadialGradient(cx - r * 0.45, cy - r * 0.5, r * 0.1, cx, cy, r * 1.05);
      rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.55, '#7a7a7a'); rg.addColorStop(1, '#0a0a0a');
      t.fillStyle = rg; t.beginPath(); t.arc(cx, cy, r, 0, Math.PI * 2); t.fill();
      t.save(); t.beginPath(); t.arc(cx, cy, r, 0, Math.PI * 2); t.clip();
      t.strokeStyle = 'rgba(0,0,0,0.85)'; t.lineWidth = Math.max(1, r * 0.018);
      for (let k = -3; k <= 3; k++) { const yy = cy + (k / 4) * r, rr = Math.sqrt(Math.max(0, r * r - (yy - cy) ** 2)); t.beginPath(); t.ellipse(cx, yy, rr, rr * 0.12, 0, 0, Math.PI * 2); t.stroke(); }
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI + rot; t.beginPath(); t.ellipse(cx, cy, Math.abs(Math.cos(a)) * r, r, 0, 0, Math.PI * 2); t.stroke(); }
      t.restore();
    };
  }
  function dessinCopyleft(t, w, h) {
    t.fillStyle = '#fff'; t.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h * 0.5, r = Math.min(w, h) * 0.36;
    const g = t.createRadialGradient(cx - r * 0.4, cy - r * 0.45, r * 0.05, cx, cy, r * 1.1);
    g.addColorStop(0, '#9a9a9a'); g.addColorStop(0.6, '#2a2a2a'); g.addColorStop(1, '#000');
    t.fillStyle = g; t.beginPath(); t.arc(cx, cy, r, 0, 7); t.fill();
    t.fillStyle = '#fff'; t.beginPath(); t.arc(cx, cy, r * 0.8, 0, 7); t.fill();
    t.lineWidth = r * 0.2; t.strokeStyle = '#222'; t.beginPath(); t.arc(cx, cy, r * 0.42, -Math.PI * 0.72, Math.PI * 0.72); t.stroke();
  }

  // Liens externes et boutons de fenêtre
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-externe]');
    if (a) { e.preventDefault(); api.ouvrirLien(a.href); }
    const b = e.target.closest('[data-fenetre]');
    if (b) api.fenetre(b.dataset.fenetre);
  });

  window.LC = {
    api, T, TEXTES, get langue() { return LANGUE; }, setLangue(l) { LANGUE = TEXTES[l] ? l : 'fr'; document.documentElement.lang = LANGUE; },
    rendre, sections, planPartie, echapper, fmtDate, infosEntretien, idDepuisNom,
    IA, STATUT, categorieStatut, libelle, carteSVG, legendeIA, trame, dessinGlobe, dessinCopyleft,
  };
})();
