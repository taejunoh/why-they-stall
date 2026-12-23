# "They forget between screens": build spec

Build this entry before `they-didnt-notice-the-change.md`, which reuses the shared code in section 7.

## 1. Decision

**The slider changes one thing: how many unrelated details the next screen asks for, from 1 to 6.** Screen A shows the details. At 2 seconds it is replaced by screen B, which has one blank field per detail.

The drawing shows the load, never the loss. The fields stay blank, the lines all have the same length, and nothing fades.

**Choices made here, within the approved decisions**
- **No tap and no button.** The step labels ("Step 1 of 2", "Step 2 of 2") explain the switch. A fingertip would add a person's behaviour that the demo doesn't need.
- **Blue marks the details to carry:** their values on screen A and their names in the trace. The count and the lines are results, so they are ink.
- **The trace shows names only.** A value there would let the reader look back.
- **Someone could write the details down.** The demo leaves that out, so the note says so.

**Rating: Strong. Extended to interfaces.** "Strong" covers the claim that accuracy falls as the set grows. "Extended" is needed because no study we found varied the number of details carried between two app screens.

## 2. Data (all invented)

In the order the slider adds them:

| n | Name | Value |
|---|---|---|
| 1 | Shelf | B4 |
| 2 | Locker | 18 |
| 3 | Gate code | 2958 |
| 4 | Deposit | $35 |
| 5 | Closing time | 6:30 pm |
| 6 | Tool tag | K-316 |

"Shelf B4" matches the first entry, because all entries share one fictional app.

## 3. Demo

```ts
cause = { label: 'Details to carry over', min: 1, max: 6, step: 1, initial: 5,
          format: (v) => String(v),
          speak: (v) => `${v} ${v === 1 ? 'detail' : 'details'}` }
durationMs = 4500
onChange = () => ({ showAt: 4500, playFrom: 1000 })
```

`n = clamp(round(value), 1, 6)` and `SWITCH_MS = 2000`.

| Time | App | Trace |
|---|---|---|
| 0 to 1999 | Screen A: "Reservation", "Step 1 of 2", n rows with blue values | Thin lines grow. Head "On screen". Count 0 |
| 2000 | Screen B replaces it in one frame: "Pickup form", "Step 2 of 2", the same n names with blank fields | Head "On no screen" appears. Count becomes n |
| 2000 to 4000 | Static | Thick ink lines grow, all at the same rate |
| 4000 to 4500 | Static | Static |

- **Switch:** a hard cut, with no slide or fade.
- **While dragging the slider:** show t = 4500, so the number of blank fields, lines and the count change together. The replay starts at 1000, so screen A is visible for 1 second before the switch.
- **Reduced motion:** the player already seeks to 4500.

### Geometry (viewBox 320 × 452)

I rendered this at 344 px and 360 px wide, with every slider value. No text overlaps or leaves the drawing. The smallest text is 13 units, which is 14 px on a 360 px page.

**App (shared, section 7)**
- "Fictional app": centered at (160, 14), 13 px.
- Frame: x 50, y 22, 220 × 240, radius 22, white fill, 1.5 px `#55605a` stroke.
- "Tool Library": (66, 45), 14 px bold. Rule at y 55, from x 51 to 269.
- Screen title: (66, 75), 15 px bold. Step label ends at (254, 75), 13 px, secondary. Rule at y 84, from x 66 to 254.
- Row i: `translate(0, 85 + 28i)`. Name at (66, 18.5), 14 px. Hairline at y 27.5, except under row 6, where it would touch the frame.
- Screen A value: ends at (254, 18.5), 14 px bold, blue.
- Screen B field: rect at x 164.5, y 3.5, 89 × 20, radius 3, white fill, 1 px `#55605a` stroke.

**Trace**
- "Held only in memory": (10, 288), 13 px. Count ends at (300, 288), 17 px bold, ink, `data-part="value"`.
- Heads at y 314, 13 px: "On screen" from x 100, secondary. "On no screen" from x 200, ink, from t = 2000.
- Lane i at `y = 336 + 17i`. Name at x 10, baseline y + 4.5, 13 px, blue.
- Time maps to `x = 100 + min(t, 4000) / 20`, so the switch is at x 200 and the lines end at x 300.
- "Shown" line: 1.5 px secondary, x 100 to 200. "Held" line: 4 px ink, from x 200.
- Time labels at y 444, 13 px, secondary: "0 s" starts at x 100, "2 s" is centered at x 200, "4 s" ends at x 300.
- With fewer than 6 details, the lower rows and lanes are empty. Nothing else moves.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 1000 | 5 | The first screen shows five details. Nothing has to be remembered yet. |
| 4500 | 5 | The next screen asks for all five. In the app, no screen shows them now. |
| 4500 | 1 | The same two screens with one detail. Only one has to be carried over. |

