# Reclaim the Colors

A short browser game by Haoqing (Justin) Pan, SCAD GAME714, Fall 2026.
Erase the grey to give a forgotten city its colors back. Open `index.html` in any modern browser; it works offline.

## AI Use Statement

**Tools:** Claude Opus 5.5 (Anthropic), used in the Claude app at claude.ai, October 2026.

**Used for:** writing all game code (HTML5 Canvas and JavaScript) from my design direction ("vibe coding"); the in-game art, animation and sound effects, which are drawn and synthesized by that code; brainstorming theme and mechanic options when I asked; drafting the design document and presentation slides from my notes; translating my prompts and notes from Chinese to English; packaging the web build.

**Not used for:** the concept, story and characters; the game rules (limited eraser, erasing twice turns white, mechanisms, two endings); the level layout and puzzle order; the storyboard and the UI and memory sketches, which I drew by hand; running the playtests and deciding every change after them; choosing between the options Claude offered.

**Verification:** I played every build myself on a laptop and on my phone and reported bugs back until they were fixed. Claude ran automated browser tests (Playwright) on each build to check for script errors, and ran a simulation of the eraser budget to confirm the level can be finished. Font licenses were checked against the license files in the Google Fonts repository.

**Prompt history:** kept in my claude.ai chat history and available on request.

## Source & Asset Log

No image, sound, music or code library from outside ships in this build. Nothing is scraped, nothing was used for training, and no asset has a non-commercial or no-derivatives license.

| Item | Type | Author / source | License | Where used | Changes |
| --- | --- | --- | --- | --- | --- |
| Caveat | Font | Impallari Type; (c) 2014 The Caveat Project Authors; Google Fonts | SIL Open Font License 1.1 | Buttons, credits, labels | Subset to Latin, embedded |
| Caveat Brush | Font | Impallari Type; (c) 2015 Google Inc.; Google Fonts | SIL Open Font License 1.1 | Title, headings | Subset to Latin, embedded |
| Game code, procedural art, synthesized sound | AI output | Claude Opus 5.5, Anthropic | Anthropic Consumer Terms (Oct 8, 2025), Sec. 4: rights in Outputs assigned to the user | Whole game | Directed and revised by me |
| Playwright 1.56 | Test tool, not shipped | Microsoft | Apache License 2.0 | Automated tests | - |
| fontTools 4.66 | Font tool, not shipped | fontTools contributors | MIT License | Font subsetting | - |

Full OFL text: `FONT-LICENSE-OFL.txt`.
