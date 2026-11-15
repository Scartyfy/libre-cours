/* Libre Cours — fonctions partagées (installateur + application) */
(function () {
  // ---------- Accès aux données : Electron (window.api) ou aperçu navigateur ----------
  const shim = {
    async contenu() {
      const base = '../../content/';
      const projet = await (await fetch(base + 'projet.json')).json();
      const enquetes = await (await fetch(base + 'enquetes.json')).json();
      const grille = await (await fetch(base + 'grille.json')).json();
      const noms = ['00-bienvenue.md', '01-licence.md', ...projet.composants.map(c => c.fichier)];
      const fichiers = {};
      for (const n of [...new Set(noms)].filter(Boolean)) fichiers[n] = await (await fetch(base + n)).text();
      const transcriptions = {};
      for (const p of enquetes.personnes) { try { const r = await fetch(base + 'transcriptions/' + p.id + '.md'); if (r.ok) transcriptions[p.id] = await r.text(); } catch {} }
      return { projet, enquetes, grille, fichiers, transcriptions, plateforme: 'web' };
    },
    async etat() { try { return JSON.parse(localStorage.getItem('lc-etat')); } catch { return null; } },
    async dossierDefaut() { return '~/Documents/Libre Cours'; },
    async choisirDossier(a) { return a; },
    async installer({ dossier, composants }) {
      const etat = { dossier, composants, date: new Date().toISOString() };
      try { localStorage.setItem('lc-etat', JSON.stringify(etat)); } catch {}
      return { ecrits: [], etat };
    },
    async lancerApp() { location.href = 'app.html'; },
    async reinstaller() { location.href = 'installer.html'; },
    async ouvrirDossier() {},
    async ouvrirLien(u) { window.open(u, '_blank'); },
    fenetre() {},
  };
  const api = window.api || shim;

  // ---------- Markdown ----------
  function echapper(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  // Ligne d'infos d'un entretien (3e ligne de la transcription : *date · mode · durée · mené par*)
  function infosEntretien(md) {
    const m = (md || '').match(/^\*(.+)\*$/m);
    return m ? m[1] : '';
  }

  function tableEnquetes(enquetes, transcriptions = {}) {
    const lignes = enquetes.personnes.map((p, i) => `
      <tr>
        <td class="num">${String(i + 1).padStart(2, '0')}</td>
        <td><strong>${echapper(p.nom)}</strong><br><span class="discret">${echapper(p.role)}</span></td>
        <td>${echapper(infosEntretien(transcriptions[p.id]))}</td>
      </tr>`).join('');
    return `<table class="enquetes"><thead><tr><th>#</th><th>Personne</th><th>Entretien</th></tr></thead><tbody>${lignes}</tbody></table>`;
  }

  // Fichier virtuel regroupant les transcriptions (une sous-partie ### par personne)
  function mdTranscriptions(enquetes, transcriptions = {}) {
    return '## Transcriptions des entretiens\n\n' + enquetes.personnes.filter(p => transcriptions[p.id])
      .map(p => transcriptions[p.id].replace(/^# Entretien — .*$/m, `### ${p.nom}`)).join('\n\n');
  }

  function rendre(md, ctx = {}) {
    // Blocs personnalisés :::nom ... :::
    const blocs = [];
    md = md.replace(/^:::([\w-]+(?:[ \t][^\n]*)?)\n([\s\S]*?)^:::\s*$/gm, (_, nom, interieur) => {
      nom = nom.trim();
      let html = '';
      if (nom === 'enquetes' && ctx.enquetes) html = tableEnquetes(ctx.enquetes, ctx.transcriptions);
      else if (nom.startsWith('grille')) html = tableGrille(nom.slice(6).trim() || 'tout', ctx);
      else if (nom === 'dimensions') html = listeDimensions(ctx);
      else if (nom === 'carte' && ctx.enquetes) { const presents = new Set(ctx.enquetes.personnes.map(p => p.iaCamp)); html = `<figure class="figure"><svg class="carte-statique" viewBox="0 0 760 520">${carteSVG(ctx.enquetes.personnes)}</svg><div class="legende-carte">${Object.entries(IA).filter(([k]) => presents.has(k)).map(([, v]) => `<span class="tag" style="background:${v.f};color:${v.c}">■ ${v.lib}</span>`).join(' ')}</div><figcaption>${marked.parseInline(interieur.trim() || 'Cartographie capital-code × politisation.')}</figcaption></figure>`; }
      else if (nom === 'figure') html = `<figure class="figure">${marked.parse(interieur)}</figure>`;
      else if (nom === 'a-venir') html = `<div class="a-venir"><span class="a-venir-tag">EN ATTENTE</span>${marked.parse(interieur)}</div>`;
      else html = `<div class="bloc-${nom}">${marked.parse(interieur)}</div>`;
      blocs.push(html);
      return `\n<div data-bloc="${blocs.length - 1}"></div>\n`;
    });
    let html = marked.parse(md, { breaks: false });
    html = html.replace(/<div data-bloc="(\d+)"><\/div>/g, (_, i) => blocs[+i]);
    // Images du dossier (content/images)
    html = html.replace(/src="images\//g, 'src="../../content/images/');
    // Liens externes → navigateur
    html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" data-externe');
    return html;
  }

  // Découpe un fichier en sous-sections (### …) pour l'arbre des composants
  function sections(md) {
    const parts = md.split(/^(?=### )/m);
    const titreH2 = (md.match(/^## (.+)$/m) || [])[1] || '';
    const out = [];
    for (const p of parts) {
      const m = p.match(/^### (.+)$/m);
      if (m && p.startsWith('### ')) out.push({ titre: m[1].trim(), md: p });
    }
    return { titre: titreH2, intro: parts[0], sections: out };
  }

  function mots(md) { return (md.replace(/[#>*_\-:]/g, ' ').match(/\S+/g) || []).length; }

  // ---------- Image tramée (dithering) générée au canvas ----------
  const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];

  function trame(canvas, dessin, { pixel = 2, encre = [29, 23, 255], papier = [246, 245, 240] } = {}) {
    const W = canvas.width, H = canvas.height;
    const w = Math.ceil(W / pixel), h = Math.ceil(H / pixel);
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const t = tmp.getContext('2d');
    dessin(t, w, h);
    const src = t.getImageData(0, 0, w, h).data;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const sx = Math.floor(x / pixel), sy = Math.floor(y / pixel);
      const i = (sy * w + sx) * 4;
      const lum = (src[i] * 0.3 + src[i + 1] * 0.59 + src[i + 2] * 0.11) / 255;
      const seuil = (BAYER[(sy % 8) * 8 + (sx % 8)] + 0.5) / 64;
      const c = lum > seuil ? papier : encre;
      const o = (y * W + x) * 4;
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  // Globe éclairé avec méridiens : clin d'œil à l'« Assistant Internet »
  function dessinGlobe(rot = 0) {
    return (t, w, h) => {
      const g = t.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e4e4e4');
      t.fillStyle = g; t.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.56, r = Math.min(w, h) * 0.36;
      const rg = t.createRadialGradient(cx - r * 0.45, cy - r * 0.5, r * 0.1, cx, cy, r * 1.05);
      rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.55, '#7a7a7a'); rg.addColorStop(1, '#0a0a0a');
      t.fillStyle = rg; t.beginPath(); t.arc(cx, cy, r, 0, Math.PI * 2); t.fill();
      t.save(); t.beginPath(); t.arc(cx, cy, r, 0, Math.PI * 2); t.clip();
      t.strokeStyle = 'rgba(0,0,0,0.85)'; t.lineWidth = Math.max(1, r * 0.018);
      for (let k = -3; k <= 3; k++) { // parallèles
        const yy = cy + (k / 4) * r; const rr = Math.sqrt(Math.max(0, r * r - (yy - cy) ** 2));
        t.beginPath(); t.ellipse(cx, yy, rr, rr * 0.12, 0, 0, Math.PI * 2); t.stroke();
      }
      for (let k = 0; k < 6; k++) { // méridiens
        const a = (k / 6) * Math.PI + rot;
        t.beginPath(); t.ellipse(cx, cy, Math.abs(Math.cos(a)) * r, r, 0, 0, Math.PI * 2); t.stroke();
      }
      t.restore();
      // pointillés « connexion »
      t.fillStyle = '#000';
      for (let i = 0; i < 9; i++) { t.beginPath(); t.arc(cx - r * 0.9 + i * r * 0.05, cy - r * 1.05 - i * r * 0.07, r * 0.025, 0, 7); t.fill(); }
      // petit ordinateur
      const ox = cx - r * 0.55, oy = cy - r * 1.6, s = r * 0.42;
      t.fillStyle = '#f2f2f2'; t.fillRect(ox, oy, s, s * 0.8);
      t.fillStyle = '#222'; t.fillRect(ox + s * 0.1, oy + s * 0.1, s * 0.8, s * 0.55);
      t.fillStyle = '#ddd'; t.fillRect(ox - s * 0.1, oy + s * 0.82, s * 1.2, s * 0.18);
    };
  }

  // Copyleft : un © retourné, éclairé en relief (écran de licence)
  function dessinLibertes(t, w, h) {
    t.fillStyle = '#fafafa'; t.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h * 0.48, r = Math.min(w, h) * 0.36;
    const ombre = t.createRadialGradient(cx, cy + r * 1.05, r * 0.1, cx, cy + r * 1.05, r * 1.1);
    ombre.addColorStop(0, 'rgba(0,0,0,.45)'); ombre.addColorStop(1, 'rgba(0,0,0,0)');
    t.save(); t.scale(1, 0.25); t.fillStyle = ombre; t.beginPath(); t.arc(cx, (cy + r * 1.05) * 4, r * 1.1, 0, 7); t.fill(); t.restore();
    const g = t.createRadialGradient(cx - r * 0.4, cy - r * 0.45, r * 0.05, cx, cy, r * 1.1);
    g.addColorStop(0, '#9a9a9a'); g.addColorStop(0.6, '#2a2a2a'); g.addColorStop(1, '#000');
    t.fillStyle = g; t.beginPath(); t.arc(cx, cy, r, 0, 7); t.fill();
    t.fillStyle = '#fafafa'; t.beginPath(); t.arc(cx, cy, r * 0.8, 0, 7); t.fill();
    // C retourné (ouverture à gauche)
    t.lineWidth = r * 0.2; t.lineCap = 'butt';
    const g2 = t.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    g2.addColorStop(0, '#666'); g2.addColorStop(1, '#000');
    t.strokeStyle = g2; t.beginPath(); t.arc(cx, cy, r * 0.42, -Math.PI * 0.72, Math.PI * 0.72); t.stroke();
  }

  // ---------- Cartographie capital-code × politisation ----------
  const IA = {
    contre: { lib: 'Refus de l\u2019IA', c: '#e2457c', f: '#fde7ef' },
    reticent: { lib: 'Réticence, usage très limité', c: '#f2661c', f: '#fff0e6' },
    usage: { lib: 'Usage (ponctuel à favorable)', c: '#1d17ff', f: '#e9e8ff' },
    nc: { lib: 'Non documenté', c: '#8b8b93', f: '#f0efeb' },
  };
  const STATUT = {
    salarie: { lib: 'Salarié·e', c: '#1d17ff', f: '#e9e8ff' },
    independant: { lib: 'Indépendant·e / freelance', c: '#f2661c', f: '#fff0e6' },
    fonctionnaire: { lib: 'Fonctionnaire', c: '#1a9a52', f: '#e2f6ea' },
  };
  const categorieStatut = s => /fonctionnaire/i.test(s) ? 'fonctionnaire' : /indépendant|freelance/i.test(s) ? 'independant' : 'salarie';

  function carteSVG(personnes, { mode = 'ia', choisi = null } = {}) {
    const W = 760, H = 520, M = { g: 70, d: 24, h: 24, b: 56 };
    const X = v => M.g + v * (W - M.g - M.d);
    const Y = v => H - M.b - v * (H - M.h - M.b);
    let s = '';
    for (let k = 1; k < 4; k++) {
      s += `<line class="grille" x1="${X(k / 4)}" y1="${Y(0)}" x2="${X(k / 4)}" y2="${Y(1)}"/>`;
      s += `<line class="grille" x1="${X(0)}" y1="${Y(k / 4)}" x2="${X(1)}" y2="${Y(k / 4)}"/>`;
    }
    s += `<line class="axe" x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(0)}"/><line class="axe" x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(1)}"/>`;
    s += `<path d="M${X(1)} ${Y(0)} l-8 -5 v10z M${X(0)} ${Y(1)} l-5 8 h10z" fill="#101014"/>`;
    s += `<text class="lib-axe" x="${X(0)}" y="${Y(0) + 26}">faible</text><text class="lib-axe" x="${X(1)}" y="${Y(0) + 26}" text-anchor="end">fort</text>`;
    s += `<text class="lib-axe" x="${X(0.5)}" y="${Y(0) + 44}" text-anchor="middle" style="fill:#101014">Capital-code →</text>`;
    s += `<text class="lib-axe" transform="translate(${X(0) - 44} ${Y(0.5)}) rotate(-90)" text-anchor="middle" style="fill:#101014">Politisation →</text>`;
    s += `<text class="lib-axe" transform="translate(${X(0) - 22} ${Y(0)}) rotate(-90)">utilitaire</text>`;
    s += `<text class="lib-axe" transform="translate(${X(0) - 22} ${Y(1)}) rotate(-90)" text-anchor="end">militant</text>`;
    for (const p of personnes) {
      const x = X(p.code), y = Y(p.politique);
      const c = mode === 'ia' ? (IA[p.iaCamp] || IA.nc) : STATUT[categorieStatut(p.statut)];
      const texte = p.nom, etq = p.etiquette ? ` · ${p.etiquette}` : '';
      const larg = (texte.length + etq.length) * 7.2 + 34;
      const aGauche = x + larg > W - 4;
      const rx = aGauche ? x - larg - 6 : x + 6;
      s += `<g class="point ${choisi === p.id ? 'choisi' : ''}" data-id="${p.id}">
        <rect class="fond" x="${rx}" y="${y - 13}" width="${larg}" height="26" fill="${c.f}"/>
        <rect class="pastille" x="${x - 6}" y="${y - 6}" width="12" height="12" fill="${c.c}"/>
        <text x="${rx + (aGauche ? 12 : 16)}" y="${y + 4}" fill="${c.c}">${echapper(texte)}<tspan class="etq" fill="#55555e">${echapper(etq)}</tspan></text>
      </g>`;
    }
    return s;
  }

  // ---------- Grille de codage ----------
  // :::grille 01,03  → personnes en lignes, dimensions choisies en colonnes
  // :::grille tout   → grille complète (dimensions en lignes, personnes en colonnes)
  function tableGrille(arg, ctx) {
    const g = ctx.grille, personnes = ctx.enquetes?.personnes || [];
    if (!g) return '';
    const nomCourt = p => p.id === 'freecad' ? 'Anonyme (FreeCAD)' : p.nom;
    if (arg === 'tout') {
      const tete = `<tr><th>Dimension</th>${personnes.map(p => `<th>${echapper(nomCourt(p))}</th>`).join('')}</tr>`;
      const corps = g.blocs.map(b => `<tr class="bloc-ligne"><td colspan="${personnes.length + 1}">${b.num} · ${echapper(b.titre)}</td></tr>` +
        b.dimensions.map(d => `<tr><td class="dim"><span class="num-dim">${d}</span> ${echapper(g.dimensions[d])}</td>${personnes.map(p => `<td>${echapper(g.valeurs[p.id]?.[d] || '')}</td>`).join('')}</tr>`).join('')).join('');
      return `<div class="grille-defile scroll"><table class="grille grille-complete">${tete}${corps}</table></div>`;
    }
    const dims = arg.split(/[ ,]+/).filter(d => g.dimensions[d]);
    const tete = `<tr><th>Personne</th>${dims.map(d => `<th><span class="num-dim">${d}</span> ${echapper(g.dimensions[d])}</th>`).join('')}</tr>`;
    const corps = personnes.map(p => `<tr><td><strong>${echapper(nomCourt(p))}</strong></td>${dims.map(d => `<td>${echapper(g.valeurs[p.id]?.[d] || '')}</td>`).join('')}</tr>`).join('');
    return `<figure class="figure"><table class="grille">${tete}${corps}</table><figcaption>Grille de codage, dimension${dims.length > 1 ? 's' : ''} ${dims.join(', ')}.</figcaption></figure>`;
  }

  function listeDimensions(ctx) {
    const g = ctx.grille; if (!g) return '';
    return `<div class="dimensions">${g.blocs.map(b => `<div class="dim-bloc"><div class="dim-titre">${b.num} · ${echapper(b.titre)}</div>${b.dimensions.map(d => `<div><span class="num-dim">${d}</span> ${echapper(g.dimensions[d])}</div>`).join('')}</div>`).join('')}</div>`;
  }

  // Liens externes et boutons de fenêtre
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-externe]');
    if (a) { e.preventDefault(); api.ouvrirLien(a.href); }
    const b = e.target.closest('[data-fenetre]');
    if (b) api.fenetre(b.dataset.fenetre);
  });

  window.LC = { api, IA, STATUT, categorieStatut, carteSVG, rendre, sections, mots, echapper, mdTranscriptions, infosEntretien, trame, dessinGlobe, dessinLibertes };
})();