**`describe`**
- **1:** "The pickup form asks for one detail from the reservation: shelf. That screen is gone, so the detail is held only in memory."
- **2:** "The pickup form asks for two details from the reservation: shelf and locker. That screen is gone, so both are held only in memory."
- **3:** "The pickup form asks for three details from the reservation: shelf, locker, and gate code. That screen is gone, so all three are held only in memory."
- **4:** "The pickup form asks for four details from the reservation: shelf, locker, gate code, and deposit. That screen is gone, so all four are held only in memory."
- **5:** "The pickup form asks for five details from the reservation: shelf, locker, gate code, deposit, and closing time. That screen is gone, so all five are held only in memory."
- **6:** "The pickup form asks for six details from the reservation: shelf, locker, gate code, deposit, closing time, and tool tag. That screen is gone, so all six are held only in memory."

**Image label:** "Fictional app that moves from one screen to the next, above a chart of how long each detail is on no screen"

**Note:** "Illustration, not evidence. We invented the details, the two screens, and the moment they switch. The first screen can't be opened again here. The fields stay blank. We leave them blank because we can't say which details someone would lose, or when. The lines show how long no screen has shown each detail. They do not measure forgetting. Someone could also write the details down, which the demo leaves out."

## 5. Page copy (draft)

Slug `they-forget-between-screens`, status `draft`.

**They forget between screens**
Working memory

The more unrelated details people must carry to the next screen, the less accurately they recall them.

**Why it happens**
Working memory holds a small amount of information for a short time. A 2018 review by 16 researchers concluded that accuracy falls on every test of working memory as the number of items grows.

Details that belong together are easier, because people can remember them as one group. A shelf, a gate code, and a deposit have little to tie them together.

When the first screen is gone, there is nothing to check against. If people can look back, they mostly do that instead of memorizing.

**What to do**
1. Show the details on the screen that needs them.
2. If the app already has a detail, fill it in. Let people check it and change it.
3. If people have to type it, keep the source on the same screen.
4. Let people copy and paste codes.
5. Do not ask for the same detail twice in one task.

These steps follow from the cause. The last one is also close to an accessibility rule, WCAG 3.3.7. It says that information people already entered or were given in a process should be filled in or offered for selection, with a few exceptions such as security.

**Example (fictional app)**
*Before:* The reservation shows the shelf, locker, gate code, deposit, and closing time. The pickup form then asks for all five, and the reservation can't be opened again.

*After:* The pickup form opens with all five in place, under the line "Filled in from your reservation." You check them and confirm.

The details are the same in both. This is an example, not a measured result.

**Evidence: Strong. Extended to interfaces.**
The link between more items and lower accuracy is one of the most reliable findings in memory research. It comes mostly from lab tests with digits, words, and shapes. We found no study that changed how many details people carry from one phone screen to another.

Screen and virtual reality studies show something related: people avoid holding things in mind when they can look again. In a 2021 study, 24 people copied a model in virtual reality. When the model was easy to see, they relied on one feature at a time in 60% of cases. In a 2024 copying task, people placed a median of 1.35 shapes per look when the example appeared at once, and 2.41 to 2.68 when it took about 2 seconds to appear. Errors rose too, from a median of 0.31 per trial to between 0.74 and 1.00. A 2006 puzzle study with 72 students also found more errors when the target took more effort to see.

Harder access is not always worse. One 2009 study found that it improved recall after an interruption, at the cost of speed. We read only its abstract.

*Common misquote:* "A menu should have no more than seven items, because people can hold 7±2." The 1956 paper is about telling signals such as tones apart and repeating short lists from memory. The sections we read say nothing about menus, and a menu on the screen does not have to be remembered. In a 1998 test with 19 experienced users, menus with eight choices at each of three levels were the slowest, at 58 seconds on average. Two broader menus took 36 and 46 seconds.

Neither 4 nor 7 is an interface limit. A 2001 review put the limit at three to five groups, but only when people can't rehearse or regroup. Researchers still disagree about whether there is a fixed number at all. They also disagree about whether time alone makes memories fade, so the lines in the demo do not fade.

**When not to use this**
- "This is not a reason to cut a screen down to four or seven items. Details that stay on the screen do not have to be remembered. The problem starts when a later screen needs a detail the app no longer shows."
- "Some details should not follow people around, such as a password or a code that others could read on a shared screen. Filling in a detail is honest only when people can see it and change it. Never use it to slip in a choice they did not make, such as an added fee."

