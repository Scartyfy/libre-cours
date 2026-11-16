## Part 3: Conditions of contribution: time, status, AI

Entering free software and working in it is not enough to contribute to it: one must also be able to give time, work and sometimes one's creations to a commons that brings in no income. What, then, makes contribution possible or impossible for a designer? This last part examines the conditions around it: available time and economic status, which determine who can afford to contribute, to refuse or to lose time; then generative artificial intelligence, which redistributes access to contribution while pushing some people to stop publishing altogether.

### 3.1 Economic security conditions contribution

#### Observation 1: contribution time is not paid

Free software projects rely on work that nobody funds. FreeCAD's working groups are entirely voluntary, and its projects depend on developers or on funding requests ("grants") filed on GitHub. Jan C. (Nextcloud) frames the problem from the design side: designers need to be paid, and it is mostly non-free companies that employ them. He himself is an exception, since his 60% position at Nextcloud is his only paid work. All the rest of his free-software activity is voluntary. To bridge this gap, Open Source Design runs a job board where projects post their offers, paid or not.

Time also weighs on those who adopt. Adélaïde locates her experimentation in "self-initiated" or "freer" projects, where time is sustainable. Anne-Sophie describes the cost of leaving the dominant tools: working in different software from her colleagues makes them lose time. Contributing, or simply working with free software, therefore happens where time is funded or left free.

##### Verbatims

> "In any case, the working groups' activities are voluntary, 100% voluntary. That doesn't mean the people involved are amateurs."
>
> — **Anonymous engineer** (FreeCAD)

> "One of the main things, of course, is that people need to get paid. Like they need to have money to pay rent. And there are more non open source companies who can do that."
>
> — **Jan C.** (Nextcloud)

> "[...] doing things in a time frame that is sustainable, that is also economically viable, and it's often in self-initiated projects or freer projects, less constrained in their form, that I find room to experiment."
>
> — **Adélaïde** (sustainable time)

> "Being on another [software] is really costly, not because people hold it against you, but because you take more of their time."
>
> — **Anne-Sophie** (cost of non-conformity)

##### Visual support

:::grille 10
:::

To consult: FreeCAD's funding requests ("grants") on GitHub, the Open Source Design job board (<https://opensourcedesign.net/jobs/>) and Jan C. Borchardt's GitHub Sponsors page.

##### Bibliography

Open Source Initiative (OSI) on funding models; Open Source Design.

#### Observation 2: status determines the margin

Our corpus includes employees (Anne-Sophie, Jan C., Jan D.), freelancers (Adélaïde, Louis, Eriol), a civil servant (Julien) and one person who went from employment to unemployment (Julia), whose relationship to free software depends on this status. This distribution shows in their positions. Julien, a local-government civil servant with a fixed income and many clients, can refuse work and lose time, and he names this condition himself. Status sometimes even decides the entry into free software: Julia, employed by a cooperative, arrived there because her employer imposed it, before becoming unemployed.

Status is not everything, though. Louis, a freelancer, uses almost exclusively free tools out of conviction, and his clients focus mainly on service, speed and search ranking rather than on the design tool. A freelancer's margin therefore also depends on what their clients demand.

##### Verbatims

> "I act from a privileged position: I'm 47, I have a stable job as a local-government civil servant, so a fixed salary, and many clients. [...] It really is a privileged position that allows me to state this position so bluntly."
>
> — **Julien** (protected status)

> "When I arrived at [the cooperative] they told me 'Well, you'll only work on free software', and I knew nothing at all about that world."
>
> — **Julia** (entry decided by the employer)

##### Visual support

:::grille 12
:::

##### Bibliography

No external source for this observation, which relies on our interviews.

##### Summary of section 3.1

Question raised: what socio-economic conditions favour or hinder contribution? The corpus answers that favourable conditions are funded contribution time (a job in a free-software organisation, a grant), a stable status that allows one to refuse or lose time, and clients who do not dictate the tool. Unfavourable conditions are voluntary work, an adoption cost borne by the individual or their team, and a job market more open to non-free companies.

- Hypothesis 9 (H9): contribution depends more on economic status than on conviction. Louis, convinced and freelance, shows that conviction can partly compensate.

- Hypothesis 10 (H10): employees of free-software organisations contribute more, and more visibly, because their contribution time is funded.

### 3.2 AI, a new divide in the commons

