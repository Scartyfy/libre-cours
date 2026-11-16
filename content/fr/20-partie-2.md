## Partie 2 : La chaîne de production, un espace fragile

*À quel moment de la chaîne de travail un designer qui utilise des outils libres doit-il repasser par des outils ou des formats propriétaires, et ce passage tient-il à l'outil ou au format d'échange ?*

Pour répondre à cette question, nous appelons « frontière » la limite entre ce qu'un designer peut faire entièrement avec des logiciels libres et ce qui l'oblige à revenir au propriétaire. Les « outils » sont les logiciels d'édition et de création (Scribus, Inkscape, la suite Adobe) ; les « formats d'échange » sont les types de fichiers transmis aux clients ou aux prestataires (.fig, .ai, PDF d'impression). Le « passage » désigne le moment précis où le designer franchit cette frontière : il quitte un outil libre pour un outil propriétaire, ou il exporte son travail dans un format fermé.

Cette partie suit la chaîne de travail, de l'édition à la livraison, pour situer ces passages. La sous-partie 2.1 distingue les passages imposés par un outil (observation 1) de ceux imposés par un format (observation 2) ; la sous-partie 2.2 examine l'interface des outils eux-mêmes.

:::chaine
:::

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

> « Passer de InDesign à Scribus je le fais pas parce que je trouve que c'est trop coûteux […] en temps, en énergie. »
>
> — **Adélaïde**

##### Appuis visuels

:::grille 05 06
:::

Trois des cinq premiers entretiens situent la rupture au même endroit : Scribus. Le test d'installation présenté en 2.2 en donne un aperçu.

#### Observation 2 : Les formats fermés imposent leur loi. Export vers .fig et .ai pour les clients (Jan D), fichiers propriétaires pour l'impression de stickers (Eriol), compatibilité Adobe (Louis).

Même lorsque les designers souhaitent s'inscrire dans une démarche ouverte, la réalité des échanges professionnels et des prestataires extérieurs les contraint à réintroduire des formats propriétaires au moment de la livraison.

D'une part, la soumission aux exigences des clients et des plateformes tierces : Jan D souligne que la contrainte infrastructurelle l'oblige souvent à exporter ses travaux vers des formats fermés pour répondre aux attentes de ses interlocuteurs. De même, Eriol et Louis témoignent de la nécessité de jongler avec des fichiers propriétaires pour garantir la compatibilité avec les imprimeurs ou l'écosystème dominant d'Adobe, illustrant le fait que la rupture ne se situe pas dans l'acte de création initial, mais bien au bout de la chaîne, au moment de l'export et de la livraison.

##### Verbatims

> « The main barrier is infrastructural, i.e. clients and fellow designers assume you use certain tools (which are usually not open source). It needs effort to go against this. » (« La principale barrière est infrastructurelle, c'est-à-dire que les clients et les pairs designers supposent que vous utilisez certains outils [qui ne sont généralement pas open source]. Il faut des efforts pour aller à l'encontre de cela. »)
>
> — **Jan D**

> « Là où je peux sentir des blocages, ça peut être si je travaille avec des designers qui utilisent des outils de la suite Adobe. Du coup les fichiers faits sous Photoshop ou Illustrator, moi j'ai pas ces logiciels. […] C'est plus des problèmes de compatibilité en fait. »
>
> — **Louis**

> « Les logiciels propriétaires, ils sont enfin, ils nous maintiennent captifs [...] c'est extrêmement politique et en même temps dans la pratique, la réalité fait que ça se fait vraiment plus doucement. »
>
> — **Adélaïde**

##### Appuis visuels

:::grille 08
:::

##### Synthèse de la sous-partie 2.1

Question soulevée : le passage au propriétaire tient-il d'abord aux outils de création, ou aux formats d'échange imposés au moment de la livraison ?

- Hypothèse 5 (H5) : le passage se produit surtout au moment de l'export et de la livraison au client, le format d'échange dictant sa loi par-delà le choix d'un outil de création ouvert.

- Hypothèse 6 (H6) : les conditions d'adoption (installation, prise en main et ergonomie) pèsent autant que les fonctionnalités elles-mêmes dans la décision de basculer (ex. installation d'Inkscape par simple glisser-déposer versus la complexité technique de Scribus couplée à Ghostscript).

### 2.2 L'ergonomie et la cohérence des interfaces

Quand la chaîne de production casse (2.1), c'est souvent sur l'objet que l'on touche à chaque geste : l'interface. C'est aussi ce que nos enquêtés critiquent le plus spontanément. En les écoutant de près, le reproche se déplace pourtant : on part d'un « les interfaces libres sont laides » et l'on arrive à un « personne n'est chargé de les penser ».

#### Observation 1 : Des interfaces jugées incohérentes, mais des contre-exemples

Julia arrive dans une coopérative après une formation entièrement Adobe, et ce qui la frappe d'abord est l'écart d'interface ; dans Scribus, elle ne trouve ni nuancier ni roue chromatique. Julien décrit le même inconfort avec GIMP. Jan C regrette l'absence de recherche dans les menus des outils libres. Trois enquêtés sur neuf au moins formulent ce type de critique.

