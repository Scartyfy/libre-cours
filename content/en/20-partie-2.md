## Part 2: The production chain, a fragile space

*At what point in the workflow does a designer using free tools have to go back to proprietary tools or formats, and is this passage due to the tool or to the exchange format?*

To answer this question, we call the "boundary" the limit between what a designer can do entirely with free software and what forces them back to proprietary software. "Tools" are editing and creation software (Scribus, Inkscape, the Adobe suite); "exchange formats" are the file types sent to clients or service providers (.fig, .ai, print PDFs). The "passage" is the precise moment when the designer crosses this boundary: leaving a free tool for a proprietary one, or exporting their work to a closed format.

This part follows the workflow, from editing to delivery, to locate these passages. Section 2.1 distinguishes passages imposed by a tool (observation 1) from those imposed by a format (observation 2); section 2.2 examines the interface of the tools themselves.

:::chaine
:::

### 2.1 Breaking points in the chain

#### Observation 1: Scribus is the weak link for print. Julia, Julien and Adélaïde switch to HTML/CSS to print, for lack of a satisfactory answer from Scribus.

Free layout software regularly runs into technical limits in the final phase of publication. Faced with the difficulties encountered with Scribus, several graphic designers choose to divert or replace the tool by turning to code (HTML/CSS) to guarantee print quality.

First, the shift to web-to-print and code as a workaround: Julia explains that to get a correct print PDF, you have to "tinker a bit with the CSS" and add JavaScript to make up for the shortcomings of traditional open desktop publishing software. Julien goes the same way, comparing HTML/CSS code to "clay", a malleable medium that frees the designer from the rigid formatting of classic graphic tools.

Second, the limits of intuitiveness and rendering: the ergonomics of Scribus and its complex technical dependencies create significant friction at installation and in use, pushing practitioners to look for alternatives through code.

##### Verbatims

> "Web-to-print [...] it's about tinkering a bit with the CSS. You can even put JavaScript on top to make sure you get a correct print PDF."
>
> — **Julia**

> "It's one of the points we try to make quite strongly in PrePostPrint [...] how much traditional tools, especially in the graphic chain, are tools that format."
>
> — **Julien Bidoret**

> "Having clay in your hands doesn't make you a potter, but it's knowledge of the medium [...] from my point of view code, and HTML/CSS in particular [...] really is like clay."
>
> — **Julien Bidoret (on code as material)**

> "Switching from InDesign to Scribus, I don't do it because I find it too costly [...] in time, in energy."
>
> — **Adélaïde**

##### Visual support

:::grille 05 06
:::

Three of the first five interviews locate the break at the same place: Scribus. The installation test presented in 2.2 gives a glimpse of it.

#### Observation 2: Closed formats lay down the law. Exports to .fig and .ai for clients (Jan D), proprietary files for sticker printing (Eriol), Adobe compatibility (Louis).

Even when designers want to work openly, the reality of professional exchanges and external service providers forces them to reintroduce proprietary formats at delivery.

On the one hand, submission to the demands of clients and third-party platforms: Jan D stresses that infrastructural constraints often force him to export his work to closed formats to meet the expectations of the people he works with. Likewise, Eriol and Louis describe having to juggle proprietary files to ensure compatibility with printers or the dominant Adobe ecosystem, showing that the break does not lie in the initial act of creation but at the end of the chain, at export and delivery.

##### Verbatims

> "The main barrier is infrastructural, i.e. clients and fellow designers assume you use certain tools (which are usually not open source). It needs effort to go against this."
>
> — **Jan D**

> "Where I can feel blockages is if I work with designers who use tools from the Adobe suite. So files made in Photoshop or Illustrator, I don't have that software. [...] It's more compatibility problems, really."
>
> — **Louis**

> "Proprietary software, well, it keeps us captive [...] it's extremely political, and at the same time, in practice, reality means it happens much more slowly."
>
> — **Adélaïde**

##### Visual support

:::grille 08
:::

##### Summary of section 2.1

Question raised: is the passage to proprietary software due first to creation tools, or to the exchange formats imposed at delivery?

- Hypothesis 5 (H5): the passage mostly happens at export and delivery to the client, the exchange format laying down the law regardless of the choice of an open creation tool.

- Hypothesis 6 (H6): adoption conditions (installation, learning curve and ergonomics) weigh as much as the features themselves in the decision to switch (for example, installing Inkscape by simple drag-and-drop versus the technical complexity of Scribus combined with Ghostscript).

### 2.2 Ergonomics and interface consistency

When the production chain breaks (2.1), it is often at the object touched with every gesture: the interface. It is also what our interviewees criticise most spontaneously. Listening closely, however, the complaint shifts: it starts as "free interfaces are ugly" and ends as "nobody is in charge of thinking them through".

