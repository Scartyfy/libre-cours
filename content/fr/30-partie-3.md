## Partie 3 : Conditions de contribution, temps, statut, IA

Entrer dans le libre et y travailler ne suffit pas à y contribuer : encore faut-il pouvoir donner du temps, du travail et parfois ses créations à un commun dont on ne tire pas de revenu. Qu’est-ce qui rend alors la contribution possible ou impossible pour un designer ? Cette dernière partie examine les conditions qui l’encadrent : le temps disponible et le statut économique, qui déterminent qui peut se permettre de contribuer, de refuser ou de perdre du temps ; puis l’intelligence artificielle générative, qui redistribue l’accès à la contribution tout en poussant certains à ne plus rien publier.

### 3.1 La sécurité économique conditionne la contribution

#### Observation 1 : le temps de contribution n’est pas payé

Les projets libres reposent sur un travail que personne ne finance. Les groupes de travail de FreeCAD sont entièrement bénévoles, et ses chantiers dépendent des développeurs ou de demandes de financement (« grants ») déposées sur GitHub. Jan C. (Nextcloud) pose le problème du côté du design : les designers doivent être payés, et ce sont surtout les entreprises non libres qui les emploient. Lui-même fait figure d’exception, puisque son poste chez Nextcloud, à 60 %, est son seul travail rémunéré. Tout le reste de son activité dans le libre est bénévole. Pour combler cet écart, Open Source Design tient un « job board » où les projets publient leurs offres, payées ou non.

Le temps pèse aussi sur celles et ceux qui adoptent. Adélaïde situe son expérimentation dans les projets « auto-initiés » ou « plus libres », où le temps est soutenable. Anne-Sophie décrit le coût de sortie des outils dominants : travailler dans un autre logiciel que ses collègues leur fait perdre du temps. Contribuer, ou simplement travailler en libre, se fait donc là où le temps est financé ou laissé libre.

##### Verbatims

> « Alors dans tous les cas, les activités des groupes de travail sont bénévoles, 100 % bénévoles. Ensuite, ça ne veut pas dire que les gens qui interviennent sont des amateurs. »
>
> — **Ingénieur anonyme** (FreeCAD)

> « One of the main things, of course, is that people need to get paid. Like they need to have money to pay rent. And there are more non open source companies who can do that. » (« L’une des principales choses, bien sûr, c’est que les gens doivent être payés. Ils ont besoin d’argent pour payer leur loyer. Et il y a plus d’entreprises non libres qui peuvent le faire. »)
>
> — **Jan C.** (Nextcloud)

> « [...] faire les choses dans un temps qui est soutenable, qui est viable économiquement aussi, et c’est souvent dans les projets auto-initiés ou dans des projets plus libres, moins contraints dans leur forme, que je vais trouver la place de pouvoir expérimenter. »
>
> — **Adélaïde** (temps soutenable)

> « D’être sur un autre [logiciel], c’est vachement coûteux, parce que c’est pas que les gens t’en veulent, mais du coup tu leur prends plus de temps. »
>
> — **Anne-Sophie** (coût de la non-conformité)

##### Appuis visuels

:::grille 10
:::

