## Partie 2 : La chaîne de production, espace fragile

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

Captures d'écran de Scribus et d'un export HTML/CSS pour impression.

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

Exemples de flux de travail montrant les points d'exportation vers des formats propriétaires (.ai, .fig).

##### Synthèse de la sous-partie 2.1

Question soulevée : la frontière libre/propriétaire se loge-t-elle dans les choix d'outils initiaux ou dans les contraintes imposées par les formats d'échange lors du passage au client ?

- Hypothèse 5 (H5) : la rupture se situe au moment de l'export et de la livraison au client, le format d'échange dictant sa loi par-delà le choix d'un outil de création ouvert.

- Hypothèse 6 (H6) : les conditions d'adoption (installation, prise en main et ergonomie) pèsent autant que les fonctionnalités elles-mêmes dans la décision de basculer (ex. installation d'Inkscape par simple glisser-déposer versus la complexité technique de Scribus couplée à Ghostscript).

### 2.2 L'ergonomie et la cohérence des interfaces

*Le cas de FreeCAD, et ce qu'il dit des outils libres de design.*

#### Du reproche esthétique à la question de la conception

Quand la chaîne de production casse (2.1), c’est souvent sur l’objet que l’on touche à chaque geste : l’interface. C’est aussi ce que nos enquêtés critiquent le plus spontanément. Pourtant, en les écoutant de près, le reproche se déplace. On part d’un « les interfaces libres sont laides », et l’on arrive à un « personne n’est chargé de les penser ». Cette partie suit ce déplacement. Elle demande d’où vient l’incohérence des interfaces libres : des outils eux-mêmes, de la licence, ou de la manière dont les projets se gouvernent ? Le cas de FreeCAD, que nous avons pu documenter de l’intérieur, sert de fil conducteur.

#### Un constat d’abord frontal, puis nuancé

Le premier mouvement est celui du choc. Julia arrive dans une coopérative après une formation entièrement Adobe, et ce qui la frappe en premier est l’écart d’interface : « les logiciels libres ils sont pas très beaux quoi. Alors les interfaces elles sont assez vite difficiles à comprendre je pense et elles ont l’air très datées ». Elle précise à propos de Scribus que, « pour choisir des couleurs, t’as pas vraiment de nuancier ou de roue chromatique, il faut que tu crées toi-même ton nuancier ». Julien décrit le même inconfort avec GIMP : « jusqu’à il y a 6 mois on pouvait pas déplacer 2 calques en même temps […] Ça fait 20 ans que Photoshop sait faire ça ». Trois enquêtés sur neuf au moins formulent ce type de critique : Julia, Julien et Anne-Sophie, sur laquelle nous reviendrons. Mais le tableau se nuance vite. Les mêmes enquêtés sont élogieux sur d’autres outils : Julien juge qu’« Inkscape est un outil plus puissant qu’Illustrator de [son] point de vue », et Louis, qui travaille quasi exclusivement avec Penpot, ne ressent aucun manque : « quand on connaissait Figma, on trouvait ses marques dans Penpot ». Le problème tient donc moins au libre en général qu’à certains outils. Louis donne d’ailleurs une explication de cette réussite, qui est aussi sa limite : « il y a pas mal de logiciels libres qui veulent proposer une alternative justement à un logiciel populaire propriétaire et qui du coup essaie de copier une interface utilisateur assez proche pour éviter de perdre justement du monde ». Il précise toutefois que son « cœur de métier c’est pas le design non plus », ce qui invite à relativiser son jugement. Un projet qui copie un standard propriétaire échappe à la critique, mais au prix de sa différence.

