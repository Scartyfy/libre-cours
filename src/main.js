// Libre Cours — processus principal Electron
const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const CONTENT_DIR = path.join(__dirname, '..', 'content');
const STATE_FILE = () => path.join(app.getPath('userData'), 'installation.json');
const LANGUES = ['fr', 'en'];

const lireJSON = f => JSON.parse(fs.readFileSync(f, 'utf8'));

function readContent(langue = 'fr') {
  if (!LANGUES.includes(langue)) langue = 'fr';
  const dir = path.join(CONTENT_DIR, langue);
  const fichiers = {};
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.md')) fichiers[f] = fs.readFileSync(path.join(dir, f), 'utf8');
  const transcriptions = {};
  const TDIR = path.join(CONTENT_DIR, 'transcriptions');
  for (const f of fs.readdirSync(TDIR)) if (f.endsWith('.md')) transcriptions[f.replace(/\.md$/, '')] = fs.readFileSync(path.join(TDIR, f), 'utf8');
  return {
    langue,
    projet: lireJSON(path.join(dir, 'projet.json')),
    enquetes: lireJSON(path.join(dir, 'enquetes.json')),
    grille: lireJSON(path.join(dir, 'grille.json')),
    entretiens: lireJSON(path.join(CONTENT_DIR, 'entretiens.json')),
    fichiers, transcriptions, plateforme: process.platform,
  };
}

function readState() {
  try { return lireJSON(STATE_FILE()); } catch { return null; }
}
function writeState(etat) {
  fs.mkdirSync(app.getPath('userData'), { recursive: true });
  fs.writeFileSync(STATE_FILE(), JSON.stringify(etat, null, 2));
}

let installerWin = null;
let appWin = null;

function baseWindow(opts) {
  return new BrowserWindow({
    frame: false, backgroundColor: '#1d17ff', show: false, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false },
    ...opts,
  });
}

function openInstaller() {
  installerWin = baseWindow({ width: 1000, height: 700, minWidth: 880, minHeight: 620, title: 'Libre Cours' });
  installerWin.loadFile(path.join(__dirname, 'renderer', 'installer.html'));
  installerWin.once('ready-to-show', () => installerWin.show());
  installerWin.on('closed', () => { installerWin = null; });
}

function openApp() {
  if (appWin) { appWin.focus(); return; }
  appWin = baseWindow({ width: 1280, height: 820, minWidth: 1000, minHeight: 640, title: 'Libre Cours' });
  appWin.loadFile(path.join(__dirname, 'renderer', 'app.html'));
  appWin.once('ready-to-show', () => appWin.show());
  appWin.on('closed', () => { appWin = null; });
}

app.whenReady().then(() => {
  // L'installation EST le rendu : elle se lance à chaque ouverture.
  // (lancer avec --app pour ouvrir directement l'application finale)
  if (process.argv.includes('--app') && readState()) openApp(); else openInstaller();
});
app.on('window-all-closed', () => app.quit());

// ---------- IPC ----------
ipcMain.handle('contenu', (e, langue) => readContent(langue));
ipcMain.handle('etat', () => readState());
ipcMain.handle('langue', (e, langue) => { const s = readState() || {}; s.langue = langue; writeState(s); return s; });
ipcMain.handle('dossier-defaut', () => path.join(app.getPath('documents'), 'Libre Cours'));

ipcMain.handle('choisir-dossier', async (e, actuel) => {
  const res = await dialog.showOpenDialog(BrowserWindow.fromWebContents(e.sender), {
    defaultPath: actuel || app.getPath('documents'),
    properties: ['openDirectory', 'createDirectory'],
  });
  if (res.canceled || !res.filePaths[0]) return null;
  return path.join(res.filePaths[0], 'Libre Cours');
});

