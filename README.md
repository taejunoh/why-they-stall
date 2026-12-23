# Why They Stall

Interface problems, explained by their causes. Change a cause, watch what it does, and see how far the evidence goes.

**Site:** https://whytheystall.taejunoh.com

Each page covers one problem. It has a slider that changes one cause in a fictional app, what to do about it, and a rating of the evidence. Every source says how much of it was read.

This site was made with AI. Claude, an AI model, looked for the studies, read them, and wrote the text, the demos, and the code. A person chose the direction and approved the plans.

## Found a mistake?

Please [open an issue](https://github.com/taejunoh/why-they-stall/issues) with the page, the sentence, and the source that contradicts it.

## Run it

Needs Node 22.23.4 or later.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run check      # types
npm test           # unit tests
npm run test:e2e   # browser tests, uses the installed Google Chrome
npm run og         # link preview images; rerun when a title, principle or drawing changes
```

## Where things are

- `src/content/problems/`: the pages. The build fails if a rating, limit, check question, or source is missing.
- `src/demos/`: the demos. Each one draws the same picture for the same time and slider value.
- `docs/research/`: notes on each source, with what was read and what could not be opened.
- `DESIGN.md` and the other files in `docs/`: design notes and build specs, partly in Korean. They record what was planned at the time. The pages are the current version.
