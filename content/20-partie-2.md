## Partie 2 : La chaîne de production, un espace fragile

*La frontière libre/propriétaire se loge-t-elle dans les outils ou dans les formats d’échange ?*

Pour répondre à cette interrogation, il convient de préciser ce que l'on entend ici par « frontière » (comprise comme la ligne de partage ou de rupture entre pratiques d'émancipation et contraintes de l'industrie), par « outils » (les logiciels d'édition et de création comme Scribus, Adobe ou Inkscape) et par « formats d'échange » (les extensions et types de fichiers transmis aux clients ou aux prestataires, tels que .fig, .ai ou les PDF d'impression).

Cette question interroge directement les conditions d'adoption du libre au fil de la chaîne graphique : le « passage » d'un état à un autre ne désigne pas seulement une transition technique, mais une épreuve de force entre des idéaux d'autonomie et la réalité des flux de production. Cette section suit ainsi la chaîne de travail, de l'édition à la livraison.

### 2.1 Les points de rupture de la chaîne

#### Observation 1 : Scribus est le maillon faible de l'impression. Julia, Julien et Adélaïde basculent vers HTML/CSS pour imprimer, faute de réponse satisfaisante de Scribus.

L'usage des logiciels libres de mise en page se heurte régulièrement à des limites techniques lors de la phase finale de la publication. Face aux difficultés rencontrées avec Scribus, plusieurs graphistes font le choix de détourner ou de remplacer l'outil en se tournant vers le code (HTML/CSS) pour garantir la qualité de l'impression.

Premièrement, la transition vers le web-to-print et le code comme solution de contournement : Julia explique ainsi que pour obtenir un PDF d'impression correct, il s'agit de « bidouiller un peu le CSS » et d'ajouter du JavaScript pour pallier les manques des logiciels de PAO ouverts traditionnels. Julien contribue dans ce sens en comparant le code HTML/CSS à de la « glaise », un médium malléable qui permet de s'affranchir du formatage rigide des outils graphiques classiques.

Deuxièmement, les limites d'intuitivité et de rendu : l'ergonomie de Scribus et ses dépendances techniques complexes créent des frictions importantes à l'installation et à l'usage, poussant les praticiens à chercher des alternatives par le code.

##### Verbatims

> « Le web to print [...] il s'agit de bidouiller un peu le CSS. On peut même mettre du javascript par-dessus pour faire en sorte que on ait un PDF d'impression qui soit correct. »
>
> — **Julia**

> « C'est un des points qu'on essaie de signaler de manière assez forte dans Prepostprint [...] combien les outils traditionnels, notamment de la chaîne graphique, sont des outils qui formatent. »
>
> — **Julien Bidoret**

> « Faire de la glaise entre les mains, ça fait pas de toi un potier, mais c'est une connaissance du médium [...] de mon point de vue le code et en particulier le HTML/CSS [...] c'est véritablement de l'ordre de la glaise. »
>
> — **Julien Bidoret (sur le code comme matière)**

> « Au départ je rentre dans cette porte du libre plutôt par le côté bidouillage. [...] J'aime beaucoup que ce soit avec des outils d'impression artisanaux, que ce soit avec des logiciels propriétaires ou avec des outils libres, mettre les mains dedans et parfois détourner les choses un peu de leur usage. »
>
> — **Adélaïde**

##### Appuis visuels

:::grille 05 06
:::

Trois des cinq premiers entretiens situent la rupture au même endroit : Scribus. Le test d'installation présenté en 2.2 en donne un aperçu.

#### Observation 2 : Les formats fermés imposent leur loi. Export vers .fig et .ai pour les clients (Jan D), fichiers propriétaires pour l'impression de stickers (Eriol), compatibilité Adobe (Louis).

Même lorsque les designers souhaitent s'inscrire dans une démarche ouverte, la réalité des échanges professionnels et des prestataires extérieurs les contraint à réintroduire des formats propriétaires au moment de la livraison.

D'une part, la soumission aux exigences des clients et des plateformes tierces : Jan D souligne que la contrainte infrastructurelle l'oblige souvent à exporter ses travaux vers des formats fermés pour répondre aux attentes de ses interlocuteurs. De même, Eriol et Louis témoignent de la nécessité de jongler avec des fichiers propriétaires pour garantir la compatibilité avec les imprimeurs ou l'écosystème dominant d'Adobe, illustrant le fait que la rupture ne se situe pas dans l'acte de création initial, mais bien au bout de la chaîne, au moment de l'export et de la livraison.