**Check your app**
Does any screen ask for a detail that the app showed earlier and no longer shows?

### Where the numbers come from

| Claim | Fact sheet section | Also checked in the paper text |
|---|---|---|
| 16 researchers; accuracy falls on every test | 3 | Yes, author list and Benchmark 1.1 |
| Grouped details are easier | 2, 3 | No |
| 24 people, 60% | 5 | Yes |
| 1.35, 2.41 to 2.68 | 5 | Yes |
| Errors 0.31, 0.74 to 1.00 | Not in the sheet | Yes, Hoogerbrugge section 3.2.2 |
| 72 students, more errors | 5 | Yes, F(2, 66) = 6.03 |
| Recall after interruption | 5 | No, abstract only |
| 19 users; 58, 36 and 46 seconds | 6 | Yes, times |
| Three to five groups and its conditions | 2 | Yes |
| Fixed number and decay disputed | 3, 4 | No |
| WCAG 3.3.7 and its exceptions | 5 | Yes |

## 6. Frontmatter

```yaml
title: "They forget between screens"
principle: "Working memory"
summary: "The more unrelated details people must carry to the next screen, the less accurately they recall them."
status: draft
rating: Strong
scope: Extended to interfaces
limits: # the two paragraphs under "When not to use this"
check: "Does any screen ask for a detail that the app showed earlier and no longer shows?"
sources:
  - citation: "Oberauer et al. 2018, Benchmarks for Models of Short-Term and Working Memory"
    url: "https://www.cns.nyu.edu/malab/static/files/publications/2018%20Oberauer%20et%20al..pdf"
    access: Relevant sections read
    sections: "Benchmarks 1.1, 1.3, 2.1, 2.2, and 9.2.1"
  - citation: "Cowan 2001"
    url: "https://memory.psych.missouri.edu/assets/doc/articles/2001/cowan-bbs-2001.pdf"
    access: Relevant sections read
    sections: "Abstract, sections 1 to 1.3, and the start of section 2"
  - citation: "Miller 1956"
    url: "https://pure.mpg.de/rest/items/item_2364276_4/component/file_2364275/content"
    access: Relevant sections read
    sections: "Opening, absolute judgment of pitch, subitizing, span of immediate memory, recoding, and summary"
  - citation: "Draschkow, Kallmayer & Nobre 2021"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7902904/"
    access: Relevant sections read
    sections: "Summary, results, conclusions, and methods"
  - citation: "Hoogerbrugge et al. 2024"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11067970/"
    access: Relevant sections read
    sections: "Abstract, introduction, Experiment 1, Experiment 2 results, and discussion"
  - citation: "Waldron, Patrick, Howes & Duggan 2006"
    url: "https://escholarship.org/uc/item/6tb2h8k7"
    access: Relevant sections read
    sections: "Abstract, introduction, method, and start of results"
  - citation: "Larson & Czerwinski 1998"
    url: "https://www.microsoft.com/en-us/research/wp-content/uploads/2016/12/chi98_webdesign.pdf"
    access: Relevant sections read
    sections: "Abstract, related work, methods, results, and discussion"
  - citation: "W3C, Understanding WCAG 2.2 Success Criterion 3.3.7: Redundant Entry"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html"
    access: Relevant sections read
    sections: "Criterion, intent, exceptions, and examples"
  - citation: "Ricker, Vergauwe & Cowan 2016"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4241183/"
    access: Page summary read
  - citation: "Morgan et al. 2009"
    url: "https://doi.org/10.1037/a0018008"
    access: Abstract only
  - citation: "Lewandowsky, Oberauer & Brown 2009"
    url: "https://doi.org/10.1016/j.tics.2008.12.003"
    access: Abstract only
  - citation: "Keshvari, van den Berg & Ma 2013"
    url: "https://doi.org/10.1371/journal.pcbi.1002927"
    access: Abstract only
verifiedOn: 2026-12-22
```

12 sources. No schema change.

## 7. Shared code

**Worth sharing: the drawing.** Both entries use the same phone, rows and lanes, so a reader who learned one trace can read the other. In both, a thin line means "this row is on the screen".

**Not worth sharing: the timing.** This entry cuts from one screen to another. The change entry removes a screen and brings it back. Each keeps its own `frame.ts`.

**Leave `response-time/` and `choice/` alone.** They keep their own copies of the colors and `text()`. Merging them saves a few lines and risks their drawings.

