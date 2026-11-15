# Entretien — Ingénieur anonyme (FreeCAD)

*octobre 2026 · visio · mené par Joschka Mayer*

Ingénieur en mécanique travaillant dans le secteur de l'aéronautique depuis une dizaine d'années. Bien qu'il utilise professionnellement des logiciels propriétaires standards comme CATIA, il s'investit bénévolement depuis trois à quatre ans dans le logiciel libre FreeCAD. Sans être développeur ni designer de formation, il apporte son regard critique d'expert métier au sein du groupe de travail dédié à l'interface (UI/UX) afin d'améliorer la cohérence et l'ergonomie du programme.

Retranscription :

L'Interviewer :

Donc ça commence. Merci déjà beaucoup d'avoir accepté cette interview. Est-ce que vous pouvez vous présenter en quelques minutes ?

L'Interviewé :

Eh bien écoute, je suis ingénieur mécanique dans le secteur aéronautique depuis une dizaine d'années. Mon métier, c'est la CAO, en partie du moins. Parce que je ne suis pas technicien, il faut distinguer. Je ne sais pas si vous connaissez un peu l'organisation, mais en gros vous avez les ingénieurs qui décident et les techniciens qui exécutent, même s'il faut savoir faire du dessin quand même.

L'Interviewé :

Donc voilà, je maîtrise, j'utilise CATIA, qui est un logiciel commercial, mais il est fait... qui est français, ça vient de Dassault Systèmes.

L'Interviewé :

Ensuite, FreeCAD, je suis tombé dessus parce que étant à l'époque étudiant, voilà, j'ai fini par tomber dessus. C'était un logiciel gratuit, c'était toujours intéressant même si à l'époque c'était beaucoup moins bien qu'aujourd'hui.

L'Interviewé :

Et puis après voilà, je l'ai oublié pendant pas mal de temps, et puis là j'y suis revenu il y a 3 ans, 3-4 ans, et puis je suis rentré sur le projet parce que j'avais envie de l'améliorer.

L'Interviewer :

Très bien. Et du coup vous, vous améliorez du coup la partie plutôt interface de FreeCAD ou plutôt le back-end ?

L'Interviewé :

Alors moi je ne suis pas du tout développeur. Je suis arrivé comme ça sur GitHub à l'origine. Je voyais les rapports de bugs et tout ça, des gens qui échangeaient, et moi avec mon point de vue du professionnel de la CAO, j'ai voulu intervenir pour dire que voilà, normalement enfin les utilisateurs qui ont vraiment l'habitude, notamment les professionnels...

L'Interviewé :

...bah on fait plutôt comme-ci ou comme-ça. Voilà, les interfaces sont comme ça parce que c'est standard sur CATIA, SolidWorks, ce que vous voulez. Ou alors parce que la manière de travailler fait que on est habitué, si je puis dire, à travailler... c'est quand même un outil à la base, un outil de travail.

L'Interviewé :

Même c'est comme un tournevis si vous voulez, il y a une manière de l'utiliser qui est plus ou moins standard. Donc si on dévie trop, ça peut poser des problèmes. Pas forcément gros mais voilà, c'était le point de vue.

L'Interviewé :

Et donc voilà, je suis resté. Finalement je fais partie du groupe de travail sur le design, donc UI/UX. Je fais aussi partie du travail, on va dire du comité consultatif pour les fonctionnalités métiers. C'est beaucoup mieux en anglais mais voilà.

L'Interviewé :

En gros, voilà ce que je fais sur FreeCAD et dans la vie.

L'Interviewer :

D'accord. Donc moi aussi j'ai utilisé un peu FreeCAD pendant un petit moment et j'ai vu avec cette nouvelle mise à jour la 1.1 qui fait quand même pas mal de bien sur l'aspect UI et même FreeCAD a un workflow quand même un peu différent des AutoCAD, Desk, Auto, etc.

L'Interviewé :

Ouais, alors attention, attention. Point important, parce qu'il y a CAO, CAO et CAO. Il y a la CAO mécanique, donc c'est CATIA, SolidWorks, Fusion 360, des logiciels comme ça.

L'Interviewé :