Le point de comparaison compte aussi. L’ingénieur de FreeCAD estime que « FreeCAD c’est quand même mieux en termes d’interface que CATIA », standard industriel dont la version V5 date de 1998 ; ce qui lui manque tient aux « fonctionnalités métiers », non à l’interface. Enfin, plusieurs enquêtés déplacent la question. Anne-Sophie quitte le libre en devenant designeuse parce que « c’était pas à la hauteur », puis y revient, en évoquant le coût de l’enfermement dans les outils propriétaires et le fait que « les logiciels libres ont évolué ». Adélaïde est plus catégorique : « Ça prend pas plus de temps d’apprendre un logiciel libre plutôt qu’un autre, c’est le changement qui est long ». Eriol dit la même chose à sa façon : son choix « ne tenait pas à la difficulté d’usage, mais plutôt à la vitesse » acquise avec les années sur les outils Adobe. Jan C, lui, estime qu’il est aujourd’hui « presque invisible » qu’un produit soit open source ou non,

tout en reconnaissant que ce n’est « toujours pas parfait » : il regrette notamment l’absence d’une recherche dans les menus, comme l’aide de macOS qui surligne l’entrée cherchée (« je ne pense pas que ça existe dans un outil open source »). L’interface est donc un frein réel, mais pas toujours le premier : le coût du changement pèse autant que la difficulté de l’outil.

#### FreeCAD : une interface qui n’a jamais été conçue

C’est ici que le cas FreeCAD prend sa valeur, car il montre comment une interface se fabrique. Notre interlocuteur est ingénieur mécanique dans l’aéronautique et contributeur bénévole depuis trois à quatre ans, après une première découverte du logiciel comme étudiant. Il est arrivé sur le projet en lisant les rapports de bugs sur GitHub, et il siège au groupe de travail sur l’interface sans être ni développeur ni designer de formation : il se dit lui-même « pas du tout un professionnel du design d’interface ». Son diagnostic est sans appel : « Le plus gros problème de l’interface de FreeCAD aujourd’hui, même si ça s’améliore, c’est la cohérence. Parce que FreeCAD, ça a été créé il y a 25 ans maintenant, mais ça n’a pas été conçu ».

Le mécanisme qu’il décrit est celui d’une dette de cohérence. « Quelqu’un arrive, propose une fonctionnalité, si du point de vue code ça passe […] elle va être intégrée. Mais sans aucun regard de la cohérence d’ensemble ». L’exemple qu’il donne est parlant : « pour créer un même objet finalement, il y a deux fonctions différentes qui font même pas la même chose » (il parle des outils de création d’esquisse). Ce n’est donc pas un problème de goût, que l’on réglerait en repeignant l’interface, mais une conséquence de la façon dont les décisions se prennent : c’est le code qui décide, et personne ne chapeaute l’ensemble.

Le groupe de travail tente de remettre de l’ordre, mais sa position est fragile. Son rôle « reste consultatif », même si « on est souvent suivis », et les groupes sont « 100 % bénévoles ». Un remède est à l’étude : un système de design « avec des tokens », proposé par un contributeur dans le cadre d’une demande de financement, qui rationaliserait le thème et l’organisation de l’interface, avec pour objectif « de remettre tout ça d’équerre ». Il a été discuté avec le groupe, mais il n’est pas, à ce jour, intégré à FreeCAD. Le guide de design du projet, lui, ne mentionne pas les tokens et classe encore le thème parmi les chantiers « en cours de développement ».

#### Un mécanisme qui n’est pas propre à FreeCAD

Les autres entretiens décrivent le même mécanisme ailleurs : l’interface suit ce qui intéresse ceux qui codent. Julien le formule avec cynisme à propos de GIMP : « Personne les paye pour faire ce qu’ils ont envie de faire, autant qu’ils fassent ce qui les amuse ». Julia observe qu’il y a « pas beaucoup de designers qui travaillent sur les contributions » et « beaucoup d’interfaces qui sont produites par des développeurs », avant de préciser elle-même : « C’est une pure supposition ». Plus loin, elle en tire la conclusion : « c’est un monde de dev fait par des devs pour des devs et donc bah c’est hyper difficile d’y rentrer ». Jan D va dans le même sens : peu de logiciels open source sont développés « avec et pour des gens qui travaillent comme designers ou artistes », d’où des logiciels « plus proches d’une boîte à outils que d’un outil qui soutient votre flux de travail ». À cette absence s’ajoute un problème de langage. Eriol observe que « les projets open source ont beaucoup de mal à communiquer avec les designers parce qu’ils ont l’habitude de parler le langage de l’ingénierie », et prévient les designers qu’ils vivront « une expérience très difficile » où ils ne seront « pas vraiment respectés ni écoutés ». Anne-Sophie en donne une illustration concrète sur Penpot : l’export des images est « hyper galère », et le développeur ne peut pas récupérer facilement la taille de la police ou la couleur du texte, alors qu’elle avait préparé un design system complet. Face aux développeurs, la réaction est parfois brutale : « ils sont en mode