##### Verbatims

> « The main barrier is infrastructural, i.e. clients and fellow designers assume you use certain tools (which are usually not open source). It needs effort to go against this. » (« La principale barrière est infrastructurelle, c'est-à-dire que les clients et les pairs designers supposent que vous utilisez certains outils [qui ne sont généralement pas open source]. Il faut des efforts pour aller à l'encontre de cela. »)
>
> — **Jan D**

> « [...] le déclencheur, c'est l'envie d'avoir un peu plus de contrôle sur les données et puis aussi pour mes clients d'éviter d'être dépendant de certaines entreprises. » (Mais confronté à la réalité des flux de travail, l'usage des formats de compatibilité reste incontournable).
>
> — **Louis**

> « Les logiciels propriétaires, ils sont enfin, ils nous maintiennent captifs [...] c'est extrêmement politique et en même temps dans la pratique, la réalité fait que ça se fait vraiment plus doucement. »
>
> — **Adélaïde**

##### Appuis visuels

:::grille 08
:::

##### Synthèse de la sous-partie 2.1

Question soulevée : la frontière libre/propriétaire se loge-t-elle dans les choix d'outils initiaux ou dans les contraintes imposées par les formats d'échange lors du passage au client ?

- Hypothèse 5 (H5) : la rupture se situe au moment de l'export et de la livraison au client, le format d'échange dictant sa loi par-delà le choix d'un outil de création ouvert.

- Hypothèse 6 (H6) : les conditions d'adoption (installation, prise en main et ergonomie) pèsent autant que les fonctionnalités elles-mêmes dans la décision de basculer (ex. installation d'Inkscape par simple glisser-déposer versus la complexité technique de Scribus couplée à Ghostscript).

### 2.2 L'ergonomie et la cohérence des interfaces

*Le problème vient-il de l'outil ou de la culture de développement ?*

Quand la chaîne de production casse (2.1), c'est souvent sur l'objet que l'on touche à chaque geste : l'interface. C'est aussi ce que nos enquêtés critiquent le plus spontanément. Pourtant, en les écoutant de près, le reproche se déplace. On part d'un « les interfaces libres sont laides », et l'on arrive à un « personne n'est chargé de les penser ». Cette sous-partie suit ce déplacement, en prenant le cas de FreeCAD, que nous avons pu documenter de l'intérieur, comme fil conducteur.

#### Observation 1 : Des interfaces libres vues comme difficiles, parce qu'elles n'ont pas été conçues

Le premier mouvement est celui du choc. Julia arrive dans une coopérative après une formation entièrement Adobe, et ce qui la frappe en premier est l'écart d'interface. Elle précise à propos de Scribus qu'il n'y a ni nuancier ni roue chromatique. Julien décrit le même inconfort avec GIMP, qui ne permettait pas, jusqu'à récemment, de déplacer deux calques en même temps. Jan C, lui, regrette l'absence de recherche dans les menus, comme l'aide de macOS qui surligne l'entrée cherchée. Trois enquêtés sur neuf au moins formulent ce type de critique.

Le cas FreeCAD montre comment une telle interface se fabrique. Notre interlocuteur est ingénieur mécanique dans l'aéronautique et contributeur bénévole depuis trois à quatre ans. Il siège au groupe de travail sur l'interface sans être ni développeur ni designer de formation. Son diagnostic porte sur la cohérence : FreeCAD a été créé il y a vingt-cinq ans, mais n'a jamais été conçu comme un ensemble. Le mécanisme est celui d'une dette de cohérence : une fonctionnalité est intégrée dès lors que le code passe, sans regard sur l'ensemble, au point que deux fonctions différentes créent le même objet sans faire la même chose (les outils d'esquisse). Ce n'est donc pas un problème de goût, que l'on réglerait en repeignant l'interface, mais une conséquence de la façon dont les décisions se prennent : c'est le code qui décide, et personne ne chapeaute l'ensemble.

Le groupe de travail tente de remettre de l'ordre, mais sa position est fragile : son rôle reste consultatif, même s'il est souvent suivi, et il est entièrement bénévole. Un système de design « avec des tokens », proposé dans le cadre d'une demande de financement, est à l'étude pour rationaliser le thème et l'organisation de l'interface ; il n'est pas, à ce jour, intégré.