#### Observation 1: Interfaces seen as inconsistent, but with counter-examples

Julia arrived at a cooperative after an entirely Adobe-based training, and what struck her first was the gap in interface; in Scribus she found neither swatches nor a colour wheel. Julien describes the same discomfort with GIMP. Jan C regrets the lack of menu search in free tools. At least three of the nine interviewees make this kind of criticism.

The picture quickly becomes more nuanced. Julien considers Inkscape more powerful than Illustrator, and Louis, who works almost exclusively with Penpot, feels nothing is missing. He gives the reason himself: many free programs copy the interface of the proprietary software they replace so as not to lose users (though he points out that design is not his core job). A project that copies a proprietary standard escapes criticism, but at the cost of its difference. Finally, for Adélaïde, it is not the free tool that takes long to learn, it is the change.

##### Verbatims

> "Free software isn't very pretty. So the interfaces are quite quickly hard to understand, I think, and they look very dated."
>
> — **Julia**

> "Until six months ago you couldn't move two layers at the same time [...] Photoshop has been able to do that for 20 years."
>
> — **Julien Bidoret** (on GIMP)

> "Honestly, Inkscape is a more powerful tool than Illustrator from my point of view."
>
> — **Julien Bidoret**

> "If you knew Figma, you found your way around Penpot."
>
> — **Louis**

> "It doesn't take longer to learn free software than any other, it's the change that takes long."
>
> — **Adélaïde**

##### Visual support

Use case: our installation test of the two free tools in the editorial chain. Inkscape installs by simple drag-and-drop; Scribus first requires installing third-party software, Ghostscript. The full protocol and results of the test are in the appendix.

:::figure
![Installing Ghostscript, a prerequisite for Scribus](images/test-installation-ghostscript.png)

![Installing Inkscape by drag-and-drop](images/test-installation-inkscape.png)

Installation on macOS: Ghostscript (a Scribus prerequisite), then Inkscape.
:::

##### Bibliography

Superbloom, USER project, *Literature Review: Research on Usability and Open Source Software*: ergonomics is described as structurally relegated behind code.

#### Observation 2: FreeCAD, an interface without overall consistency

The FreeCAD case shows how an interface gets made. Our interviewee, a mechanical engineer in aerospace, has been volunteering for three to four years in the interface working group, without being a developer or a designer. His diagnosis is about consistency. FreeCAD was *created*, that is, coded feature after feature for twenty-five years, but it was never *designed*: nobody drew an overall plan of the interface before writing it. A feature is merged as soon as the code passes, without regard for the whole, to the point that two different functions create the same object without doing the same thing. Code decides, and nobody oversees. The working group tries to restore order, but its role remains advisory and entirely voluntary; a design system "with tokens" is under consideration but not yet integrated.

The other interviews describe the same mechanism: the interface follows what interests those who code. Julia assumes there are few designers among contributors, and Eriol observes that open source projects speak the language of engineering. In response, Anne-Sophie works around the problem by editing the CSS herself; Jan C instead relies on earning developers' trust.

##### Verbatims

> "The biggest problem with FreeCAD's interface today, even if it's improving, is consistency. Because FreeCAD was created 25 years ago now, but it wasn't designed."
>
> — **Anonymous engineer (FreeCAD)**

> "Someone comes along, proposes a feature, if it passes from a code point of view [...] it will be merged. But without any regard for overall consistency."
>
> — **Anonymous engineer (FreeCAD)**

> "Open source projects really struggle to communicate with designers because they're very used to talking like engineering language."
>
> — **Eriol Fox**

##### Visual support

:::figure
![FreeCAD 1.x interface in 2026 (Part Design workbench)](images/freecad-1-interface-2026.jpg)

FreeCAD 1.x interface in 2026, Part Design workbench: stacked toolbars, tree and property panel on the left, task panel on the right. Screenshot from the official FreeCAD GitHub repository.
:::

:::grille 06 07
:::

##### Bibliography

Abbott, A. (1981), cited by Jan D on the distinct professional identities of developers and designers. Open Source Design, a network of designers and developers working on the usability of open source software.

##### Summary of section 2.2

Question raised: does the inconsistency of free interfaces come from the tools themselves or from the way projects are governed (who decides, with which designers, in which language)?

- Hypothesis 7 (H7): the inconsistency of free interfaces is an effect of governance (code decides, nobody steers the whole) and of engineering language, far more than an effect of the licence.
- Hypothesis 8 (H8): ergonomics depends less on the licence than on the presence of designers and a decision-making framework; Penpot and Inkscape are well perceived mainly because they copy proprietary standards.

##### Note on sources

Quotes come from automatic transcriptions, lightly cleaned (hesitations removed, cuts marked with [...]). Quotes from French-language interviews are translated by us.