qu’est-ce que tu me fais chier avec ton padding ».

#### Contourner ou conquérir : deux stratégies de designers

Face à cette situation, deux stratégies émergent. La première est celle du contournement. Sans ses compétences en code, dit Anne-Sophie, « il y a plein de trucs, ça verrait jamais le jour parce que les devs voient pas l’importance de ce que je vais leur remonter en design » : elle modifie donc le CSS elle-même. Le code redevient ici un levier d’influence sur l’interface, ce qui renvoie à la première partie. La seconde est celle de la conquête. Jan C mise sur le fait que le designer doit « gagner le respect des développeurs », et que ce n’est « pas tant une question d’outils de design que de maintenir la communication ». Jan D nuance enfin la portée du constat : l’absence de collaboration entre designers et développeurs existe aussi hors du libre, et il l’attribue à des identités professionnelles distinctes, en citant Andrew Abbott (1981).

#### Ce que le terrain permet d’avancer

Ces matériaux appuient trois hypothèses. D’abord, l’incohérence des interfaces libres est un effet de gouvernance (le code décide, personne ne pilote l’ensemble) et de langage d’ingénieur, bien plus qu’un effet de licence ; FreeCAD et GIMP l’illustrent. Ensuite, l’ergonomie dépend moins de la licence que de la présence de designers et d’un cadre de décision : Penpot et Inkscape nuancent le constat, mais ils sont bien perçus surtout parce qu’ils copient des standards propriétaires, ce qui les protège de la critique et limite leur originalité. Julia suppose d’ailleurs, tout en parlant de « pure supposition », qu’une partie minoritaire « se veut être subversif et […] ne veut pas ressembler au propriétaire », et qu’il y a des libristes qui « détestent » faire des équivalents d’outils propriétaires. Enfin, le designer qui sait coder contourne le problème, ce qui fait du capital-code un levier d’influence sur l’interface et non seulement une porte d’entrée.

Reste une question que FreeCAD laisse ouverte : tout ce travail repose sur des bénévoles et, à propos des subventions, « ça ne va pas chercher bien loin », au point qu’il n’est « même pas sûr qu’on puisse payer le minimum légal ». Qui peut se permettre de consacrer du temps à l’ergonomie ? C’est l’objet de la partie 3.

##### Note sur les sources

verbatims issus de transcriptions automatiques, légèrement nettoyés (hésitations retirées, coupes signalées par […]). Les citations de Jan C, Jan D et Eriol sont traduites de l’anglais par nos soins.

##### Références

- Abbott, A. (1981). Référence citée par Jan D à propos des identités professionnelles. Il s’agit très probablement de « Status and Strain in the Professions ».
- Aria.dog. Article sur GIMP cité par Jan D à propos de logiciels « plus proches d’une boîte à outils » : https://aria.dog/barks/gnu-imp-manipulation-program/.
- Designers Éthiques. Association à but non lucratif de recherche-action sur les pratiques de design et de technologie responsables : https://designersethiques.org.
- Open Source Design. Réseau de designers, développeurs et militants pour l’amélioration de l’utilisabilité des logiciels open source, fondé en 2015 : https://opensourcedesign.net.
- Superbloom, projet USER (Usable Software Ecosystem Research). « Literature Review : Research on Usability and Open Source Software » : https://user-project.superbloom.design/process/literature-review/. Recherche menée de septembre 2022 à mai 2023 et financée par la fondation Alfred P. Sloan. Le projet porte sur les logiciels scientifiques, mais cette revue de littérature traite l’open source en général ; elle n’indique ni auteur ni date.