Les autres entretiens décrivent le même mécanisme ailleurs : l'interface suit ce qui intéresse ceux qui codent. Julia observe qu'il y a peu de designers dans les contributions et beaucoup d'interfaces produites par des développeurs (elle précise qu'il s'agit d'une supposition). Eriol constate que les projets open source peinent à communiquer avec les designers parce qu'ils parlent le langage de l'ingénierie.

##### Verbatims

> « Le plus gros problème de l'interface de FreeCAD aujourd'hui, même si ça s'améliore, c'est la cohérence. Parce que FreeCAD, ça a été créé il y a 25 ans maintenant, mais ça n'a pas été conçu. »
>
> — **Ingénieur anonyme (FreeCAD)**

> « Quelqu'un arrive, propose une fonctionnalité, si du point de vue code ça passe […] elle va être intégrée. Mais sans aucun regard de la cohérence d'ensemble. »
>
> — **Ingénieur anonyme (FreeCAD)**

> « Les logiciels libres ils sont pas très beaux quoi. Alors les interfaces elles sont assez vite difficiles à comprendre je pense et elles ont l'air très datées. »
>
> — **Julia**

> « Jusqu'à il y a 6 mois on pouvait pas déplacer 2 calques en même temps […] Ça fait 20 ans que Photoshop sait faire ça. »
>
> — **Julien Bidoret**

> « C'est un monde de dev fait par des devs pour des devs et donc bah c'est hyper difficile d'y rentrer. »
>
> — **Julia**

> « Les projets open source ont beaucoup de mal à communiquer avec les designers parce qu'ils ont l'habitude de parler le langage de l'ingénierie. » (traduit de l'anglais)
>
> — **Eriol Fox**

##### Cas d'usage : test comparatif Inkscape / Scribus

Pour éprouver ces critiques, nous avons mené un test sur deux outils libres de la chaîne graphique.

**Protocole.** Scénario comparable : création d'un mini-dossier de deux pages, avec une couverture vectorielle sur Inkscape et une mise en page éditoriale sur Scribus. Critères d'évaluation : qualité, contrôle, gouvernance, licence, coût, temps, accessibilité, sobriété.

**Les deux outils.** Inkscape est un éditeur vectoriel, alternative directe à Adobe Illustrator ; son format natif est le SVG, lisible et pérenne. Il est soutenu par la Software Freedom Conservancy et publié sous licence GNU GPL v3. Scribus est un logiciel de mise en page (grilles, typographie, exports) ; son format .sla est un XML ouvert et la gestion des couleurs passe par LittleCMS. Il est publié sous licence GNU GPL v2+.

**Hypothèses du test.** L'écosystème combiné Inkscape + Scribus permet un livrable professionnel à coût nul. Les formats ouverts renforcent le contrôle, mais exigent une adaptation des méthodes.

**1. L'étape d'installation.** Inkscape s'installe par simple glisser-déposer d'un fichier .dmg dans les Applications : aucune friction apparente pour un utilisateur habitué aux logiciels propriétaires grand public. Scribus demande d'installer au préalable un logiciel tiers, Ghostscript, pour la gestion avancée du PostScript et du PDF. La barrière d'entrée est plus haute, et montre un fossé entre une logique purement technique et les attentes d'utilisateurs formés aux suites Adobe.

:::figure
![Installation de Ghostscript, prérequis de Scribus](images/test-installation-ghostscript.png)
:::

:::figure
![Installation de Scribus par glisser-déposer](images/test-installation-scribus.png)