Il y a la CAO architecture, donc ça c'est ce qu'on appelle le BIM (Building Information Modeling, je pense... peu importe en tout cas c'est BIM, c'est sûr). Donc là c'est Revit principalement.

L'Interviewé :

Et après il y a la DAO, donc Dessin Assisté par Ordinateur, qui est une partie de la CAO, mais là pour le coup c'est purement du dessin 2D, et donc ça c'est AutoCAD. Et d'autres, LibreCAD par exemple, même si c'est de la merde par rapport à QCad qui est à l'origine du fork. C'est de la DAO.

L'Interviewé :

Alors les architectes aiment bien AutoCAD, alors moi je ne sais pas pourquoi, mais bon en tout cas voilà, ça se fait, chacun ses préférences. Ils ont des fonctionnalités plus orientées architecture parce que bon c'est quand même le centre de leur clientèle. Donc voilà, il y a trois choses différentes.

L'Interviewé :

FreeCAD, c'est deux choses : c'est une partie mécanique, et une partie architecture avec l'atelier BIM. Historiquement il y a Arch et un peu Draft quand même parce que c'est assez lié. Donc voilà, FreeCAD fait les deux, ce qui est quand même unique finalement sur ce segment de marché.

L'Interviewer :

OK, ouais. Et du coup, c'est quoi pour vous les principales différences encore, même en termes d'UI/UX, entre FreeCAD et une solution plus commerciale ?

L'Interviewé :

Bah tout dépend de la solution commerciale dont on parle. Parce que on peut regarder les logiciels qui sont sur le marché aujourd'hui, bah ça va être une interface ruban type Microsoft Office 2007, puisque c'est Microsoft qui a le brevet, donc c'est eux qui ont inventé le truc. Et voilà, c'est le plus courant aujourd'hui.

L'Interviewé :

Après vous avez des logiciels comme CATIA par exemple, que j'utilise donc au travail. CATIA c'est... enfin en tout cas CATIA V5 qui est la version la plus vendue, même s'il y a la V6, c'est 1998. Elle existe encore aujourd'hui, elle est encore vendue, c'est toujours la même interface. Donc c'est vraiment du 90. Donc je ne sais pas quel âge vous avez, mais si vous êtes étudiant je pense que vous n'étiez même pas né à l'époque.

L'Interviewer :

Non, effectivement.

L'Interviewé :

Donc c'est vraiment vintage, c'est très vintage. Mais bon, ça s'utilise hein. Encore ce matin voilà, j'ai fait un peu de CATIA. Et là pour le coup, l'interface, elle est franchement assez proche de ce qu'il y a dans FreeCAD, mais en moins bien. C'est-à-dire que on peut voir en ligne des gens qui disent 'FreeCAD c'est nul parce que l'interface voilà, elle n'est pas top' : ils n'ont pas touché à CATIA V5 hein, c'est encore pire !

L'Interviewé :

Mais bon, ça s'utilise. En termes d'interface franchement, enfin moi je le dis, même au travail pour rigoler avec des collègues : bah voilà, FreeCAD c'est quand même mieux en termes d'interface que CATIA. En dessous souvent du reste sur pas mal de points, mais clairement ce n'est pas à jeter hein, loin de là. Ce qui manque dans FreeCAD, c'est les fonctionnalités métiers concrètement, à ce stade.

L'Interviewer :

OK. Et du coup, sur vous, quand vous voulez développer une nouvelle fonctionnalité ou proposer une nouvelle fonctionnalité UI/UX, comment est-ce que ça se passe ? Vous allez sur GitHub ou vous discutez d'abord sur Discord ?

L'Interviewé :

Bah déjà le Design Working Group ne propose pas de fonctionnalité en tant que telle. Plus exactement, on peut rapporter un bug, on va dire d'interface, genre il y a deux outils différents pour créer une esquisse. Ça c'est moi qui l'avais remarqué, j'en ai parlé il y a pas longtemps, c'est pour ça que je m'en souviens.

L'Interviewé :

C'est clairement un problème, voilà. Pour créer un même objet finalement, il y a deux fonctions différentes qui font même pas la même chose. Voilà, il y a une intersection mais pas totale, donc c'est loin d'être idéal. Donc par exemple ça, c'est un problème. Donc le problème est posé, on peut en discuter pour savoir ce qu'on veut faire.