Le tableau se nuance vite. Julien juge Inkscape plus puissant qu'Illustrator, et Louis, qui travaille presque uniquement avec Penpot, ne ressent aucun manque. Il en donne lui-même la raison : beaucoup de logiciels libres copient l'interface du logiciel propriétaire qu'ils remplacent pour ne pas perdre d'utilisateurs (il précise toutefois que son cœur de métier n'est pas le design). Un projet qui copie un standard propriétaire échappe à la critique, mais au prix de sa différence. Pour Adélaïde enfin, ce n'est pas l'outil libre qui est long à apprendre, c'est le changement.

##### Verbatims

> « Les logiciels libres ils sont pas très beaux quoi. Alors les interfaces elles sont assez vite difficiles à comprendre je pense et elles ont l'air très datées. »
>
> — **Julia**

> « Jusqu'à il y a 6 mois on pouvait pas déplacer 2 calques en même temps […] Ça fait 20 ans que Photoshop sait faire ça. »
>
> — **Julien Bidoret** (sur GIMP)

> « Honnêtement Inkscape est un outil plus puissant qu'Illustrator de mon point de vue. »
>
> — **Julien Bidoret**

> « Quand on connaissait Figma, on trouvait ses marques dans Penpot. »
>
> — **Louis**

> « Ça prend pas plus de temps d'apprendre un logiciel libre plutôt qu'un autre, c'est le changement qui est long. »
>
> — **Adélaïde**

##### Appuis visuels

Cas d'usage : notre test d'installation des deux outils libres de la chaîne éditoriale. Inkscape s'installe par simple glisser-déposer ; Scribus exige d'installer d'abord un logiciel tiers, Ghostscript. Le protocole et les résultats complets du test sont en annexe.

:::figure
![Installation de Ghostscript, prérequis de Scribus](images/test-installation-ghostscript.png)

![Installation d'Inkscape par glisser-déposer](images/test-installation-inkscape.png)

Installation sur macOS : Ghostscript (prérequis de Scribus), puis Inkscape.
:::

##### Bibliographie

Superbloom, projet USER, *Literature Review: Research on Usability and Open Source Software* : l'ergonomie y est décrite comme reléguée après le code, de façon structurelle.

#### Observation 2 : FreeCAD, une interface sans cohérence d'ensemble

Le cas FreeCAD montre comment une interface se fabrique. Notre interlocuteur, ingénieur mécanique dans l'aéronautique, contribue bénévolement depuis trois à quatre ans au groupe de travail sur l'interface, sans être ni développeur ni designer. Son diagnostic porte sur la cohérence. FreeCAD a été *créé*, c'est-à-dire codé fonction après fonction depuis vingt-cinq ans, mais il n'a jamais été *conçu* : personne n'a dessiné de plan d'ensemble de l'interface avant de l'écrire. Une fonctionnalité est intégrée dès lors que le code passe, sans regard sur l'ensemble, au point que deux fonctions différentes créent le même objet sans faire la même chose. C'est le code qui décide, et personne ne chapeaute. Le groupe de travail tente de remettre de l'ordre, mais son rôle reste consultatif et entièrement bénévole ; un système de design « avec des tokens » est à l'étude, sans être intégré à ce jour.

Les autres entretiens décrivent le même mécanisme : l'interface suit ce qui intéresse ceux qui codent. Julia suppose qu'il y a peu de designers dans les contributions, et Eriol observe que les projets open source parlent le langage de l'ingénierie. Face à cela, Anne-Sophie contourne le problème en modifiant elle-même le CSS ; Jan C mise plutôt sur la confiance à gagner auprès des développeurs.

##### Verbatims

> « Le plus gros problème de l'interface de FreeCAD aujourd'hui, même si ça s'améliore, c'est la cohérence. Parce que FreeCAD, ça a été créé il y a 25 ans maintenant, mais ça n'a pas été conçu. »
>
> — **Ingénieur anonyme (FreeCAD)**

> « Quelqu'un arrive, propose une fonctionnalité, si du point de vue code ça passe […] elle va être intégrée. Mais sans aucun regard de la cohérence d'ensemble. »
>
> — **Ingénieur anonyme (FreeCAD)**

> « Les projets open source ont beaucoup de mal à communiquer avec les designers parce qu'ils ont l'habitude de parler le langage de l'ingénierie. » (traduit de l'anglais)
>
> — **Eriol Fox**

##### Appuis visuels

:::figure
![Interface de FreeCAD 1.x en 2026 (atelier Part Design)](images/freecad-1-interface-2026.jpg)

Interface de FreeCAD 1.x en 2026, atelier Part Design : barres d'outils empilées, arborescence et panneau de propriétés à gauche, panneau de tâches à droite. Capture issue du dépôt GitHub officiel de FreeCAD.
:::

:::grille 06 07
:::

##### Bibliographie

Abbott, A. (1981), cité par Jan D sur les identités professionnelles distinctes des développeurs et des designers. Open Source Design, réseau de designers et de développeurs pour l'utilisabilité des logiciels open source.

##### Synthèse de la sous-partie 2.2

Question soulevée : l'incohérence des interfaces libres vient-elle des outils eux-mêmes ou de la manière dont les projets sont gouvernés (qui décide, avec quels designers, dans quel langage) ?

- Hypothèse 7 (H7) : l'incohérence des interfaces libres est un effet de gouvernance (le code décide, personne ne pilote l'ensemble) et de langage d'ingénieur, bien plus qu'un effet de licence.
- Hypothèse 8 (H8) : l'ergonomie dépend moins de la licence que de la présence de designers et d'un cadre de décision ; Penpot et Inkscape sont bien perçus surtout parce qu'ils copient des standards propriétaires.

##### Note sur les sources

Verbatims issus de transcriptions automatiques, légèrement nettoyés (hésitations retirées, coupes signalées par […]). Les citations de Jan C, Jan D et Eriol sont traduites de l'anglais par nos soins.
