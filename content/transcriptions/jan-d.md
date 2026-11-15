# Entretien — Jan D

*octobre 2026 · entretien écrit, en anglais · mené par Joschka Mayer*

Cet entretien à été fait par écrit par **Jan D (Dittrich)** c’est de ce que j’ai compris le dev du site du réseau Open Source Design. Il apporte une analyse précise sur les barrières infrastructurelles, expliquant que les clients exigent par défaut l'utilisation d'outils propriétaires. Il met également en évidence la façon dont l'usage d'outils libres pousse parfois les designers à adopter des préoccupations d'ingénieurs (comme la sémantique du code ou les formats en texte brut), tout en s'appuyant sur des références académiques (Aria.dog, Superbloom, Andrew Abbott) pour appuyer son propos.

> **from your perspective at Open Source Design, what is the main technical or professional barrier that prevents mainstream designers from switching to a fully open-source workflow today?**

Caveat before answer: "Fully" is a vague concept. I assume this means applications and maybe operating system being open source (you could plausibly say, e.g. that also the hardware or the BIOS should be open)

Barriers:

\- The main barrier is infrastructural, i.e. clients and fellow designers assume you use certain tools (which are usually not open source). It needs effort to go against this (and it is understandable if people don't, they have bills to pay...)

\- Then there are a bunch of other barriers, first and foremost that only few open source software is developed with and for people who work as designers or artists. This leads to software often being more like a toolbox than a particular tool that supports your workflow (see [**https://aria.dog/barks/gnu-imp-manipulation-program/**](https://aria.dog/barks/gnu-imp-manipulation-program/))

\- Not for artists in particular but general problems of usability in open source software:[**https://user-project.superbloom.design/process/literature-review/**](https://user-project.superbloom.design/process/literature-review/)

> **How do designers typically handle cross-collaboration and file handoffs when working with external clients or developers who expect industry-standard proprietary formats (like .fig or .ai)?**

I mostly worked in software orgs that did not expect these formats (also a solution, but there are not that many jobs like this)

I guess I would still need the proprietary program to at least check if the export into that proprietary format went alright.

> **Beyond the ethical motivation, do you observe that designing with open-source tools actively changes the design process itself, such as the final aesthetic, problem-solving methods, or client relationships, compared to using standard commercial software**

It depends. If people use open source tools because of their affinity to programming they might focus more on concerns that other programmers have, i.e. "clear semantic structure", "plaintext formats", "standards"... but these are originally developer’s, not designer's concerns (obviously, developers will say they \*should\* be designer’s concerns, as much as designers will claim that usability should be a concern for devs. Both like the other to have enough knowledge to appreciate their work, but not too much to replace them!). Other than that I don't think so that there are differences in the design process. In theory, collaboration between disciplines \*could\* be improved, but given that a) developer concerns, not a collaboration of designers/developers, are common and b) collaboration could happen now, even without open source tools, already and does not happen, it seems that there are other forces (like professional identities, see e.g. Abbott 1981) that shape collaboration (or the lack thereof)
