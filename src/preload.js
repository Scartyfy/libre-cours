const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  contenu: (langue) => ipcRenderer.invoke('contenu', langue),
  etat: () => ipcRenderer.invoke('etat'),
  langue: (l) => ipcRenderer.invoke('langue', l),
  dossierDefaut: () => ipcRenderer.invoke('dossier-defaut'),
  choisirDossier: (actuel) => ipcRenderer.invoke('choisir-dossier', actuel),
  installer: (opts) => ipcRenderer.invoke('installer', opts),
  lancerApp: () => ipcRenderer.invoke('lancer-app'),
  reinstaller: () => ipcRenderer.invoke('reinstaller'),
  desinstaller: () => ipcRenderer.invoke('desinstaller'),
  ouvrirDossier: (p) => ipcRenderer.invoke('ouvrir-dossier', p),
  ouvrirLien: (u) => ipcRenderer.invoke('ouvrir-lien', u),
  fenetre: (a) => ipcRenderer.send('fenetre', a),
});
