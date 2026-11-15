## Partie 3 : Conditions de contribution, temps, statut, IA

*Qu'est-ce qui rend la contribution possible ou impossible ? Cette partie traite du temps, du statut économique et de la place de l'IA.*

### 3.1 La sécurité économique conditionne la contribution

:::a-venir
**3.1 La sécurité économique conditionne la contribution** — texte en attente. Remplacer ce bloc dans ce fichier.
:::

### 3.2 L'IA, nouveau clivage du commun

L'arrivée de l'IA générative divise l'écosystème libre d'une manière que ses acteurs décrivent eux-mêmes comme sans précédent. Jan C. Borchardt, design lead chez Nextcloud et cofondateur du collectif Open Source Design, le formule ainsi : “I haven't seen a thing before, in the years that I've been working on open source, that has split the community so much.” Notre corpus permet de documenter ce clivage, et surtout de montrer qu'il ne passe pas là où on l'attendait.

#### Observation 1 - Une adoption minoritaire, divisée, qui ne recoupe pas les profils

Cinq des neuf personnes interrogées n'ont pas d'usage courant de l'IA générative, et les motifs du refus sont cumulatifs. Julia avance l'absence d'intérêt créatif et l'émergence d'une esthétique reconnaissable, avant d'élargir : "Écologiquement, c'est une catastrophe. Humainement, c'est une catastrophe. Il y a une question coloniale derrière, des questions d'exploitation." Julien articule son refus à une analyse politique : l'IA est selon lui "très clairement un projet politique et économique mené par le capitalisme tardif qui voit ses profits baisser et qui a besoin d'un nouveau carburant". Eriol Fox invoque la sécurité, l'énergie et l'eau. Anne-Sophie déclare un usage très faible, consigné dans un journal où elle note ses motifs, afin de pouvoir justifier une position qu'elle sait minoritaire.

Le camp favorable n'est pas celui des profils les moins techniques. L'argument le plus net vient de l'ingénieur-contributeur de FreeCAD, qui n'est ni développeur ni designer de formation : "Il y a même des choses qui sont arrivées dans FreeCAD qui n'auraient pas été possibles sans l'intelligence artificielle, parce que des gens qui ont pu avoir des idées ont pu les mettre en œuvre au lieu d'utiliser un outil qui soit pas fait pour ça." L'IA est présentée ici comme le moyen de franchir la barrière du code identifiée en partie 1, et elle est refusée par celle-là même qui en souffre, Julia, dont le capital-code limite l'accès à la contribution.

Dans notre corpus, le plus favorable est un ingénieur mécanicien non développeur, le plus hostile un designer-développeur très technique, et le plus ambivalent le designer le plus institutionnellement établi. Le clivage ne sépare donc pas les créatifs des techniciens.

Second déplacement : refuser a un coût, et ce coût n'est pas également supportable. Julien chiffre le sien, "j'ai un projet sur lequel j'en suis à plus de 10 000 lignes de Python ; je le fais, mais vraiment, je perds un temps monstrueux, je sais très bien combien je gagnerais", et nomme lui-même ce qui le rend possible : "J'agis depuis une posture de privilégié : j'ai 47 ans, un boulot fixe en tant que fonctionnaire territorial, donc un salaire fixe, et une clientèle nombreuse. C'est véritablement une posture de privilégié qui me fait être en mesure de formuler cette position de manière aussi raide." La capacité à refuser l'IA se distribue comme la capacité à contribuer bénévolement, analysée en 3.1 : selon le statut.

#### Observation 2 - Une refermeture du commun par asymétrie du consentement

Le mécanisme par lequel l'IA réduit le commun n'est pas la captation mais le renoncement préventif. Anne-Sophie en rapporte un cas précis : "J'ai bossé sur un projet avec une collègue. Moi j'avais envie de le partager en open source et elle a pas envie, à cause de l'IA. Parce qu'elle veut pas que l'IA le prenne." Et elle en tire la règle : "Entre nous deux, c'est ne pas partager qui gagne."

Sa propre position, inverse, rend le cas plus parlant encore. Elle accepte que les modèles se nourrissent de ce qu'elle publie, par refus d'un dispositif qui bloquerait aussi les humains : "À aucun moment je veux mettre en place une barrière qui empêcherait l'IA d'accéder à mon contenu, mais aussi des humains. Je considère que c'est plus important de partager vraiment aux humains." Son avis n'a pourtant pas prévalu, parce que la publication en commun requiert l'unanimité là où le refus suffit d'une voix.