L'Interviewé :

On peut prendre une décision de design, soit d'un côté ou faire en sorte qu'elle soit tracée, et ensuite quelqu'un peut implémenter ça. Alors après des gens du Design Working Group peuvent eux-mêmes être développeurs et donc mettre en place la modif...

L'Interviewé :

...ou alors ça peut être quelqu'un propose un projet, lance une discussion : voilà et si on faisait ça, discuter de ça, et ensuite ça peut se faire. Ou alors ça peut être encore une demande de financement, c'est les Grants qu'on peut retrouver sur GitHub. Donc par exemple il y a celui qui a le pseudo 'Kad' (ou 'Kadet') qui est polonais, qui a dit : bah moi je veux faire un système de design, comme ils appellent ça, avec des tokens.

L'Interviewé :

En gros il refait tout le thème avec une rationalisation de l'ensemble, quelque chose de plus déclaratif si je puis dire. C'est-à-dire que voilà, il y a comment on organise l'interface, comment ça se passe du point de vue code pour l'intégrer et le thème. Et donc on a pas mal discuté du comment, et bah il fait l'implémentation et continue à travailler avec ça.

L'Interviewé :

Ensuite, il y a les développeurs qui proposent des nouvelles fonctionnalités, et bah dans ce cas-là si ça a un impact sur l'interface, et bah dans ce cas-là on est automatiquement notifiés et on peut discuter pour voir si ça nous plaît, si ça s'intègre bien, si on est d'accord avec le truc, faire des propositions. Sachant que ça reste consultatif, hein.

L'Interviewé :

Donc dans tous les cas, on est souvent suivis. Je ne me souviens pas qu'on n'ait pas été suivis. Même sur des trucs assez clivants finalement, on a toujours été suivis, ou alors la personne qui proposait a abandonné. Il n'y a pas eu actuellement en tout cas de choses qui sont passées outre. En gros voilà.

L'Interviewer :

OK. Du coup, le Design Working Group, c'est uniquement je suppose des volontaires comme vous, ou il y a aussi des professionnels ?

L'Interviewé :

Alors dans tous les cas, les activités des groupes de travail sont bénévoles, 100% bénévoles. Ensuite, ça ne veut pas dire que les gens qui interviennent sont des amateurs.

L'Interviewé :

Moi clairement je ne suis pas du tout un professionnel du design d'interface. J'ai été embarqué là-dedans parce que à l'époque voilà, il n'y avait pas les autres groupes. Donc voilà, ça s'est fait comme ça pour le CAD Working Group par exemple. Par contre on exige un peu... enfin faut montrer patte blanche quoi, parce que ce n'est pas forcément évident.

L'Interviewé :

Moi je ne veux pas d'amateurs dans ce groupe. Non pas que je déteste les amateurs, mais voilà j'ai quelques objectifs. Et ensuite dans tous les cas, tout le monde peut discuter, hein. Vous pouvez venir voilà, donner votre avis. Après ça ne va pas compter comme avis du groupe, mais il peut tout à fait être pris en compte. Ça ce n'est pas du tout quelque chose qui est interdit.

L'Interviewer :

OK. Et du coup, est-ce que vous voyez des points de friction dans l'utilisation de FreeCAD encore ? C'est quoi vos buts un peu en ce moment quand vous refaites ces interfaces ?

L'Interviewé :

Le plus gros problème de l'interface de FreeCAD aujourd'hui, même si ça s'améliore, c'est la cohérence. Parce que FreeCAD, ça a été créé il y a 25 ans maintenant, mais ça n'a pas été conçu. Il y a une architecture qui est ce qu'elle est, on peut être d'accord ou pas, mais en tout cas elle existe.

L'Interviewé :

Mais il n'y a pas eu de volonté spéciale d'avoir quelque chose qui chapeaute, de définir dans le détail ce qu'on veut faire en termes d'UI. C'est-à-dire que quelqu'un arrive, propose une fonctionnalité, si du point de vue code ça passe et que bon ce n'est pas de la grosse merde, elle va être intégrée. Mais sans aucun regard de la cohérence d'ensemble. C'est le développeur qui peut ou ne fait pas le travail de regarder comment ça fonctionne ailleurs.

