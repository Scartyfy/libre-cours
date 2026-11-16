## How we made this software

This program is itself a small piece of free software. Rather than a PDF, we chose to deliver the survey as an installer: the licence to accept becomes the presentation of our method, the installation actually copies the survey's sources onto the computer, and the application that opens at the end lets you read the full survey.

### 1. Documenting

The survey is based on nine semi-structured interviews conducted in September and October 2026, by video call or in writing, by four members of the group. The interviews were transcribed automatically, then analysed with the same twelve-dimension coding grid. An intermediate presentation in slides (corpus, backgrounds, map, results, controversies) served as the basis for writing.

### 2. Formalising the survey

Each part follows the same template, set by the course: a question, two observations, and for each observation a description, verbatims, visual support and a bibliography; then a summary that rephrases the question and proposes numbered hypotheses. Our teacher's feedback led us to sharpen the questions (1.2, Part 2, 2.2), restructure 2.2 and check every quote against the transcriptions.

### 3. The mood board

We started from installation interfaces and VCR screens: blue VHS menus, Windows 95 wizards, stacked windows, macOS drag-and-drop screens.

:::figure
![Project mood board](images/moodboard.jpg)

Mood board: VHS menus, the "Welcome to Internet" wizard, retro windows, current interfaces.
:::

We kept a few graphic codes from it: electric blue, Windows 95 buttons, the VT323 pixel font, windows with a lavender title bar. The rest was lightened to put reading first.

### 4. The creative process

:::figure
![First version of the installer](images/makingof-v1.jpg)

First version: busy VHS screen, rounded corners, three fonts.
:::

:::figure
![Second version of the installer](images/makingof-v2.jpg)

Second version: empty background, everything square, two fonts.
:::

The third version, the one you are using, follows our teacher's feedback: the installer now only shows the outline, the full text is read in the application, the body text uses a serif font, and sources become links.

### 5. Working with an AI

The installer's code was written with Claude, Anthropic's assistant, based on our instructions. We provided the content (texts, grid, transcriptions, slides) and the mood board; the AI proposed a technical structure, which we corrected at each step. A few key instructions (translated from French):

- "When you download this .exe, it has all the installation steps of a piece of software, and these steps explain our project."
- "It's a bit too much. Everything must be square. We keep two fonts, the ones from the mood board."
- "Does the survey really answer everything written in this text? If not, redo the files."

It is a concrete case of what section 3.2 describes: AI allowed us to build software without knowing how to program it, which also raises the question of what we actually learned to do.

### 6. The tools

The program is built with Electron (MIT licence) and marked (MIT licence). The VT323, IBM Plex Mono and IBM Plex Serif fonts are under the SIL Open Font License. The code is published under GPL-3.0, the texts under CC BY-SA 4.0.
