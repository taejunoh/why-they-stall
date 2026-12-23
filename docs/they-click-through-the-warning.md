# "They click through the warning": build spec

## 1. Decision

**The slider changes one thing: how many same-looking dialogs come before the one that matters.** It has three positions: 1, 3 and 20. The last dialog is always the same, and one line in it is always different.

- **Rating:** Conditional. Tested in interfaces.
- **App:** a volunteer checks returned tools back in. Each routine dialog says "Repair needed: No". The last one says "Repair needed: Yes".
- **Trace:** one small tile per dialog, in order, between two facts. "Same-looking dialogs before" follows the slider. "Lines that differ in the last one" is always 1.
- **Playback:** yes, 5 seconds, once. How to decide whether it stays is below.
- **No percentages in the demo.** They go in Evidence.

**Choices made here, within the approved decisions**
- **Tiles are outlined, not solid.** Twenty solid blue tiles would break the flash-area limit while dragging (section 7). "Already filled" means drawn in blue with its lines.
- **No dimming behind the dialog, and a white OK button,** for the same reason.
- **The app does not mark the changed line.** Only the last tile does. A highlight in the app would give away the difference.
- **Every run starts at 0.4 s.** At 1, the changed dialog therefore arrives at 1.6 s instead of 4 s, so Replay never opens with a long wait.
- **The workshop-draft figures are left out.** The page cites the abstract of the published 2018 article for the direction only, without numbers.

### Keep or remove playback

This is a close call. **At 3 and 20 the app part plays exactly the same**, because only the last three routine dialogs are shown. Playback can add only one thing: the last dialog arriving in the same place, in the same shape, as the ones before it.

1. Turn on reduced motion and look at the three stills. Say in one sentence why the last dialog is easy to take for another routine one.
2. Turn reduced motion off. Let it play at 20, then move the slider to 1 and let it play again.

**Remove playback if any of these is true:**
- Your sentence after step 1 already said that the last dialog looks like all the ones before it.
- You watched the tiles and not the dialog.
- You were waiting for the last dialog to arrive.

**Keep it** only if the last dialog looked like one more repeat when it arrived, even though you knew it was coming.

**If you remove it:**
- Set `durationMs: 0`, make `svg` ignore `t` and draw the state at 5000, and return `{ showAt: 0, playFrom: 0 }`.
- Set each still's `t` to 0, in the order 20, 3, 1. The still of the 20th dialog can't be drawn any more. Its replacement: value 1, "Here three dialogs came before. The same single line is different."
- For the value 2 still, use this caption: "Twenty dialogs came before. This one looks the same, but one line is different."
- Cut the three sentences of the note from "The drawing takes each dialog away" to "the last three before the change". Add "The drawing does not show anyone answering a dialog or missing the change."
- In the browser test row, set `noPlayback: true`, `duration: '0'` and `change: { value: '1', still: 1, described: 'Three dialogs in a row' }`.
- **The cost:** the routine dialog is then never drawn in the app. Only the description says that it read "No".

## 2. Data (all invented except the three counts)

| Slider value | Dialogs before | Played before the change | Already counted at the start | Tiles |
|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 2 |
| 1 | 3 | 3 | 0 | 4 |
| 2 | 20 | 3 | 17 | 21 |

| Dialog line | Routine | Last |
|---|---|---|
| Heading | Tool returned | same |
| Late fee | None | same |
| **Repair needed** | **No** | **Yes** |
| Button | OK | same |

The counts 1, 3 and 20 are the three fixed counts in Bravo-Lillo 2014. The slider spaces them evenly, so distance along it means nothing.

## 3. Demo

Folder `src/demos/warning/`, export `warning`. Registry key: `they-click-through-the-warning`.

```ts
durationMs: 5000
cause: {
  label: 'Same-looking dialogs before this one', min: 0, max: 2, step: 1, initial: 2,
  format: (v) => ['1', '3', '20'][v],
  speak: (v) => ['1 dialog', '3 dialogs', '20 dialogs'][v],
}
onChange: () => ({ showAt: 5000, playFrom: 0 })
```

`v = clamp(round(value), 0, 2)`, also inside `format`, `speak` and `describe`.

```ts
const COUNTS = [1, 3, 20], FIRST_MS = 400, SHOWN_MS = 800, GAP_MS = 400, MAX_PLAYED = 3;
const before = COUNTS[v], played = Math.min(before, MAX_PLAYED);
const arrival = (i: number) => FIRST_MS + i * (SHOWN_MS + GAP_MS);   // i = 0..played; i === played is the changed dialog
```

