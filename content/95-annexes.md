## Annexes

### Grille de codage complète

Une même grille appliquée aux neuf entretiens. Faire défiler horizontalement pour voir chaque personne.

:::grille tout
:::



### Benchmark : test comparatif Inkscape / Scribus

**Protocole.** Scénario comparable : création d'un mini-dossier de deux pages, avec une couverture vectorielle sur Inkscape et une mise en page éditoriale sur Scribus. Critères d'évaluation : qualité, contrôle, gouvernance, licence, coût, temps, accessibilité, sobriété.

**Hypothèses.** L'écosystème combiné Inkscape + Scribus permet un livrable professionnel à coût nul. Les formats ouverts renforcent le contrôle, mais exigent une adaptation des méthodes. Les logiciels libres changent notre façon de créer : au lieu d'acheter un outil fermé, on participe à une communauté qui partage ses idées et s'entraide.

| | Inkscape | Scribus |
|---|---|---|
| Fonctionnel | Édition vectorielle avancée, alternative directe à Adobe Illustrator pour le web et l'impression. | Mise en page professionnelle : grilles, typographie, exports. |
| Technique | Format natif SVG : code source lisible, fichiers pérennes. | Format XML ouvert (.sla), gestion des couleurs via LittleCMS, éléments vectoriels et matriciels. |
| Esthétique et usages | Liberté formelle élevée ; interface modernisée, mais qui demande d'adapter les habitudes des suites propriétaires. | Esthétique sobre et structurée, héritée des traditions typographiques suisses ; adapté à l'édition indépendante. |
| Gouvernance et licence | Soutenu par la Software Freedom Conservancy ; GNU GPL v3. | Communauté active ; GNU GPL v2+. |

**1. Installation.** Inkscape : téléchargement d'un fichier .dmg (macOS) et glisser-déposer dans les Applications, sans friction apparente pour un utilisateur habitué aux logiciels grand public. Scribus : installation préalable d'un logiciel tiers (Ghostscript) pour la gestion avancée du PostScript et du PDF, soit une barrière d'entrée plus haute, qui montre un fossé entre une logique purement technique et les attentes d'utilisateurs formés aux suites Adobe.

:::figure
![Installation de Ghostscript](images/test-installation-ghostscript.png)

![Installation de Scribus](images/test-installation-scribus.png)

![Installation d'Inkscape](images/test-installation-inkscape.png)

Installation sur macOS : Ghostscript (prérequis de Scribus), Scribus, Inkscape.
:::

**2. Problèmes rencontrés à l'usage.**

| | Inkscape | Scribus |
|---|---|---|
| Couleurs et polices | Difficile d'obtenir les bonnes teintes pour l'impression (mode CMJN), contrairement à Illustrator. | Très strict sur les polices ; plante parfois si une police ne lui convient pas. |
| Fichiers | Les PDF et fichiers d'autres logiciels s'ouvrent mal : textes déplacés, calques parfois disparus. | Une image liée déplacée dans les dossiers casse le lien. |
| Prise en main | Ralentit dès que le dessin devient complexe. | Interface peu intuitive : il faut s'accrocher pour comprendre. |

### Réseau de citations

OSP / Open Source Publishing ; PrePostPrint ; Julie Blanc (thèse) ; Yann Trividic (Après le libre) ; Framasoft (association française de vulgarisation du libre) ; Designers Éthiques ; Open Source Initiative (OSI) ; Superbloom (projet USER) ; Aria.dog ; Andrew Abbott (1981) ; Open Source Design ; À la french (podcast).

Lien complémentaire : https://user-project.superbloom.design/process/literature-review/ — cette revue de littérature du projet USER (Superbloom) documente les failles systémiques de l'utilisabilité dans l'écosystème open source et appuie le constat que les logiciels libres sont structurellement pensés par et pour des ingénieurs.