The arrival of generative AI is dividing the free software ecosystem in a way its actors themselves describe as unprecedented. Jan C. Borchardt, design lead at Nextcloud and co-founder of Open Source Design, puts it this way: "I haven't seen a thing before, in the years that I've been working on open source, that has split the community so much." Five of the nine people interviewed make no regular use of generative AI, and project policies are split the same way: of 120 published policies surveyed in August 2026, 72 allow AI assistance under conditions, 37 ban it and 11 have not decided. We document two opposite cases here.

Two caveats apply. First, AI may not merely reveal an existing divide: it could create it, by forcing every contributor and every project to take a stand on a tool nobody asked them to adopt two years ago. Second, the market is moving faster than the survey: the ArtCraft suite went from zero to seven applications in less than a year, and the Linux kernel introduced in January 2026 the obligation to declare AI use (the "Assisted-by" tag), before dropping it as early as October, its maintainers now considering AI tools useful for finding real bugs ([The Register, 14 October 2026](https://www.theregister.com/ai-and-ml/2026/10/14/linux-kernel-devs-drop_obligatory_confession_of_ai_tool_usage/5303140); [The Next Web](https://thenextweb.com/news/torvalds-ai-assisted-by-tag-utterly-stupid-open-source-summit)). What we describe is the state of the field in autumn 2026, probably outdated within a few months.

#### Observation 1: for AI, a lever for code, components and cloning

AI first makes it possible to cross the code barrier identified in Part 1. The FreeCAD engineer-contributor, neither a developer nor a designer by training, says some changes would not have been possible without it. Jan C. Borchardt describes the same opening on the design side: given the components and interface guidelines as input, a model does better visual work than a developer alone. Several projects follow: the Linux kernel allows AI-assisted code as long as the contributor understands it and answers for it, and Debian, through its resolution 2026-002, neither approves nor bans it but sets a framework of individual responsibility.

AI also makes it possible to rebuild proprietary software as free software. ArtCraft, developed by Brandon Thomas, is a suite presented as a free alternative to Adobe (PhotoCraft for Photoshop, VectorCraft for Illustrator, DesignCraft for InDesign), written in Rust with the help of Claude and published under permissive licences (MIT or Apache 2.0 according to Clubic). Seven applications were produced in less than a year, but the project remains in alpha and raises questions of patents and interface resemblance with Adobe. Designer Étienne Mineur, for his part, offers more than twenty free creative tools in the browser (halftones, folding, typography, drawing) under the CC BY 4.0 notice; we have no source on any role AI may have played in making them. Both cases show that a single individual can now produce tools that a community used to take years to build, and ArtCraft shows that AI accelerates this movement.

Finally, AI becomes an argument for free software. Eriol Fox works for sensitive clients who demand free tools because of the models, but local free models remain out of reach, hardware-wise, for most designers.

##### Verbatims

> "There are even things that came into FreeCAD that wouldn't have been possible without artificial intelligence, because [...] people who had ideas were able to implement them instead of using a tool that wasn't made for it."
>
> — **Anonymous engineer** (FreeCAD)

> "When you put your design components into [Claude] and your UI guidelines, [...] visually, definitely does a very good job. Definitely a better job than a developer could do without asking a designer."
>
> — **Jan C.** (Nextcloud)

> "Any client that is concerned about data being trained by AI, or intellectual property being taken, they will prefer me to use Penpot or GIMP or Inkscape."
>
> — **Eriol** (design and community upkeep)

##### Visual support

:::carte
The same map, coloured by position on AI: refusal matches neither code capital nor politicisation.
:::

To consult: ArtCraft (PhotoCraft versus Photoshop), Étienne Mineur's tools (<https://etienne.design/tools>), the AI policies of the Linux kernel (<https://docs.kernel.org/process/coding-assistants.html>) and Debian (<https://www.debian.org/vote/2026/vote_002>).

##### Bibliography

Clubic and MacG on ArtCraft; etienne.design/tools; Debian Project, General Resolution 2026-002; Linux kernel documentation, Coding assistants.

#### Observation 2: against AI, a closing of the commons

Refusal first shows in practice. Julia cites a lack of creative interest before widening to the ecological and human cost; Julien sees it as a political and economic project of late capitalism. For these activists, the free nature of a model changes nothing. This refusal has a cost that Julien quantifies, and that his privileged position (3.1) allows him to bear.

Refusal then translates into non-publication. Anne-Sophie reports a project she wanted to share as open source, but which a colleague refused to publish for fear that AI would take it. The mechanism is structural: publishing in common requires unanimity, whereas one voice is enough to refuse. It only takes one contributor out of two to worry for the commons to shrink.

The closing finally reaches the projects themselves. GIMP, which several of our interviewees use, bans all AI-generated content, like 36 other projects (Zig, QEMU, Gentoo, etc.). The FreeCAD engineer considers such bans doomed to fail. The curl project, for its part, ended its bug bounty in January 2026: AI makes producing plausible reports almost free, which destroys the economics of paid reporting. Finally, Jan C. Borchardt fears that everyone will start working alone with an assistant, and that communities will break up into "islands".

##### Verbatims

> "Ecologically, it's a disaster. Humanly, it's a disaster. There's a colonial question behind it, questions of exploitation."
>
> — **Julia** (radical boycott)

> "If I'm already against proprietary software, I can't be pro-AI, even if it's a free AI."
>
> — **Julia** (refusal on principle)

> "I have a project where I'm at more than 10,000 lines of Python; I do it, but really, I lose a monstrous amount of time."
>
> — **Julien** (political boycott, cost of refusal)

> "I wanted to share it as open source and she didn't want to, because of AI. Because she doesn't want AI to take it. [...] Between the two of us, not sharing wins."
>
> — **Anne-Sophie** (non-publication through asymmetric consent)

> "In my view and other people's, it's totally doomed to fail since in any case you can't necessarily know. So it's not viable in the long term."
>
> — **Anonymous engineer** (FreeCAD, on banning AI)

> "My worry is sort of that it will split stuff into islands [...] that everyone on their own will work with an assistant."
>
> — **Jan C.** (Nextcloud)

##### Visual support

:::grille 11
:::

To consult: GIMP's merge request template, which excludes all AI-generated content, and Daniel Stenberg's announcement of the end of curl's bug bounty (<https://daniel.haxx.se/blog/>).

##### Bibliography

Daniel Stenberg, The end of the curl bug-bounty, 26 January 2026; catalogue of AI policies of open source projects (melissawm/open-source-ai-contribution-policies).

##### Summary of section 3.2

Question raised: does AI open or close contribution to free software? The corpus answers that it does both, but not for the same people. It opens technical contribution to those without code, and it closes publication for those who fear capture.

- Hypothesis 11 (H11): the divide over AI does not separate creative profiles from technical ones, but those who see it as a way to cross the code barrier from those who see it as a threat to the value of the contributing gesture.

- Hypothesis 12 (H12): self-hosting free alternatives is impractical for most designers, which reinforces dependence on closed tools.

- Hypothesis 13 (H13): the ability to refuse AI is distributed like the ability to contribute voluntarily, that is, according to economic status.

- Hypothesis 14 (H14): the closing of the commons results not from capture but from an asymmetry of consent, sharing requiring unanimity where one voice is enough to refuse.

- Hypothesis 15 (H15): AI accelerates the production of free software faster than communities adopt rules, and thus creates the divide as much as it reveals it. The Linux kernel, which regulated and then relaxed its rules on AI-assisted code within a few months, is the clearest example.

##### Sources for the hypotheses

- Linux kernel documentation, *Coding assistants*: <https://docs.kernel.org/process/coding-assistants.html>
- The Register, *Linux kernel devs drop obligatory confession of AI tool usage*, 14 October 2026: <https://www.theregister.com/ai-and-ml/2026/10/14/linux-kernel-devs-drop_obligatory_confession_of_ai_tool_usage/5303140>
- The Next Web, *Torvalds calls AI disclosure rules "utterly stupid" as Linux drops its tag*, October 2026: <https://thenextweb.com/news/torvalds-ai-assisted-by-tag-utterly-stupid-open-source-summit>
- Debian, General Resolution 2026-002: <https://www.debian.org/vote/2026/vote_002>
- Catalogue of AI policies of open source projects: <https://github.com/melissawm/open-source-ai-contribution-policies>
- Daniel Stenberg, *The end of the curl bug-bounty*, 26 January 2026: <https://daniel.haxx.se/blog/>

##### Note on sources

Quotes come from automatic transcriptions, lightly cleaned. In Julien's quote, the transcription reads "je perds en temps monstrueux"; we corrected this transcription error. In Eriol's quote about sensitive clients, the transcription is garbled ("p or gimp or in skatape"): the names Penpot, GIMP and Inkscape were reconstructed. We document non-publication (a project never published), not the unpublishing of code already published. Quotes from French-language interviews are translated by us.