L'Interviewé :

Et c'est pour ça qu'on s'est retrouvé avec des fonctions éparpillées qui ne fonctionnent jamais exactement de la même manière. Et bah un des objectifs du Design Working Group, et notamment de Kadet pour le système de design, c'est de remettre tout ça d'équerre.

L'Interviewé :

Pour que par exemple, sélectionner une géométrie quand vous voulez faire une fonction, genre extrusion, et vous vous sélectionnez l'esquisse... Enfin bref, à la limite un congé : à la limite un congé, vous devez sélectionner des arêtes. Voilà, ça se fait d'une certaine manière. Pour faire un chanfrein, c'est un petit peu similaire. Par contre pour d'autres fonctions, pour sélectionner de la géométrie, bah ce n'est jamais de la même manière. Chacun fait un peu comme il veut, il n'y a pas de trucs communs. Donc ça c'est un vrai problème, par exemple. Et tout est comme ça.

L'Interviewer :

OK. Et dernière petite question un peu bonus : est-ce que vous, vous utilisez l'IA ou comment l'IA s'intègre dans l'ajout de logiciel libre ? Je sais que par exemple Linux, ils ont totalement interdit tous les commits qui contiennent de l'IA. Est-ce que vous, vous utilisez...

L'Interviewé :

Alors je commencerais par dire que Linux n'a pas du tout interdit l'IA à ma connaissance. Au contraire d'ailleurs, Linus Torvalds accepte. Ensuite, la question de l'intelligence artificielle, elle est majeure aujourd'hui parce que c'est une nouvelle technologie absolument révolutionnaire, qui remplace des gens, enfin de fait c'est ce qui se passe aujourd'hui.

L'Interviewé :

Après, dans FreeCAD aujourd'hui c'est utilisé dans le code effectivement, donc c'est autorisé, mais dans le cadre où ce n'est pas comme on veut quoi. Faut que ce soit vraiment quelqu'un... ce n'est pas des corrections de bugs automatiques, il y en a eu hein, il y en a eu. Mais voilà, ce n'est pas l'objectif. Il faut des gens qui comprennent ce qu'ils font.

L'Interviewé :

Ils peuvent être assistés, ce n'est pas du tout le problème. Il y a même des choses qui sont arrivées dans FreeCAD qui n'auraient pas été possibles sans l'intelligence artificielle, parce que voilà, des gens qui ont pu avoir des idées ont pu les mettre en œuvre au lieu d'utiliser un outil qui soit pas fait pour ça.

L'Interviewé :

Donc voilà, ce n'est pas un problème, et dans la plupart des gros projets libres aujourd'hui c'est le principe : c'est-à-dire que l'IA est autorisée en gros quand ça ne change rien du point de vue intention. C'est-à-dire quand c'est vraiment quelqu'un qui maîtrise le process, qui l'a utilisé pour générer du code ou autre, mais qui sait ce qu'il fait, ça ce n'est pas gênant.

L'Interviewé :

Ensuite il y a des positions plus minoritaires, même sur des gros logiciels comme GIMP, ils l'interdisent totalement. Selon moi et d'autres personnes, c'est totalement voué à l'échec puisque de toute façon on ne peut pas forcément savoir. Donc ce n'est pas viable à long terme.

L'Interviewé :

Ensuite, il y a un problème politique : c'est-à-dire finalement qui possède les moyens de production ? Alors ça fait très à gauche, mais voilà, est-ce qu'on accepte que des sociétés commerciales avec un pouvoir énorme possèdent ce genre de moyen, et est-ce qu'on ne veut pas plutôt mettre en place des solutions plus distribuées, contrôlées par en tout cas les communautés du logiciel libre ou la population en général pour ça ?

L'Interviewé :

Puisqu'un des principaux problèmes, il y a le problème écologique évidemment, mais c'est le contrôle : les propriétaires, OpenAI et tout ça, finalement font ce qu'ils veulent de leur système.

L'Interviewer :

D'accord. Voilà, merci beaucoup en tout cas, c'était très intéressant. Si j'ai d'autres questions peut-être que je reviendrai vers vous, mais normalement j'ai tout posé.