- A routine dialog is up while `arrival(i) <= t < arrival(i) + SHOWN_MS`.
- The changed dialog is up from `arrival(played)` to the end. It never leaves.
- Tiles drawn in: `before - played`, plus the number of `i` with `t >= arrival(i)`.

### Timeline

| Time (ms) | At 3 and 20 | At 1 |
|---|---|---|
| 0 | No dialog. Tiles drawn in: 0 at 3, 17 at 20 | No dialog, no tile drawn in |
| 400 | Routine dialog. One more tile | Routine dialog. First tile |
| 1200 | It goes | It goes |
| 1600 | Routine dialog. One more tile | **Changed dialog.** Last tile. Still from here |
| 2400 | It goes | |
| 2800 | Routine dialog. One more tile | |
| 3600 | It goes | |
| 4000 | **Changed dialog.** Last tile | |
| 4000 to 5000 | Still | Still |

- **No easing and no fades.** Each dialog appears and goes in one frame.
- **One pace.** Each dialog is up for 800 ms and each gap is 400 ms, at every position.
- **At most two changes in any second of playback.** A dialog and its tile change at the same instant. A slider change adds one more: the tiles change at once, playback clears the dialog 400 ms later, and the first dialog arrives 400 ms after that. That is three.
- **While dragging:** show t = 5000. The app is the same there at every position, so dragging never makes the dialog blink. Only the count and tiles change.

### Geometry (viewBox 320 × 428)

**App**
- `phone(screen('Returns', '', []) + scan area + dialog)`, from `src/demos/draw.ts`.
- Scan area: rect x 66, y 96, 188 × 150, radius 8, white, 1 px hairline stroke. "Scan the next tool" centered at (160, 175), 13 px, secondary. It never changes, and the dialog covers most of it.
- Dialog, in `<g data-part="dialog">`: rect x 62, y 106, 196 × 130, radius 12, white, 1.5 px ink stroke.
  - "Tool returned": (78, 131), 15 px bold.
  - "Late fee: None": (78, 156), 14 px. "Repair needed: No" or "Yes": (78, 178), 14 px. Both regular weight, ink.
  - Button: rect x 78, y 193, 164 × 30, radius 8, white, 1.5 px secondary stroke. "OK" centered at (160, 213), 14 px bold, ink. No pressed state.

**Trace**

| Line | y | Value |
|---|---|---|
| Same-looking dialogs before | 288 | `before`, 17 px bold, **blue** |
| Lines that differ in the last one | 415 | 1, 17 px bold, ink |

Labels start at x 10, 13 px, ink. Values end at x 300. Both show from t = 0 and don't change during playback. Count the second from the data; don't type in a 1.

- **Tiles:** 7 in a row, 3 rows. Tile i is at x = 10 + 42 × (i mod 7), y = 300 + 32 × floor(i / 7), 38 × 26, radius 4, white, 1.5 px stroke. Twenty-one tiles fill the grid exactly, and the last one sits at the bottom right.
- **Space for all three rows is kept at every position,** so the slider stays put.

| Tile (`data-tile`) | Outline | Lines, each starting at tile x + 6 |
|---|---|---|
| `waiting` | hairline | none |
| `routine` | blue | y + 7, 16 long. y + 13, 20 long. y + 19, 26 long. All 1.5 px, blue |
| `changed` | ink | the first two as above, in ink. The third at y + 20, 26 long, **5 px**, ink |

The three lines stand for the dialog's heading and two lines of text. The thick one is "Repair needed", so color is not the only signal.

**Blue** (`#1746c7`) marks only the run of routine dialogs: its count and its tiles. The changed tile and the "1" are ink.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 3000 | 2 | The 20th dialog in a row says "Repair needed: No." |
| 5000 | 2 | The next dialog looks the same, but now it says "Repair needed: Yes." One line is different. |
| 5000 | 0 | Here only one dialog came before. The same single line is different. |

**`describe`**
- **0:** One dialog says "Repair needed: No." The next one looks the same, but says "Repair needed: Yes." One line is different.
- **1:** Three dialogs in a row say "Repair needed: No." The next one looks the same, but says "Repair needed: Yes." One line is different.
- **2:** Twenty dialogs in a row say "Repair needed: No." The next one looks the same, but says "Repair needed: Yes." One line is different.

**Image label:** "Fictional tool return screen with a dialog on it, above a row of small tiles, one for each dialog in order"

