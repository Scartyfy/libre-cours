# Libre Cours

Enquête SHS « Design avec les logiciels libres et les communs numériques » (Axe 2), livrée sous la forme d'un **vrai installateur** pour Windows, macOS et Linux.

Chaque étape de l'installation fait partie du dossier :

| Étape | Contenu |
|---|---|
| Bienvenue | Introduction, problématique, origines du libre |
| Contrat de licence | Méthode, liste des 9 personnes enquêtées, limites de l'enquête (à faire défiler avant d'accepter) |
| Dossier | Choix du dossier où les **sources** de l'enquête seront réellement copiées |
| Composants | Les trois parties, la conclusion et les annexes, lisibles en entier |
| Installation | Barre de progression, avec les verbatims qui défilent |
| Terminé | Conclusion, puis lancement de l'application |

Une fois « installée », l'application s'ouvre : cartographie capital-code × politisation, fiches des enquêté·es, lecture complète du dossier, sources.

Par Alann Samson, Alec Mignot, Arthur Chauvin, Bastien Meunier, Joschka Mayer, Théa Henny. Responsable : Anthony Ferretti.

---

## Modifier le texte (sans coder)

Le contenu est dans **`content/`**, en deux langues : `content/fr/` et `content/en/` (mêmes noms de fichiers).

| Fichier | Où il apparaît |
|---|---|
| `00-bienvenue.md` | Écran de bienvenue (court) et début du dossier |
| `01-licence.md` | Contrat de licence : méthode, entretiens, limites |
| `10-partie-1.md`, `20-partie-2.md`, `30-partie-3.md` | Plan dans l'installateur, texte complet dans l'app |
| `90-conclusion.md`, `95-annexes.md` | App (dossier, sources) |
| `99-making-of.md` | Onglet Making-of |
| `enquetes.json`, `grille.json`, `projet.json` | Données (personnes, grille de codage, composants) |
| `../entretiens.json` | Dates, durées et intervieweurs (commun aux deux langues) |
| `../transcriptions/` | Les 9 transcriptions |
| `../images/` | Captures et visuels |

Repères : `### 2.2 Titre` = sous-partie ; `#### Observation…` ; `##### Verbatims` ; une ligne `Question soulevée : …` et des puces `- Hypothèse 5 (H5) : …` sont mises en forme automatiquement. Un verbatim se termine par `> — **Nom**` : la date et le lien vers la transcription s'ajoutent tout seuls. Blocs : `:::grille 03 09`, `:::carte`, `:::chaine`, `:::figure`.

## Lancer en local

```bash
npm install
npm start                 # démarre (ou ouvre l'app si déjà installée)
npm run start:app        # ouvre directement l'application
```

## Fabriquer les installateurs

Les trois versions sont fabriquées automatiquement par GitHub Actions (`.github/workflows/build.yml`) :

1. Onglet **Actions** → « Installateurs » → **Run workflow** : les fichiers sont téléchargeables en bas de la page du run.
2. Ou publier une version : `git tag v1.0.0 && git push --tags` → une *Release* est créée avec `Libre-Cours-Setup.exe`, `Libre-Cours.dmg` et `Libre-Cours.AppImage`.

En local, sur sa propre machine : `npm run dist:win`, `npm run dist:mac` (sur un Mac uniquement) ou `npm run dist:linux`.

### Avertissements au lancement

Les installateurs ne sont pas signés (une signature coûte environ 99 $/an chez Apple et un certificat payant chez Microsoft) :

- **Windows** : « Windows a protégé votre ordinateur » → *Informations complémentaires* → *Exécuter quand même*.
- **macOS** : ouvrir une première fois, puis *Réglages Système → Confidentialité et sécurité → Ouvrir quand même*.
- **Linux** : `chmod +x Libre-Cours.AppImage` puis double-clic.

## Licences

- Textes de l'enquête : CC BY-SA 4.0. Les verbatims restent la parole des personnes enquêtées.
- Code : GPL-3.0 ou ultérieure (voir `LICENSE`).
- Polices : VT323 et IBM Plex, SIL Open Font License.