Ce n'est pas une opinion mais une propriété structurelle du partage consenti : il suffit qu'un contributeur sur deux s'inquiète pour que le commun se contracte.

#### Observation 3 - Des politiques de projet contradictoires

À l'échelle des projets, les réponses divergent radicalement. Sur 120 politiques publiées recensées en août 2026, 72 autorisent l'assistance par IA sous conditions, 37 l'interdisent et 11 n'ont pas tranché ; les interdictions reposent sur des motifs juridiques, statut du copyright des productions incertain, données d'entraînement possiblement sous licence incompatible, donc impossibilité pour un contributeur de certifier honnêtement le Developer Certificate of Origin.

Les trois positions traversent notre corpus. GIMP, que plusieurs de nos interviewés utilisent quotidiennement, interdit : son modèle de merge request stipule qu'aucun contenu généré par IA n'est accepté. Le projet appartient à un groupe de trente-sept, aux côtés de Zig, QEMU, Gentoo, Servo, Alacritty, SDL, elementary OS et Asahi Linux.

Le noyau Linux a fait le chemin inverse, et il l'a fait vite. Une politique d'avril 2026 autorisait déjà le code assisté par IA tout en interdisant aux agents de signer le Developer Certificate of Origin, seuls les humains pouvant certifier. Elle imposait en outre d'indiquer dans le message de commit l'usage de tout outil de codage avancé, via un tag "Assisted-by". Le Maintainers Summit d'octobre 2026 est revenu dessus : les mainteneurs y ont trouvé un consensus pour déprécier ce tag, annoncé sur la liste de diffusion du noyau par Sasha Levin, développeur noyau et ingénieur chez Nvidia, mettant fin à une obligation de déclaration qui aura duré moins d'un an. Torvalds a qualifié d'"utterly stupid" les arguments en faveur d'une interdiction, sa position tenant en une exigence : le contributeur doit comprendre le code qu'il soumet, quel que soit l'outil.

Debian, enfin, a choisi la neutralité. La résolution générale 2026-002 a retenu l'option "Responsible Use of Generative AI", qui autorise les contributions assistées dans un cadre de responsabilité individuelle plutôt qu'une interdiction ou des règles de déclaration strictes. Le texte adopté précise que le projet n'approuve ni n'interdit explicitement l'IA générative, et la déclaration d'usage y est recommandée sans être obligatoire. Il rappelle en revanche que téléverser aveuglément du matériel généré sans relecture est incompatible avec les pratiques établies du projet.

C'est ce dernier point que mentionne Julien, avec une imprécision qu'il faut corriger : Debian n'a pas validé l'IA, Debian a refusé de l'interdire. Sa conclusion n'en est pas affaiblie, "il est extrêmement dur d'échapper complètement à ça". L'ingénieur FreeCAD juge de son côté les interdictions "totalement vouées à l'échec puisque de toute façon on ne peut pas forcément savoir" : c'est une opinion, mais elle désigne un problème réel, aucune de ces politiques ne disposant d'un moyen de vérification.

#### Observation 4 - Une économie de la contribution déstabilisée

Le cas de curl, que Julien cite comme exemple de contrainte, documente un mécanisme plus précis que celui qu'il avance. Il suppose que le mainteneur serait forcé d'utiliser l'IA pour traiter les signalements générés par IA ; la réponse réelle a été inverse. Daniel Stenberg a annoncé le 26 janvier 2026 la fin du bug bounty, effective au 31 janvier : plus aucune récompense monétaire quelle que soit la sévérité, abandon de HackerOne comme canal recommandé, bascule vers le signalement privé sur GitHub. Le taux de vulnérabilités confirmées était tombé de plus de 15 % à moins de 5 % en 2025. Le projet reçoit désormais un signalement généré par IA toutes les dix-huit heures environ, contre un par semaine avant l'IA ; les rapports hallucinés du début 2025 ont cédé la place à des rapports techniquement exacts mais toujours plus nombreux, et le programme rouvert un mois après sa fermeture n'a pas vu le volume redescendre.

Le mécanisme n'est donc pas une contamination technique mais une destruction économique : l'IA rend la production de bruit plausible quasi gratuite, ce qui détruit le modèle du signalement rémunéré, et la seule parade trouvée a été de supprimer l'incitation financière. Pour un projet maintenu par deux personnes sans programme ni plateforme de modération, cette parade n'existe pas.