![Installation d'Inkscape par glisser-déposer](images/test-installation-inkscape.png)

Installation sur macOS : Ghostscript (prérequis de Scribus), puis Scribus et Inkscape.
:::

**2. Les problèmes rencontrés à l'usage.**

| | Inkscape | Scribus |
|---|---|---|
| Couleurs et polices | Difficile d'obtenir les bonnes teintes pour l'impression (mode CMJN), contrairement à Illustrator. | Très strict sur les polices, plante parfois si une police ne lui convient pas. |
| Fichiers | Les PDF et fichiers venant d'autres logiciels s'ouvrent mal : textes déplacés, calques parfois disparus. | Une image liée déplacée dans les dossiers casse le lien, et il devient difficile de retrouver le fil. |
| Prise en main | Ralentit dès que le dessin devient complexe ou détaillé. | Interface peu intuitive : il faut s'accrocher pour comprendre comment tout fonctionne. |

Le test confirme la hiérarchie décrite par les enquêtés : Inkscape est jugé solide, Scribus reste le maillon faible, dès l'installation.

##### Bibliographie

Superbloom, projet USER, *Literature Review: Research on Usability and Open Source Software* : l'ergonomie y est décrite comme reléguée après le code, de façon structurelle. Aria.dog, article sur GIMP cité par Jan D. Designers Éthiques.

#### Observation 2 : Un constat à nuancer, et deux stratégies de designers

Le tableau se nuance vite. Les mêmes enquêtés sont élogieux sur d'autres outils : Julien juge Inkscape plus puissant qu'Illustrator, et Louis, qui travaille quasi exclusivement avec Penpot, ne ressent aucun manque. Il en donne une explication, qui est aussi une limite : beaucoup de logiciels libres copient l'interface du logiciel propriétaire qu'ils remplacent pour ne pas perdre d'utilisateurs. Il précise toutefois que son cœur de métier n'est pas le design, ce qui invite à relativiser son jugement. Un projet qui copie un standard propriétaire échappe à la critique, mais au prix de sa différence.

Le point de comparaison compte aussi : l'ingénieur de FreeCAD estime que l'interface de FreeCAD est meilleure que celle de CATIA V5, standard industriel datant de 1998 ; ce qui lui manque tient aux fonctionnalités métiers. Plusieurs enquêtés déplacent enfin la question vers le coût du changement : pour Adélaïde, apprendre un logiciel libre ne prend pas plus de temps qu'un autre, c'est le changement qui est long ; Eriol dit que son choix tenait moins à la difficulté qu'à la vitesse acquise avec les années sur les outils Adobe.

Face à cette situation, deux stratégies émergent. La première est le **contournement** : Anne-Sophie, qui sait coder, modifie elle-même le CSS quand les développeurs ne voient pas l'importance de ses retours. Le code redevient un levier d'influence sur l'interface, ce qui renvoie à la partie 1. La seconde est la **conquête** : pour Jan C, le designer doit gagner le respect des développeurs, et c'est moins une question d'outils que de communication. Jan D nuance enfin la portée du constat : l'absence de collaboration entre designers et développeurs existe aussi hors du libre, et tient à des identités professionnelles distinctes (Abbott, 1981).

##### Verbatims

> « Quand on connaissait Figma, on trouvait ses marques dans Penpot. »
>
> — **Louis**

> « Il y a pas mal de logiciels libres qui veulent proposer une alternative justement à un logiciel populaire propriétaire et qui du coup essaie de copier une interface utilisateur assez proche pour éviter de perdre justement du monde. »
>
> — **Louis**

> « Inkscape est un outil plus puissant qu'Illustrator de mon point de vue. »
>
> — **Julien Bidoret**

> « Ça prend pas plus de temps d'apprendre un logiciel libre plutôt qu'un autre, c'est le changement qui est long. »
>
> — **Adélaïde**

> « Il y a plein de trucs, ça verrait jamais le jour parce que les devs voient pas l'importance de ce que je vais leur remonter en design. »
>
> — **Anne-Sophie**

##### Appuis visuels

:::grille 07
:::

##### Bibliographie

Abbott, A. (1981), référence citée par Jan D sur les identités professionnelles (très probablement *Status and Strain in the Professions*). Open Source Design, réseau de designers, développeurs et militants pour l'utilisabilité des logiciels open source (opensourcedesign.net).

##### Synthèse de la sous-partie 2.2

Question soulevée : l'incohérence des interfaces libres vient-elle de l'outil, de la licence, ou de la culture de développement qui le produit ?

- Hypothèse 7 (H7) : l'incohérence des interfaces libres est un effet de gouvernance (le code décide, personne ne pilote l'ensemble) et de langage d'ingénieur, bien plus qu'un effet de licence ; FreeCAD et GIMP l'illustrent.
- Hypothèse 8 (H8) : l'ergonomie dépend moins de la licence que de la présence de designers et d'un cadre de décision. Penpot et Inkscape nuancent le constat, mais ils sont bien perçus surtout parce qu'ils copient des standards propriétaires, ce qui les protège de la critique et limite leur originalité.

Le designer qui sait coder contourne le problème : le capital-code devient un levier d'influence sur l'interface, et non seulement une porte d'entrée. Reste une question que FreeCAD laisse ouverte : tout ce travail repose sur des bénévoles. Qui peut se permettre de consacrer du temps à l'ergonomie ? C'est l'objet de la partie 3.

##### Note sur les sources

Verbatims issus de transcriptions automatiques, légèrement nettoyés (hésitations retirées, coupes signalées par […]). Les citations de Jan C, Jan D et Eriol sont traduites de l'anglais par nos soins.
