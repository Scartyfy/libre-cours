// Libre Cours — processus principal Electron
const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const CONTENT_DIR = path.join(__dirname, '..', 'content');
const STATE_FILE = () => path.join(app.getPath('userData'), 'installation.json');

function readContent() {
  const projet = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'projet.json'), 'utf8'));
  const enquetes = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'enquetes.json'), 'utf8'));
  const grille = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'grille.json'), 'utf8'));
  const fichiers = {};
  for (const f of fs.readdirSync(CONTENT_DIR)) {
    if (f.endsWith('.md')) fichiers[f] = fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8');
  }
  const transcriptions = {};
  const TDIR = path.join(CONTENT_DIR, 'transcriptions');
  if (fs.existsSync(TDIR)) for (const f of fs.readdirSync(TDIR)) {
    if (f.endsWith('.md')) transcriptions[f.replace(/\.md$/, '')] = fs.readFileSync(path.join(TDIR, f), 'utf8');
  }
  return { projet, enquetes, grille, fichiers, transcriptions, plateforme: process.platform };
}

function readState() {
  try { return JSON.parse(fs.readFileSync(STATE_FILE(), 'utf8')); } catch { return null; }
}

let installerWin = null;
let appWin = null;

function baseWindow(opts) {
  return new BrowserWindow({
    frame: false,
    backgroundColor: '#1d17ff',
    show: false,
    autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: false },
    ...opts,
  });
}

function openInstaller() {
  installerWin = baseWindow({ width: 980, height: 680, minWidth: 860, minHeight: 600, title: 'Installation' });
  installerWin.loadFile(path.join(__dirname, 'renderer', 'installer.html'));
  installerWin.once('ready-to-show', () => installerWin.show());
  installerWin.on('closed', () => { installerWin = null; });
}

function openApp() {
  if (appWin) { appWin.focus(); return; }
  appWin = baseWindow({ width: 1240, height: 800, minWidth: 980, minHeight: 640, title: 'Libre Cours' });
  appWin.loadFile(path.join(__dirname, 'renderer', 'app.html'));
  appWin.once('ready-to-show', () => appWin.show());
  appWin.on('closed', () => { appWin = null; });
}

app.whenReady().then(() => {
  const state = readState();
  const forceInstall = process.argv.includes('--reinstaller');
  if (state && !forceInstall) openApp(); else openInstaller();
});
app.on('window-all-closed', () => app.quit());

// ---------- IPC ----------
ipcMain.handle('contenu', () => readContent());
ipcMain.handle('etat', () => readState());
ipcMain.handle('dossier-defaut', () => path.join(app.getPath('documents'), 'Libre Cours'));

ipcMain.handle('choisir-dossier', async (e, actuel) => {
  const res = await dialog.showOpenDialog(BrowserWindow.fromWebContents(e.sender), {
    title: 'Choisir le dossier d’installation',
    defaultPath: actuel || app.getPath('documents'),
    properties: ['openDirectory', 'createDirectory'],
  });
  if (res.canceled || !res.filePaths[0]) return null;
  return path.join(res.filePaths[0], 'Libre Cours');
});

// Installation réelle : on copie les sources du dossier (le « code source » de l'enquête)
// dans le dossier choisi. Chaque fichier écrit est renvoyé au renderer pour la barre de progression.
ipcMain.handle('installer', async (e, { dossier, composants }) => {
  const { projet, transcriptions } = readContent();
  const choisis = projet.composants.filter(c => composants.includes(c.id) && c.fichier);
  const avecTranscriptions = composants.includes('transcriptions');
  const plan = [
    ['LISEZMOI.md', lisezMoi(projet)],
    ['LICENCE.txt', fs.readFileSync(path.join(__dirname, '..', 'LICENSE'), 'utf8')],
    ['00-introduction.md', fs.readFileSync(path.join(CONTENT_DIR, projet.etapes.bienvenue), 'utf8')],
    ['01-contrat-de-licence.md', fs.readFileSync(path.join(CONTENT_DIR, projet.etapes.licence), 'utf8')],
    ...choisis.map(c => [`composants/${c.fichier}`, fs.readFileSync(path.join(CONTENT_DIR, c.fichier), 'utf8')]),
    ['donnees/enquetes.json', fs.readFileSync(path.join(CONTENT_DIR, 'enquetes.json'), 'utf8')],
    ['donnees/grille-de-codage.json', fs.readFileSync(path.join(CONTENT_DIR, 'grille.json'), 'utf8')],
    ['donnees/projet.json', fs.readFileSync(path.join(CONTENT_DIR, 'projet.json'), 'utf8')],
    ...(avecTranscriptions ? Object.entries(transcriptions).map(([id, md]) => [`transcriptions/${id}.md`, md]) : []),
  ];
  const IMG = path.join(CONTENT_DIR, 'images');
  if (fs.existsSync(IMG)) for (const f of fs.readdirSync(IMG)) plan.push([`images/${f}`, fs.readFileSync(path.join(IMG, f))]);
  fs.mkdirSync(dossier, { recursive: true });
  const ecrits = [];
  for (const [rel, contenu] of plan) {
    const cible = path.join(dossier, rel);
    fs.mkdirSync(path.dirname(cible), { recursive: true });
    fs.writeFileSync(cible, contenu);
    ecrits.push({ fichier: rel, octets: Buffer.byteLength(contenu) });
  }
  const etat = { dossier, composants, date: new Date().toISOString(), version: projet.version, machine: os.hostname() };
  fs.mkdirSync(app.getPath('userData'), { recursive: true });
  fs.writeFileSync(STATE_FILE(), JSON.stringify(etat, null, 2));
  return { ecrits, etat };
});

ipcMain.handle('lancer-app', () => { openApp(); if (installerWin) installerWin.close(); });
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
  return `# ${projet.nom}\n\n${projet.sousTitre}\n\nPar ${projet.auteurs.join(', ')}.\nResponsable : ${projet.responsable}.\n\n` +
    `Ce dossier contient les sources de l'enquête, installées par le programme ${projet.nom}.\n` +
    `Comme pour un logiciel libre, vous pouvez les lire, les étudier, les modifier et les redistribuer.\n`;
}