Julia décrit le même déplacement du côté du code : "Plus il y a de contributions générées par IA, plus le code devient incompréhensible. C'est difficile de tracer d'où viennent les contributions, difficile à déboguer aussi, parce que ça n'a pas été fait par un humain."

#### Observation 5 - Un contre-courant : l'IA comme argument en faveur du libre

L'IA produit aussi de l'adoption du libre. Eriol Fox travaille pour des clients sensibles, journalistes, activistes, lanceurs d'alerte, qui exigent désormais des outils libres précisément à cause des modèles : "Any client that is concerned about data being trained by AI, or intellectual property being taken, they will prefer me to use Penpot or GIMP or Inkscape." Le risque est explicité par un scénario concret : concevoir une fonctionnalité du navigateur Tor dans un outil propriétaire entraîné sur ses contenus reviendrait à exposer ce que Tor prépare. Pour le projet Danger Zone de la Freedom of the Press Foundation, c'est le client qui a demandé Penpot, parce qu'il peut être hébergé localement.

Reste que l'alternative libre n'est pas accessible. Eriol a renoncé aux modèles locaux faute d'infrastructure : "I would need 512 gigabytes of RAM to run the local models." Louis a fait le même calcul et écarté l'option faute de carte graphique, l'exécution sur processeur étant inutilisable. Et pour les militants, le caractère libre d'un modèle ne suffit pas : "Si déjà je suis contre le propriétaire, je peux pas être pro IA, même si c'est une IA libre", dit Julia. Julien range modèles locaux et modèles commerciaux dans "un même projet politique".

#### Observation 6 - Un déplacement de la reconnaissance du travail de design

Jan C. Borchardt décrit la légitimité d'un designer dans le libre comme un capital relationnel, gagné auprès des développeurs : "It's important that you earn the respect of the developers, that they trust you." Il constate par ailleurs qu'avec les composants et les règles d'interface fournis en entrée, l'IA fait "definitely a better job than a developer could do without asking a designer". Si le développeur obtient une interface acceptable sans solliciter de designer, c'est le canal même par lequel le design gagnait sa place qui disparaît. Sa crainte d'une fragmentation, "my worry is sort of that it will split stuff into islands, that everyone on their own will work with an assistant", décrit le même phénomène du côté de la collaboration.

Cette observation croise directement la partie 3.1 : Borchardt indique publiquement que son poste chez Nextcloud, à 60 %, est son seul travail rémunéré, tout le reste de son activité dans le libre relevant du bénévolat.

##### Question soulevée

L'IA ouvre-t-elle ou referme-t-elle la contribution au libre ? Le corpus répond qu'elle fait les deux, mais pas pour les mêmes personnes : elle ouvre la contribution technique à ceux qui n'ont pas le code, et elle referme la publication pour ceux qui craignent la captation.

##### Hypothèses

- H11 (reformulée) : le clivage sur l'IA ne sépare pas les profils créatifs des profils techniques, mais ceux qui y voient un moyen de franchir la barrière du code et ceux qui y voient une menace sur ce qui fait la valeur du geste contributif.

- H12a : l'auto-hébergement d'alternatives libres est hors de portée matérielle de la plupart des designers, ce qui renforce la dépendance aux outils fermés.

- H12b : pour une partie des militants, le caractère libre d'un modèle ne suffit pas à le rendre acceptable, parce que le refus porte sur un projet politique et non sur une licence.

- H13 : la capacité à refuser l'IA se distribue comme la capacité à contribuer bénévolement, c'est-à-dire selon le statut économique.

- H14 : l'IA déplace la reconnaissance du travail de design en supprimant le moment où ce travail devenait visible pour les développeurs.

- H15 : la refermeture du commun ne résulte pas de la captation mais d'une asymétrie du consentement, le partage exigeant l'unanimité là où le refus suffit d'une voix.

- H16 : l'effet principal de l'IA sur les communs n'est pas la qualité des contributions mais le coût de leur tri, qui retombe sur des mainteneurs non rémunérés.

##### Sources

- Daniel Stenberg, The end of the curl bug-bounty, 26 janvier 2026 — daniel.haxx.se
- Debian Project, General Resolution: LLM usage in Debian, vote 2026-002 — debian.org/vote/2026/vote_002
- The Register, Linux kernel devs drop obligatory confession of AI tool usage, 14 octobre 2026
- Documentation du noyau Linux, Coding assistants - docs.kernel.org/process/coding-assistants.html
- Catalogue des politiques IA de projets open source - melissawm/open-source-ai-contribution-policies
- Page de sponsors GitHub de Jan C. Borchardt