// Installation réelle : on copie les sources de l'enquête (textes, données, images,
// transcriptions) dans le dossier choisi. Le renderer reçoit la liste des fichiers et leur contenu
// pour afficher le journal d'installation.
ipcMain.handle('installer', async (e, { dossier, composants, langue }) => {
  const c = readContent(langue);
  const dir = path.join(CONTENT_DIR, c.langue);
  const plan = [
    ['LISEZMOI.md', lisezMoi(c.projet)],
    ['LICENCE.txt', fs.readFileSync(path.join(__dirname, '..', 'LICENSE'), 'utf8')],
    [c.projet.etapes.bienvenue, c.fichiers[c.projet.etapes.bienvenue]],
    [c.projet.etapes.licence, c.fichiers[c.projet.etapes.licence]],
  ];
  for (const comp of c.projet.composants) {
    if (!composants.includes(comp.id)) continue;
    if (comp.fichier) plan.push([`composants/${comp.fichier}`, c.fichiers[comp.fichier]]);
    if (comp.dossier === 'transcriptions') for (const [id, md] of Object.entries(c.transcriptions)) plan.push([`transcriptions/${id}.md`, md]);
  }
  if (c.projet.makingOf) plan.push([`making-of/${c.projet.makingOf}`, c.fichiers[c.projet.makingOf]]);
  for (const f of ['enquetes.json', 'grille.json', 'projet.json']) plan.push([`donnees/${f}`, fs.readFileSync(path.join(dir, f), 'utf8')]);
  plan.push(['donnees/entretiens.json', fs.readFileSync(path.join(CONTENT_DIR, 'entretiens.json'), 'utf8')]);
  const IMG = path.join(CONTENT_DIR, 'images');
  for (const f of fs.readdirSync(IMG)) plan.push([`images/${f}`, fs.readFileSync(path.join(IMG, f))]);

  fs.mkdirSync(dossier, { recursive: true });
  const ecrits = [];
  for (const [rel, contenu] of plan) {
    const cible = path.join(dossier, rel);
    fs.mkdirSync(path.dirname(cible), { recursive: true });
    fs.writeFileSync(cible, contenu);
    const texte = typeof contenu === 'string';
    ecrits.push({ fichier: rel, octets: Buffer.byteLength(contenu), apercu: texte ? contenu.split('\n').filter(l => l.trim()).slice(0, 6) : null });
  }
  const etat = { dossier, composants, langue: c.langue, date: new Date().toISOString(), version: c.projet.version, machine: os.hostname() };
  writeState(etat);
  return { ecrits, etat };
});

ipcMain.handle('lancer-app', () => { openApp(); if (installerWin) installerWin.close(); });
// Désinstallation : le dossier installé part à la corbeille (récupérable), l'état d'installation est effacé.
ipcMain.handle('desinstaller', async () => {
  const etat = readState();
  let corbeille = false;
  if (etat?.dossier && fs.existsSync(etat.dossier)) {
    try { await shell.trashItem(etat.dossier); corbeille = true; } catch (e) { return { ok: false, erreur: String(e.message || e), dossier: etat.dossier }; }
  }
  try { fs.rmSync(STATE_FILE(), { force: true }); } catch {}
  return { ok: true, corbeille, dossier: etat?.dossier || null };
});
ipcMain.handle('reinstaller', () => { if (appWin) appWin.close(); openInstaller(); });
ipcMain.handle('ouvrir-dossier', (e, p) => shell.openPath(p));
ipcMain.handle('ouvrir-lien', (e, url) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); });
ipcMain.on('fenetre', (e, action) => {
  const w = BrowserWindow.fromWebContents(e.sender);
  if (!w) return;
  if (action === 'fermer') w.close();
  if (action === 'reduire') w.minimize();
  if (action === 'agrandir') w.isMaximized() ? w.unmaximize() : w.maximize();
});

function lisezMoi(projet) {
  return `# ${projet.nom}\n\n${projet.sousTitre}\n\n${projet.auteurs.join(', ')}.\n${projet.responsable}.\n${projet.ecole || ''}\n\n` +
    `Sources installées par ${projet.nom} : textes (Markdown), données (JSON), images et transcriptions.\n` +
    `Installed sources: texts (Markdown), data (JSON), images and transcriptions.\n`;
}
