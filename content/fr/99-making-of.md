## Comment nous avons fabriqué ce logiciel

Ce programme est lui-même un petit logiciel libre. Plutôt qu'un dossier PDF, nous avons choisi de livrer l'enquête sous la forme d'un installateur : la licence à accepter devient la présentation de notre méthode, l'installation copie réellement les sources de l'enquête sur l'ordinateur, et l'application qui s'ouvre à la fin permet de lire le dossier complet.

### 1. Documenter

L'enquête repose sur neuf entretiens semi-directifs menés en septembre et octobre 2026, en visio ou par écrit, par quatre membres du groupe. Les entretiens ont été transcrits automatiquement, puis analysés avec une même grille de codage de douze dimensions. Une restitution intermédiaire sous forme de slides (corpus, parcours, cartographie, résultats, controverses) a servi de base à la rédaction.

### 2. Formaliser l'enquête

Chaque partie suit le même gabarit, fixé par le cours : une question, deux observations, et pour chaque observation une description, des verbatims, des appuis visuels et une bibliographie ; puis une synthèse qui reformule la question et propose des hypothèses numérotées. Les retours de l'enseignant ont conduit à préciser les questions (1.2, partie 2, 2.2), à restructurer la 2.2 et à vérifier toutes les citations contre les transcriptions.

### 3. Le mood board

Nous sommes partis des interfaces d'installation et des écrans de magnétoscope : menus VHS bleus, assistants Windows 95, fenêtres empilées, écrans de glisser-déposer de macOS.

:::figure
![Mood board du projet](images/moodboard.jpg)

Mood board : menus VHS, assistant « Welcome to Internet », fenêtres rétro, interfaces actuelles.
:::

Nous en avons gardé quelques codes graphiques : le bleu électrique, les boutons Windows 95, la police pixel VT323, les fenêtres à barre lavande. Le reste a été allégé pour privilégier la lecture.

### 4. Le processus de création

:::figure
![Première version de l'installateur](images/makingof-v1.jpg)

Première version : écran VHS chargé, coins arrondis, trois polices.
:::

:::figure
![Deuxième version de l'installateur](images/makingof-v2.jpg)

Deuxième version : fond vide, tout carré, deux polices.
:::

La troisième version, celle que vous utilisez, suit les retours de l'enseignant : l'installateur ne montre plus que le plan, le texte complet se lit dans l'application, le corps du texte passe dans une police avec empattements, et les sources deviennent des liens.

### 5. Travailler avec une IA

Le code de l'installateur a été écrit avec Claude, l'assistant d'Anthropic, à partir de nos consignes. Nous avons fourni le contenu (textes, grille, transcriptions, slides) et le mood board ; l'IA a proposé une structure technique, que nous avons corrigée à chaque étape. Quelques consignes clés :

- « Quand on télécharge ce .exe, il y a toutes les étapes d'installation d'un logiciel, et ces étapes expliquent notre projet. »
- « Ça fait un peu too much. Tout doit être carré. On garde deux polices, celles du mood board. »
- « Est-ce que le dossier répond bien à tout ce qui est écrit dans ce texte ? Sinon, refais les fichiers. »

C'est un cas concret de ce que décrit la partie 3.2 : l'IA nous a permis de fabriquer un logiciel sans savoir le programmer, ce qui pose aussi la question de ce que nous avons réellement appris à faire.

### 6. Les outils

Le programme est construit avec Electron (licence MIT) et marked (licence MIT). Les polices VT323, IBM Plex Mono et IBM Plex Serif sont sous licence SIL Open Font License. Le code est publié sous GPL-3.0, les textes sous CC BY-SA 4.0.