**Note:** "Illustration, not evidence. We invented the app, the wording, and the pace, and we show every dialog in the same place. In the main study below, the dialogs appeared at random places, and their status line switched between two routine messages. The drawing takes each dialog away on a timer. It does not show anyone answering one or missing the change. At 20, the drawing starts with 17 dialogs already counted and plays only the last three before the change. The slider has only the three numbers that the study tested. It did not test zero."

## 5. Page (MDX, ready to use)

File `src/content/problems/they-click-through-the-warning.mdx`. The frontmatter is at the top. `[problem].astro` and `EntryCopy.astro` add the demo, limits, check and sources in the usual order.

`````mdx
---
title: "They click through the warning"
principle: "Habituation"
summary: "The more same-looking dialogs people have just dismissed, the fewer act on what is different in the next one."
status: draft
rating: Conditional
scope: Tested in interfaces
limits:
  - "Do not remove a dialog that asks for a real decision, or one that a safety rule requires. And do not count on a new look alone. In the three-week phone study, people followed the warnings less over time even when the look kept changing. The drop was slower, not gone."
  - "Never use the habit against people. If a request for consent or payment looks like the routine dialogs before it, a tap on it is not a decision. In a 2010 field experiment with 80,000 users of a privacy tool, people were more likely to accept a consent dialog the more it looked like a license agreement. We have read only its abstract."
check: "How many dialogs that look like this one does a person dismiss before they meet the one that matters?"
sources:
  - citation: "Bravo-Lillo, Cranor, Komanduri, Schechter & Sleeper 2014"
    url: "https://www.usenix.org/system/files/conference/soups2014/soups14-paper-bravo-lillo.pdf"
    access: Relevant sections read
    sections: "Abstract, introduction, method, table 1, results, discussion, and limitations"
  - citation: "Vance, Eargle, Jenkins, Kirwan & Anderson 2019"
    url: "https://par.nsf.gov/servlets/purl/10176924"
    access: Relevant sections read
    sections: "Abstract, introduction, method, results, discussion, limitations, and conclusion"
  - citation: "Vance, Jenkins, Anderson, Bjornn & Kirwan 2018"
    url: "https://doi.org/10.25300/misq/2018/14124"
    access: Abstract only
  - citation: "Felt et al. 2015"
    url: "https://research.google.com/pubs/archive/43265.pdf"
    access: Relevant sections read
    sections: "Abstract, field experiment, survey limitations, and conclusion"
  - citation: "Akhawe & Felt 2013"
    url: "https://www.usenix.org/system/files/conference/usenixsecurity13/sec13-paper_akhawe.pdf"
    access: Relevant sections read
    sections: "Abstract and excerpts from sections 4 to 8"
  - citation: "Reeder, Felt, Consolvo, Malkin, Thompson & Egelman 2018"
    url: "https://blues.cs.berkeley.edu/wp-content/uploads/2018/01/chi18-warnings.pdf"
    access: Relevant sections read
    sections: "Abstract, introduction, findings, and habituation analysis"
  - citation: "Böhme & Köpsell 2010"
    url: "https://doi.org/10.1145/1753326.1753689"
    access: Abstract only
verifiedOn: 2026-12-22
---

## Why it happens

Habituation means responding less to something that keeps repeating. When a run of dialogs has looked the same and needed the same answer, the next one gives little sign that it is different. Its new line sits in the same place and the same style as the old one.

The studies below did not measure reading. They recorded whether people did what the new text asked or went ahead as before. Someone who went ahead may have missed the new text, or may have seen it and ignored it.

## What to do

1. Remove the dialog that never has news. Then the one that matters is not the 21st.
2. Interrupt only when there is something to decide.
3. Make a dialog that needs attention look different from routine messages, and put the news in its heading.
4. If missing it would be costly, ask for an answer that uses the new text, such as typing the tool's name. Keep this rare, because it is slow.
5. Where you can, act right away and offer undo.

The studies below give some support for steps 3 and 4. The others are our judgment. We found no controlled study comparing undo with a dialog that asks first.

## Example (fictional app)

*Before:* A volunteer checks in returned tools. Every tool opens the same dialog, and it says "Repair needed: No." The 21st says "Repair needed: Yes." Nothing else about it is different.

*After:* A tool with nothing to report is checked in without a dialog. When one needs repair, a dialog opens with the heading "Put this drill aside for repair." It is the only dialog in the whole run.

This is an example, not a measured result.

## Evidence: {frontmatter.rating}. {frontmatter.scope}.

In a 2014 online study, people answered the same dialog again and again. Then its text changed and told them to press the other button. This table covers the plain dialog, with nothing added to draw attention to the text:

| Dialogs before the change | 1 | 3 | 20 |
|---|---|---|---|
| Did what the new text said, the first time | 50 of 106 (47%) | 43 of 107 (40%) | 24 of 114 (21%) |

The counts are from the paper. The percentages and the two tests here are our calculations. Only the drop to 20 is clear: the gap between 3 and 20 is unlikely to be chance (p = .002), but the gap between 1 and 3 could easily be (p = .33).

After a single dialog, about half already did not act on the new text. Repetition is not the whole problem.

This was an artificial task, not a security decision. People were told to answer as quickly as possible, and the dialogs came within minutes of each other. The authors say people may act differently in a more natural setting.

A 2018 paper reports a three-week experiment with permission warnings on people's own phones. They followed the warnings less over time. The drop was slower for people whose warnings kept changing their look. We have read only the abstract, so we give no numbers.

The habit may carry over between dialogs. In a 2019 online study, some people dismissed 14 routine notifications before a security warning came up. One of the four warnings, a permission request, was then clicked through more often than when it came first. A second, an extension request, showed a weaker sign of the same. Those two looked most like the notification. But the four warnings also said different things, so the study cannot show that their looks were the reason.

Design matters too. In a field experiment in Chrome, 30.9% of certificate warnings were heeded with the old design and 58.3% with new text and a new design. New text in the old design reached only 32.1%. The authors say that being new may explain part of the gain, but probably not all of it.

In the 2014 study, a dialog that made people retype the new text held up: 71% acted on it after one dialog and 87% after 20 (our percentages). The authors call it the most burdensome design they tested.

*Common misquote:* "Nobody reads warnings." These studies measured what people did, not what they read, and many people did heed warnings. In browser data published in 2013, people went past 7.2% of Firefox's malware warnings and 9.1% of its phishing warnings. They went past 70.2% of Chrome's certificate warnings. In a 2018 study, among people who saw more than one warning, 64.1% of Firefox users and 50.6% of Chrome users went ahead on some sites and not on others. The authors took that as strong evidence that those people were not acting out of habit.
`````