L'Interviewé :

Vous faites quoi là ? Vous êtes une école de design, là je me suis un petit peu renseigné...

L'Interviewer :

C'est ça, tout à fait. C'est CY École de Design, et je suis dans un cursus d'ingénieur informatique et design global. Donc notre but, c'est de prendre toutes les formes de design et d'utiliser ça dans des projets pour élargir la vision. C'est-à-dire que on va prendre le design de la CAO, le design d'interface, le design de structure, le dessin, la peinture, et le but c'est d'approcher avec toutes ces méthodes un problème pour comprendre les causes et réussir à... pas trouver forcément une solution, mais comprendre et tenter de trouver une solution. Voilà. Je ne sais pas si c'est très clair !

L'Interviewé :

Oui ! Je pense qu'on serait ravi que vous participiez au groupe de travail, ce serait génial. Il n'y a pas de limite d'âge donc vous pouvez. Et d'ailleurs on a eu l'année dernière un étudiant australien qui a fait un peu l'équivalent de son stage de fin d'études en nous faisant une fonctionnalité super, c'était au-delà de mes espérances.

L'Interviewé :

Donc si des gens chez vous ou même vous voulez faire un projet pour nous en lien avec l'école, il y a moyen de s'arranger, hein. Il y a moyen de s'arranger. Il faudra se rapprocher peut-être de la FPA \[FreeCAD Project Association\] parce qu'en France je pense qu'il faut faire des conventions, un truc comme ça, sachant que c'est du droit belge. Mais je pense qu'il y a moyen et ce sera apprécié. On a eu l'expérience une fois, c'était super génial. Donc on serait je pense très très ouvert à le faire. N'hésitez pas à en parler à vos profs et à vos camarades. Je pense que ce sera très très bien reçu.

L'Interviewer :

Moi je veux bien si vous avez des liens un peu pour que je puisse montrer un peu ou des choses pour que je puisse montrer aux professeurs et faire passer le mot...

L'Interviewé :

Attendez, prenez votre temps, il n'y a pas de souci. Il y a... c'est l'atelier DFM. Donc DFM c'est Design for Manufacturing. Donc en gros c'est un algorithme qui va analyser la géométrie de la pièce pour vous dire... enfin vous sélectionnez le mode, le process de fabrication, là en l'occurrence il n'y a que moulage par injection plastique, et qui vous dit : bah la pièce elle n'est pas fabricable parce que à tel endroit ce n'est pas conforme aux règles de conception, quoi.

L'Interviewé :

Et donc il y a des vrais logiciels commerciaux qui existent pour ça, et là bah cet étudiant-là nous a offert ça. Donc moi j'avais lancé la discussion déjà avant, mais sans espoir, c'était vraiment juste pour en discuter. Et puis à un moment il est venu, il a dit : 'Bah je vais vous faire ça.' On a dit : 'Bah ok, d'accord !' Et donc bah c'est le lien GitHub que je vous ai donné. Et ses profs ont été super contents de ce qu'il a fait, et puis nous aussi évidemment.

L'Interviewer :

En tout cas on a des gens très... enfin nous il y a plusieurs cursus dans notre école, il y a un cursus très design global et il y a un cursus ingé où on fait à 50% du temps... on ressort avec un diplôme d'ingénieur. Donc je pense que savoir mélanger tout ça pour avoir un peu de technique et un peu de design aussi plus visuel et aussi du design d'interface et du design logique et pensé, ça pourrait intéresser beaucoup de personnes.

L'Interviewé :

Parlez-en à vos responsables de formation, je pense que ça peut valoir le coup.

L'Interviewer :

D'accord. Et du coup si je comprends bien, ce serait quel groupe ou quel groupe à rejoindre, ce serait votre groupe du coup ?

L'Interviewé :

Alors, le but de ce dispositif-là pour les étudiants, c'est quand même de produire, parce que c'est un apprentissage par... enfin c'est un stage quoi, donc c'est apprendre par la pratique du métier. Donc moi je pense que c'est plus intéressant si c'est du code, en tout cas au moins une partie code, parce qu'au moins la fonctionnalité va exister, mais avec une grosse partie design.