```ts
// src/demos/draw.ts
export const INK, SECONDARY, HAIRLINE, CAUSE;       // same values as in choice/render.ts
export const WIDTH = 320, HEIGHT = 452;
export function round(n: number): number;           // two decimals
export function text(x, y, content, options?): string; // same signature as in choice/render.ts
export function wrap(body: string): string;         // the outer <svg>, as in choice/render.ts

export interface Row { name: string; right: string } // `right` is SVG for the value or field
/** Header, title, rules and rows. Each row is <g data-row="name">. */
export function screen(title: string, step: string, rows: Row[]): string;
/** "Fictional app", the frame, and <g data-part="screen">. Empty content leaves a white frame. */
export function phone(content: string): string;
/** The label at (10, 288) and the bold value ending at (300, 288). */
export function heading(label: string, value: string): string;

// src/demos/lanes.ts
export const LANES_END_MS = 4000;
export const laneX = (ms: number) => round(100 + Math.min(ms, LANES_END_MS) / 20);
export interface Lane {
  name: string;
  nameFill?: string;                                         // default INK
  spans: { from: number; to: number; kind: 'shown' | 'held' }[]; // ms; `to` may be Infinity
  marks?: number[];                                          // ms, drawn once t reaches them
}
/** Lanes, names, marks and the "0 s", "2 s", "4 s" labels, drawn up to time t. */
export function lanes(list: Lane[], t: number): string;
```

- **Order inside `<svg>`:** `<g data-part="app">`, then `<g data-part="trace">`. The tests split on these.
- **Spans:** draw from `laneX(from)` to `laneX(min(to, t))`, and skip a span with no width. No nested `<svg>` is needed here.
- **Marks:** ink rect, 4 × 12, from `laneX(ms) - 4` to `laneX(ms)`, centered on the lane. Ending at the moment keeps a 0.1-second gap (5 units) fully visible.
- **Element attributes:** `data-lane="name"`, `data-span="shown|held"`, `data-part="mark"`.

**Files for this entry:** `src/demos/carry-over/{frame,render,index}.ts`, and in `src/demos/index.ts`:

```ts
'they-forget-between-screens': () => import('./carry-over').then((m) => m.carryOver),
```

**Order of work:** shared files, this demo with unit tests, the page, then the browser tests.

## 8. Edge cases and tests

**Unit (`tests/unit/carry-over.test.ts`)**
- **Purity:** shuffled `(t, value)` pairs give identical strings.
- **Boundaries:** screen A and count 0 at t = 1999. Screen B and count n at t = 2000. Static from 4000 to 4500.
- **Same details on both screens:** for each n, the row names on A and B are the first n names, in order.
- **No looking back:** no detail value appears anywhere in the drawing from t = 2000, and none appears in the trace at any time.
- **No loss drawn:** at every t, all n "held" lines have the same start, end and width. No `opacity` attribute appears. Every field is an empty white rect.
- **One cause:** for a row or lane i, the drawing is the same for every n > i.
- **Color:** blue appears only on screen A values and lane names.
- **Fills:** every rect in the app is `#ffffff`.
- **Copy:** `describe` and captions never contain "forget", "lose", "lost", "drop", "fade", "overload", "too many" or "limit". `speak(1)` is "1 detail".
- **Out of range:** 0 draws 1 detail, and 9 draws 6.

**Browser:** add this to `ENTRIES`. The home page count follows from the list.

```ts
{
  url: '/they-forget-between-screens',
  title: 'They forget between screens',
  evidence: 'Evidence: Strong. Extended to interfaces.',
  sources: 12,
  quoted: '"Filled in from your reservation."',
  slider: 'Details to carry over',
  duration: '4500',
  keys: { initial: '5 details', left: '4 details', home: '1 detail', end: '6 details',
          announced: 'The pickup form asks for six details' },
  change: { value: '3', showAt: 4500, state: 'ended', playFrom: 1000 },
  announce: { value: '2', described: 'shelf and locker',
              announced: 'both are held only in memory' },
}
```

Rename the test "home lists both entries" to "home lists every entry".

**Flash safety:** this demo has one cut and no blank, but someone can scrub across the cut quickly. Run the flash test from `they-didnt-notice-the-change.md` on it too. In my render, at most 15,390 px² could change across all timeline stops and slider values, below the limit of 21,824.

**Edge cases that need no code**
- If the tab is hidden and the page returns, the player stays paused at the same t.
- Without JavaScript, the stills put both screens on the page at once. That is why the second caption says "In the app".

## 9. Follow-ups

- **DESIGN.md:** the edits already listed in `six-entries.md`, plus the two shared files in section 8.
- **Before publishing (doesn't block the build):** read the full text of Morgan 2009 or cut that paragraph.