À consulter : les demandes de financement (« grants ») de FreeCAD sur GitHub, le job board d’Open Source Design (<https://opensourcedesign.net/jobs/>) et la page de sponsors GitHub de Jan C. Borchardt.

##### Bibliographie

Open Source Initiative (OSI) sur les modèles de financement ; Open Source Design.

#### Observation 2 : le statut détermine la marge

Notre corpus compte des salariés (Anne-Sophie, Jan C., Jan D.), des indépendants (Adélaïde, Louis, Eriol), un fonctionnaire (Julien) et une personne passée du salariat au chômage (Julia), dont le rapport au libre dépend de ce statut. Cette répartition se lit dans les positions. Julien, fonctionnaire territorial à revenu fixe et à clientèle nombreuse, peut refuser du travail et perdre du temps, et il nomme lui-même cette condition. Le statut décide parfois de l'entrée même dans le libre : Julia, salariée d'une coopérative, y est arrivée parce que son employeur l'imposait, avant de se retrouver sans emploi.

Le statut ne fait pourtant pas tout. Louis, indépendant, utilise presque exclusivement des outils libres par conviction, et ses clients se focalisent surtout sur le service, la rapidité et le référencement plutôt que sur l’outil de conception. La marge d’un indépendant dépend donc aussi de ce que sa clientèle exige.

##### Verbatims

> « J’agis depuis une posture de privilégié : j’ai 47 ans, un boulot fixe en tant que fonctionnaire territorial, donc un salaire fixe, et une clientèle nombreuse. [...] C’est véritablement une posture de privilégié qui me fait être en mesure de formuler cette position de manière aussi raide. »
>
> — **Julien** (statut protégé)

> « Quand je suis arrivée chez [la coopérative] ils m'ont dit "Bah tu travailleras que sur des logiciels libres", et moi je connaissais rien du tout à ce milieu-là. »
>
> — **Julia** (entrée décidée par l'employeur)

##### Appuis visuels

:::grille 12
:::

##### Bibliographie

Pas de source externe pour cette observation, qui repose sur nos entretiens.

##### Synthèse de la sous-partie 3.1

Question soulevée : quelles sont les conditions socio-économiques favorables ou défavorables à la contribution ? Le corpus répond que les conditions favorables sont un temps de contribution financé (emploi dans une organisation du libre, grant), un statut stable qui permet de refuser ou de perdre du temps, et une clientèle qui ne dicte pas l’outil. Les conditions défavorables sont un travail bénévole, un coût d’adoption supporté par l’individu ou son équipe, et un marché de l’emploi plus ouvert aux entreprises non libres.

- Hypothèse 9 (H9) : la contribution dépend davantage du statut économique que de la conviction. Louis, convaincu et indépendant, montre que la conviction peut compenser en partie.

- Hypothèse 10 (H10) : les salariés d’organisations du libre contribuent davantage et plus visiblement, car leur temps de contribution est financé.

### 3.2 L’IA, nouveau clivage du commun

L’arrivée de l’IA générative divise l’écosystème libre d’une manière que ses acteurs décrivent eux-mêmes comme sans précédent. Jan C. Borchardt, design lead chez Nextcloud et cofondateur d’Open Source Design, le formule ainsi : « I haven’t seen a thing before, in the years that I’ve been working on open source, that has split the community so much. » Cinq des neuf personnes interrogées n’ont pas d’usage courant de l’IA générative, et les politiques de projets se partagent de la même façon : sur 120 politiques publiées recensées en août 2026, 72 autorisent l’assistance par IA sous conditions, 37 l’interdisent et 11 n’ont pas tranché. Nous documentons ici deux cas contraires.

Deux précautions s'imposent. D'abord, l'IA ne fait peut-être pas que révéler un clivage existant : elle pourrait le créer, en forçant chaque contributeur et chaque projet à prendre position sur un outil que personne ne leur demandait d'adopter il y a deux ans. Ensuite, le marché évolue plus vite que l'enquête : la suite ArtCraft est passée de zéro à sept applications en moins d'un an, et le noyau Linux a inscrit en janvier 2026 l'obligation de déclarer l'usage de l'IA (étiquette « Assisted-by »), avant de l'abandonner dès octobre, ses mainteneurs jugeant les outils d'IA désormais utiles pour trouver de vrais bugs ([The Register, 14 octobre 2026](https://www.theregister.com/ai-and-ml/2026/10/14/linux-kernel-devs-drop_obligatory_confession_of_ai_tool_usage/5303140) ; [The Next Web](https://thenextweb.com/news/torvalds-ai-assisted-by-tag-utterly-stupid-open-source-summit)). Ce que nous décrivons est un état du terrain à l'automne 2026, probablement dépassé dans quelques mois.

#### Observation 1 : pour l’IA, un levier de code, de composants et de clonage

L’IA permet d’abord de franchir la barrière du code identifiée en partie 1. L’ingénieur-contributeur de FreeCAD, qui n’est ni développeur ni designer de formation, affirme que certaines évolutions n’auraient pas été possibles sans elle. Jan C. Borchardt décrit la même ouverture du côté du design : avec les composants et les règles d’interface fournis en entrée, un modèle fait un meilleur travail visuel qu’un développeur seul. Plusieurs projets suivent : le noyau Linux autorise le code assisté par IA tant que le contributeur le comprend et en répond, et Debian, par sa résolution 2026-002, n’approuve ni n’interdit mais fixe un cadre de responsabilité individuelle.

L’IA permet aussi de reconstruire en libre des logiciels propriétaires. ArtCraft, développé par Brandon Thomas, est une suite présentée comme alternative libre à Adobe (PhotoCraft pour Photoshop, VectorCraft pour Illustrator, DesignCraft pour InDesign), écrite en Rust avec l’aide de Claude et publiée sous des licences permissives (MIT ou Apache 2.0 selon Clubic). Sept applications ont été produites en moins d’un an, mais le projet reste en alpha et soulève des questions de brevets et de ressemblance d’interface avec Adobe. Étienne Mineur, designer, met de son côté à disposition plus de vingt outils de création gratuits dans le navigateur (trames, pliage, typographie, dessin), sous la mention CC BY 4.0 ; nous n’avons pas de source sur le rôle éventuel de l’IA dans leur fabrication. Ces deux cas montrent qu’un individu seul peut aujourd’hui produire des outils qu’une communauté mettait des années à construire, et ArtCraft montre que l’IA accélère ce mouvement.

L’IA devient enfin un argument pour le libre. Eriol Fox travaille pour des clients sensibles qui exigent des outils libres à cause des modèles, mais les modèles libres locaux restent hors de portée matérielle de la plupart des designers.

##### Verbatims

> « Il y a même des choses qui sont arrivées dans FreeCAD qui n’auraient pas été possibles sans l’intelligence artificielle, parce que [...] des gens qui ont pu avoir des idées ont pu les mettre en œuvre au lieu d’utiliser un outil qui soit pas fait pour ça. »
>
> — **Ingénieur anonyme** (FreeCAD)

> « When you put your design components into [Claude] and your UI guidelines, [...] visually, definitely does a very good job. Definitely a better job than a developer could do without asking a designer. » (« Quand vous donnez vos composants de design et vos règles d’interface à [Claude], [...] visuellement, il fait vraiment du très bon travail, meilleur que celui d’un développeur qui ne demanderait pas l’avis d’un designer. »)
>
> — **Jan C.** (Nextcloud)

> « Any client that is concerned about data being trained by AI, or intellectual property being taken, they will prefer me to use Penpot or GIMP or Inkscape. » (« Tout client inquiet que ses données servent à entraîner des IA, ou que sa propriété intellectuelle soit prise, préférera que j’utilise Penpot, GIMP ou Inkscape. »)
>
> — **Eriol** (design et maintien de communauté)

##### Appuis visuels

:::carte
La même cartographie, colorée selon la position face à l’IA : le refus ne recoupe ni le capital-code ni la politisation.
:::

À consulter : ArtCraft (PhotoCraft face à Photoshop), les outils d’Étienne Mineur (<https://etienne.design/tools>), les politiques IA du noyau Linux (<https://docs.kernel.org/process/coding-assistants.html>) et de Debian (<https://www.debian.org/vote/2026/vote_002>).

##### Bibliographie

Clubic et MacG sur ArtCraft ; etienne.design/tools ; Debian Project, General Resolution 2026-002 ; documentation du noyau Linux, Coding assistants.

#### Observation 2 : contre l’IA, une fermeture du commun

Le refus s’exprime d’abord dans la pratique. Julia avance l’absence d’intérêt créatif avant d’élargir au coût écologique et humain ; Julien y voit un projet politique et économique du capitalisme tardif. Pour ces militants, le caractère libre d’un modèle ne change rien. Ce refus a un coût que Julien chiffre, et que sa posture de privilégié (3.1) lui permet de supporter.

Le refus se traduit ensuite par une non-publication. Anne-Sophie rapporte un projet qu’elle voulait partager en open source, mais qu’une collègue a refusé de publier de peur que l’IA le prenne. Le mécanisme est structurel : la publication en commun exige l’unanimité là où le refus suffit d’une voix. Il suffit qu’un contributeur sur deux s’inquiète pour que le commun se contracte.

La fermeture gagne enfin les projets eux-mêmes. GIMP, que plusieurs de nos interviewés utilisent, interdit tout contenu généré par IA, au même titre que 36 autres projets (Zig, QEMU, Gentoo, etc.). L’ingénieur de FreeCAD juge cette interdiction vouée à l’échec. Le projet curl a quant à lui supprimé son bug bounty en janvier 2026 : l’IA rend la production de signalements plausibles quasi gratuite, ce qui détruit l’économie du signalement rémunéré. Jan C. Borchardt craint enfin que chacun se mette à travailler seul avec un assistant, et que les communautés s’éclatent en « îles ».

##### Verbatims

> « Écologiquement, c’est une catastrophe. Humainement, c’est une catastrophe. Il y a une question coloniale derrière, des questions d’exploitation. »
>
> — **Julia** (boycott radical)

> « Si déjà je suis contre le propriétaire, je peux pas être pro IA, même si c’est une IA libre. »
>
> — **Julia** (refus de principe)

> « J’ai un projet sur lequel j’en suis à plus de 10 000 lignes de Python ; je le fais, mais vraiment, je perds un temps monstrueux. »
>
> — **Julien** (boycott politique, coût du refus)

> « Moi j’avais envie de le partager en open source et elle a pas envie, à cause de l’IA. Parce qu’elle veut pas que l’IA le prenne. [...] Entre nous deux, c’est ne pas partager qui gagne. »
>
> — **Anne-Sophie** (non-publication par asymétrie du consentement)

> « Selon moi et d’autres personnes, c’est totalement voué à l’échec puisque de toute façon on ne peut pas forcément savoir. Donc ce n’est pas viable à long terme. »
>
> — **Ingénieur anonyme** (FreeCAD, sur l’interdiction de l’IA)

> « My worry is sort of that it will split stuff into islands [...] that everyone on their own will work with an assistant. » (« Mon inquiétude, c’est que ça éclate les choses en îles, [...] chacun travaillant seul avec un assistant. »)
>
> — **Jan C.** (Nextcloud)

##### Appuis visuels

:::grille 11
:::

À consulter : le modèle de merge request de GIMP, qui exclut tout contenu généré par IA, et l’annonce de Daniel Stenberg sur la fin du bug bounty de curl (<https://daniel.haxx.se/blog/>).

##### Bibliographie

Daniel Stenberg, The end of the curl bug-bounty, 26 janvier 2026 ; catalogue des politiques IA de projets open source (melissawm/open-source-ai-contribution-policies).

##### Synthèse de la sous-partie 3.2

Question soulevée : l’IA ouvre-t-elle ou referme-t-elle la contribution au libre ? Le corpus répond qu’elle fait les deux, mais pas pour les mêmes personnes. Elle ouvre la contribution technique à ceux qui n’ont pas le code, et elle referme la publication pour ceux qui craignent la captation.

- Hypothèse 11 (H11) : le clivage sur l’IA ne sépare pas les profils créatifs des profils techniques, mais ceux qui y voient un moyen de franchir la barrière du code et ceux qui y voient une menace sur la valeur du geste contributif.

- Hypothèse 12 (H12) : l’auto-hébergement d’alternatives libres est impraticable pour la plupart des designers, ce qui renforce la dépendance aux outils fermés.

- Hypothèse 13 (H13) : la capacité à refuser l’IA se distribue comme la capacité à contribuer bénévolement, c’est-à-dire selon le statut économique.

- Hypothèse 14 (H14) : la fermeture du commun ne résulte pas de la captation mais d’une asymétrie du consentement, le partage exigeant l’unanimité là où le refus suffit d’une voix.

- Hypothèse 15 (H15) : l’IA accélère la production du libre plus vite que les communautés ne se dotent de règles, et crée ainsi le clivage autant qu’elle le révèle. Le noyau Linux, qui a autorisé puis allégé en quelques mois l’encadrement du code assisté par IA, en est l’exemple le plus net.

##### Sources des hypothèses

- Documentation du noyau Linux, *Coding assistants* : <https://docs.kernel.org/process/coding-assistants.html>
- The Register, *Linux kernel devs drop obligatory confession of AI tool usage*, 14 octobre 2026 : <https://www.theregister.com/ai-and-ml/2026/10/14/linux-kernel-devs-drop_obligatory_confession_of_ai_tool_usage/5303140>
- The Next Web, *Torvalds calls AI disclosure rules « utterly stupid » as Linux drops its tag*, octobre 2026 : <https://thenextweb.com/news/torvalds-ai-assisted-by-tag-utterly-stupid-open-source-summit>
- Debian, résolution générale 2026-002 : <https://www.debian.org/vote/2026/vote_002>
- Catalogue des politiques IA des projets open source : <https://github.com/melissawm/open-source-ai-contribution-policies>
- Daniel Stenberg, *The end of the curl bug-bounty*, 26 janvier 2026 : <https://daniel.haxx.se/blog/>

##### Note sur les sources

Verbatims issus de transcriptions automatiques, légèrement nettoyés. Dans la citation de Julien, la transcription donne « je perds en temps monstrueux » ; nous avons corrigé cette erreur de transcription. Dans la citation d’Eriol sur les clients sensibles, la transcription est hachée (« p or gimp or in skatape ») : les noms Penpot, GIMP et Inkscape ont été reconstitués. Nous documentons la non-publication (un projet jamais publié), pas la dépublication d’un code déjà publié. Les citations en anglais sont traduites par nos soins.