L'Interviewé :

Donc ça veut dire qu'il faut choisir une fonctionnalité qui n'est pas forcément très compliquée, mais en tout cas qui a un gros impact design. Et dans ce cas-là, il y a une proposition qui est mise en place par l'étudiant, et par contre derrière on va en discuter. C'est-à-dire qu'on ne va pas accepter ça aveuglément, on va donner notre avis à chaque étape pour construire ensemble quelque chose de bien.

L'Interviewer :

Très bien, je passerai le mot en tout cas parce que moi mon année c'est l'année des stages, et il y a d'autres années qui cherchent des stages, il y a des gens qui cherchent des stages tout le temps, donc je ferai passer le mot. Peut-être que je reviendrai vers vous.

L'Interviewé :

On n'a pas les moyens de payer, ça c'est... on aimerait bien mais on n'a pas les moyens. À part les Grants mais ça ne va pas chercher bien loin en tout cas.

L'Interviewer :

Il y a eu déjà des étudiants qui ont fait des stages pour des associations qui n'avaient aussi pas trop les moyens de payer, donc ça je pense qu'il y a moyen de s'arranger.

L'Interviewé :

C'est que je ne suis même pas sûr qu'on puisse payer le minimum légal, c'est ça le problème en fait. Mais non non mais ça peut être un projet pendant l'année par exemple.

L'Interviewer :

Oui, ok. Eh bien très bien.

L'Interviewé :

Il faut que je trouve un contact mais je pense que c'est Chris Hennes qui devrait être le point focal. Donc c'est 'chennes'. Je vais vous mettre le pseudo là dans Discord, juste sous le lien GitHub. Il est américain, je précise.

L'Interviewé :

Donc voilà, je pense qu'il serait très intéressé d'entendre parler de vous vis-à-vis de ça. Vous lui dites que vous avez échangé avec moi. Tenez-moi au courant si vous le faites !

L'Interviewer :

Et Chennes, c'est sur Discord ou sur GitHub que je peux le contacter ?

L'Interviewé :

Là c'est Discord, parce que sur GitHub il n'y a pas de lieu dédié à ça, et là c'est vraiment une prise de contact en privé quoi.

L'Interviewer :

OK, eh bien merci beaucoup !

L'Interviewé :

De rien. Au revoir. Vous me tenez au courant des résultats quand même de votre interview ?

L'Interviewer :

Oui oui, bien sûr, je pourrai vous tenir au courant. Là du coup c'est... on a l'habitude normalement de travailler avec de vrais clients, comme on a travaillé avec la SNCF, là on travaille avec la Fédération Française de Football, mais là c'est un projet un peu fictif, mais je peux vous faire part oui de... de toute façon il y aura un résultat à la fin, je vais produire des slides, un PowerPoint, et je pourrai très bien vous les envoyer pour vous décrire ce que j'ai trouvé et peut-être des solutions à mettre en place.

L'Interviewé :

Vous travaillez que sur FreeCAD là ?

L'Interviewer :

Non, on travaille sur les logiciels libres en général. Pardon si ce n'était pas très clair.

L'Interviewé :

D'accord, et du coup vous avez interviewé aussi chez KiCad ou d'autres ?

L'Interviewer :

Non, pour l'instant vous êtes ma première interview, mais j'ai peut-être une deuxième interview du Discord FreeCAD et d'autres groupes. Il y a une association qui s'appelle Open Foundation... l'Open Source Publisher qui regroupe plein de projets et notamment ça aide pour le financement de projets.

L'Interviewé :

Allez voir KiCad, le logiciel d'électronique, parce que bon c'est l'équivalent de FreeCAD mais pour tout ce qui est électrique. Je pense que ça peut les intéresser. Et pour le coup ils ont une plus grosse structure, notamment de financement. Donc ils ont quelque chose de différent et puis pour le coup je sais de source sûre que KiCad est utilisé dans au moins une société industrielle en France, contrairement à FreeCAD où c'est beaucoup plus limité.

L'Interviewer :

OK, ouais. Eh bien merci beaucoup en tout cas !

L'Interviewé :

Mais de rien. Au revoir !

L'Interviewer :

Au revoir !