### Where the claims come from (fact sheet `research/warning-habituation.md`)

| Claim | Section | Also checked in the paper text |
|---|---|---|
| 50 of 106, 43 of 107, 24 of 114 | 3 | Yes, table 1 |
| 47, 40 and 21%; p = .33 and .002 (Fisher's exact test, two-sided) | 3 and `second-batch.md` | Our calculations, repeated for this spec |
| 71% and 87% with retyping (79 of 112, 86 of 99); most burdensome | 3 | Yes, table 1 and discussion. Percentages are ours |
| As quickly as possible; within minutes; artificial; may act differently | 3 | Yes, design and limitations |
| Random places; two routine status messages | `second-batch.md` | Yes, design |
| Three-week phone experiment: less over time, slower with changing looks | 3 | Yes, the published abstract only |
| 14 notifications; two of four warnings; not isolated | 4 | Yes. The second result is weak: odds ratio 1.95, 95% interval 0.89 to 4.24, one-tailed p = .047 |
| 30.9, 58.3 and 32.1%; newness | 2 | Yes, table 5 and limitations. The newness point is not in the sheet |
| 7.2, 9.1 and 70.2% | 2 | Yes |
| 64.1 and 50.6% | 2 | Yes |
| 80,000 users; license agreement | 4 | Yes, abstract only |
| No controlled study of undo against confirming | 5 | Not applicable |

**Left out on purpose**
- **87, 55 and 76%** (the field experiment): they come from an author workshop draft. The published article returned 403 and was not opened. Its abstract was read in the OpenAlex index.
- **7% after 150 seconds of dialogs:** that condition is a length of time, not a count.
- **The brain-imaging studies:** they measure attention, not what people did.
- **Egelman 2008 and Sunshine 2009:** neither varied how many dialogs came before.

## 6. Edge cases and tests

**Unit (`tests/unit/warning.test.ts`)**
- **Purity:** shuffled `(t, value)` pairs give identical strings.
- **Boundaries:** at 20, no dialog at 399, routine at 400 and 1199, none at 1200 and 1599, changed at 4000 and 5000. At 1, changed at 1600.
- **Pace:** stepping every 10 ms, the drawing changes at 400, 1200, 1600, 2400, 2800, 3600 and 4000 for values 1 and 2, and at 400, 1200 and 1600 for value 0. No one-second window holds more than two changes.
- **Tiles:** at t = 0, 0, 0 and 17 are drawn in. At 5000, 1, 3 and 20 are `routine` and one is `changed`. The changed tile is always last.
- **One cause:** the app group is the same at values 1 and 2 for every t, and the same at all three values at 5000.
- **One difference:** the routine and changed dialogs differ only in "No" and "Yes". "Lines that differ" is 1 at every t and value.
- **Fills:** every rect is `#ffffff`, and nothing has an opacity.
- **Color:** blue appears only on the count and the `routine` tiles. The only colors are `#17201c`, `#55605a`, `#d5dad7`, `#1746c7` and `#ffffff`.
- **Copy:** `describe` and captions never contain "miss", "notice", "ignore", "read", "people" or "%".
- **Out of range:** values -1 and 3 draw the same as 0 and 2.

**Browser** (add to `ENTRIES`)

```ts
{
  url: '/they-click-through-the-warning',
  title: 'They click through the warning',
  evidence: 'Evidence: Conditional. Tested in interfaces.',
  sources: 7,
  quoted: '"Put this drill aside for repair."',
  slider: 'Same-looking dialogs before this one',
  duration: '5000',
  keys: { initial: '20 dialogs', left: '3 dialogs', home: '1 dialog', end: '20 dialogs',
          announced: 'Twenty dialogs in a row say "Repair needed: No."' },
  change: { value: '1', showAt: 5000, state: 'ended', playFrom: 0 },
  announce: { value: '0', described: 'One dialog says', announced: 'One line is different.' },
  absent: ['55%', '76%'],   // the workshop-draft figures
}
```

- **Flash area:** add the URL to the existing test. The 60-second limit is enough; it took 16 seconds.
- **Dragging:** 20 quick `input` events through the three positions. After each, `data-t` is 5000 and the stage contains "Repair needed: Yes".
- **Slider stays put:** at 360 px and 1200 px, its top edge is at the same height for all three values.

**Edge cases that need no code**
- **Replay at 1** finishes changing at 1.6 s and then holds still until 5 s. The button says Pause until then.
- **A slow device** can shorten a gap but can't reorder the dialogs. The timeline has a stop at every change.
- **Reduced motion:** the player rests at 5000 and shows the stills.

## 7. Flash safety

**The rule (WCAG 2.3.1)** and the limit of 21,824 px² are the same as in `they-didnt-notice-the-change.md`.

**Playback is safe by count.** It makes at most two changes in any second and doesn't loop.

**Scrubbing and dragging are safe by area.** I measured these with the site's font at 360 px, the widest the drawing gets:

| What changes | Area |
|---|---|
| A dialog arrives | 5,868 px² |
| A dialog goes | 5,406 px² |
| Dragging the slider (the three end states) | 9,857 px² |
| **Every timeline stop at every position** | **16,308 px²** |
| Limit | 21,824 px² |

**What would break it**

| Variant | Area | Result |
|---|---|---|
| One dialog arriving over a 40% dark layer | 37,723 px² | Over |
| Solid blue tiles, every stop | 34,022 px² | Over |
| A dark OK button, every stop | 21,679 px² | 145 px² under, too close to use |

**Drawing rules:** white dialog, white button, white tiles, no dark layer, no shadow, no red, no fade, no loop.

## 8. Files and follow-ups

- **Files:** `src/demos/warning/{frame,render,index}.ts`, the MDX file, the unit test, and this line in `src/demos/index.ts`:

```ts
'they-click-through-the-warning': () => import('./warning').then((m) => m.warning),
```

- **No change** to the player, the `Demo` interface, the schema or the CSS.
- **Order of work:** frame and unit tests, render, page, browser tests, then the playback decision in section 1. Don't merge without the flash test.
- **DESIGN.md:** as listed in `second-batch.md`.
- **Before publishing (doesn't block the build):** read the 2018 MIS Quarterly article and Böhme & Köpsell 2010 in full, or keep the "only the abstract" sentences.

## 9. Checked

I built this in a scratch copy of the site with the real font. I looked at the drawing at t = 0, 3000 and 5000, and at the whole page at 360 px.

- **21 tiles at 360 px:** they fit in three rows of seven, and the changed tile is easy to pick out.
- **Browser tests:** every shared test, the flash test, the dragging test and the slider-position test passed for this page. They ran in Playwright's headless Chromium, not in installed Chrome.
- **Unit tests:** only the pace, tile, one-cause and one-difference checks were run. The rest of the list in section 6 is still to be written.
- **Playback:** I checked single frames, not the feel of the pace. That is what section 1 asks you to judge.
