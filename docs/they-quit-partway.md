# "They quit partway": build spec

## 1. Decision

**The slider changes one thing: what the progress bar shows when half the questions are done, from 10% to 50%.** The form always has the same ten questions at the same steady pace.

**What the motion shows:** the bar crawls while questions go by, then rushes at the end.

- **Rating:** Conditional. Tested in interfaces. The tests were web surveys.
- **Principle line:** "Progress feedback". Goal gradient moves to the text, because those studies mostly measured pace among people who finished.
- **No faking:** the range stops at 50%, where the bar matches the work. No position runs ahead.
- **Nobody is shown quitting,** and no quit rate appears in the demo.

**One wording change from the approved claim.** Conrad's survey showed progress as text ("17% completed"), not as a drawn bar. The summary therefore says "progress indicator", and Evidence says how it looked. The demo shows a bar and a percentage together.

## 2. Data (all invented)

**Questions, in order:** First name, Last name, Street, House number, City, Postal code, Phone number, Email, Nearest branch, Contact by.

**Bar:** `shown(w) = w^k`, with `k = ln(value / 100) / ln(0.5)` and `w` = questions done / 10. Return exactly 0 at `w = 0` and 1 at `w = 1`.

Percentages shown after each question:

| Slider | k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 10% | 3.322 | 0 | 0 | 0 | 2 | 5 | **10** | 18 | 31 | 48 | 70 | 100 |
| 20% | 2.322 | 0 | 0 | 2 | 6 | 12 | **20** | 31 | 44 | 60 | 78 | 100 |
| 30% | 1.737 | 0 | 2 | 6 | 12 | 20 | **30** | 41 | 54 | 68 | 83 | 100 |
| 40% | 1.322 | 0 | 5 | 12 | 20 | 30 | **40** | 51 | 62 | 74 | 87 | 100 |
| 50% | 1 | 0 | 10 | 20 | 30 | 40 | **50** | 60 | 70 | 80 | 90 | 100 |

**Why start at 20%:** it is close to a tested pattern. If Conrad's slow bar mirrors the fast one, it showed roughly 16% at halfway. That is my reading of the formula, so keep it off the page.

## 3. Demo

Slug `they-quit-partway`. Files in `src/demos/progress/` (`frame.ts`, `render.ts`, `index.ts`), exported as `progress`.

```ts
durationMs: 5000,
imageLabel: 'Fictional app sign-up form with a progress bar, above a chart of work done and what the bar shows',
cause: {
  label: 'What the bar shows at halfway', min: 10, max: 50, step: 10, initial: 20,
  format: (v) => `${v}%`,
  speak: (v) => `${v} percent`,
},
onChange: () => ({ showAt: 2400, playFrom: 0 }),
```

`value` snaps to `clamp(round(value / 10) * 10, 10, 50)`. Questions done: `n = clamp(floor((t - 400) / 400), 0, 10)`, so question `n` is finished at `400 + 400n`.

| Time | App | Chart |
|---|---|---|
| 0 to 799 | "First name", bar at 0% | Axes and labels; "0 of 10" |
| 400 + 400n, n = 1 to 9 | Next question; bar jumps to `shown(n / 10)` | Both lines and the shaded gap extend to `n`; count updates |
| 2400 (n = 5) | Bar shows exactly the slider value | A dot and the slider value appear at halfway and stay |
| 4400 (n = 10) | "Your card is ready", bar at 100% | Lines meet at 100% |
| 4400 to 5000 | Static | Static |

- **Everything changes in steps,** once per finished question. No easing and no fades. An eased bar would show progress between questions that nobody made.
- **While dragging, show t = 2400.** The bar then shows exactly the slider value. At t = 5000 the app looks the same at every value.
- **Reduced motion** shows t = 5000 after a slider change, set by the player. The chart still differs there.

### Geometry (viewBox 320 × 440)

All text is 13 px unless noted.

**App**
- "Fictional app": centered at (160, 14), secondary.
- Frame: x 50, y 22, 220 × 222, radius 22, white, 1.5 px secondary.
- "Tool Library": (66, 45), 14 px bold. Hairline at y 55, x 51 to 269.
- "Borrower card": (66, 79), 15 px bold.
- Bar track: x 66, y 92, 136 × 12, radius 6, `#d5dad7`. Fill: the same shape in blue inside a nested `<svg>` that is `136 * shown` wide. Omit it at 0. Don't use `clipPath`, because ids would repeat across the stills.
- Percentage: ends at (254, 103), 15 px bold, blue, rounded to a whole percent.
- Question: (66, 138), 15 px. Empty field: x 66.75, y 146.75, 186.5 × 34.5, radius 5, 1.5 px secondary.
- Button: x 66, y 194, 188 × 36, radius 8, ink. "Next" centered at (160, 217), 15 px bold, white. On the tenth question it says "Finish".
- At n = 10, remove the question, field and button. "Your card is ready" is centered at (160, 170), 15 px bold.

**Chart**
- "Questions done": (10, 272). Count, such as "5 of 10": ends at x 296, 17 px bold.
- Plot: x 56 to 296, y 304 (100%) to 404 (0%). So `x = 56 + 24n` and `y = 404 - 100 * share`.
- Axes: 1 px secondary, left and bottom, with a 5 px tick below the axis at x 176.
- "100%" and "0%" end at x 48, baselines 308 and 408, secondary. "Start", "Halfway" and "End" are centered at x 56, 176 and 296, baseline 424, secondary.
- Key: "Work done" at (66, 304), bold, ink. "Bar shows" at (66, 322), bold, blue.
- Layer order: gap (ink at 14% opacity), work line (2 px ink), bar line (3 px blue, straight segments between questions), dots (radius 4, blue).
- Dots: one at the current end from n = 1, and one at halfway from n = 5.
- Halfway label, bold blue. For 10 and 20: centered at x 176, 8 px above the dot. For 30 to 50: starts at x 184, 16 px below the dot. One rule does not fit both: below the dot, "10%" sits on the axis.

**Color:** blue only on what the bar shows: fill, percentage, bar line, dots, halfway label and key word. Work done and the gap are ink.

**Checked:** I rendered all five slider positions at halfway or at the end, plus frames from the start, middle and late in playback, with the site's font. No text overlapped or left the drawing. At 360 px page width the drawing is 344 px wide, so 13 px text shows at about 14 px.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 2400 | 20 | Five of ten questions are done. The bar shows 20%. |
| 5000 | 20 | The last five questions move the bar the other 80%. |
| 2400 | 50 | Here the bar counts the questions. Five of ten are done, and it shows 50%. |

**`describe(v)`**
- **10 to 40:** "Halfway through the questions, the bar shows {v}%. The second half moves it the other {100 - v}%."
- **50:** "Halfway through the questions, the bar shows 50%. It matches the work all the way."

**Note:** "Illustration, not evidence. We invented the form, its ten equal questions, and the way the bar moves. The studies compared a few set patterns, not these five positions. Nobody is shown quitting, because we can't say who would quit, or when. The evidence comes from long web surveys, not sign-up forms."

## 5. Page

`src/content/problems/they-quit-partway.mdx`

### Frontmatter

```yaml
---
title: "They quit partway"
principle: "Progress feedback"
summary: "In long web surveys, more people quit when the progress indicator moved slowly at first. Showing progress is not a proven way to keep people, and it can do harm when it makes the task look longer than it is."
status: draft
rating: Conditional
scope: Tested in interfaces
limits:
  - "Do not add a progress bar just to keep people. In surveys, a steady bar did not reliably reduce quitting. The 2013 review covered no surveys shorter than five minutes, and we found no controlled study of sign-up or checkout."
  - "A bar that runs ahead of the work misleads people, even if it keeps some of them. The authors of the 2013 review call that design ethically questionable. The same goes for a head start that changes nothing, or a bar that hides how much is left."
check: "When half the real work is done, does your progress bar show about half?"
sources:
  - citation: "Conrad, Couper, Tourangeau & Peytchev 2010, Interacting with Computers 22:417-427"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2910434/"
    access: Relevant sections read
    sections: "Abstract, introduction, Experiment 1, and parts of Experiment 2 and the conclusion"
  - citation: "Villar, Callegaro & Yang 2013, Social Science Computer Review 31:744-762"
    url: "https://openaccess.city.ac.uk/id/eprint/14427/"
    access: Relevant sections read
    sections: "Abstract, introduction, results, and discussion"
  - citation: "Kivetz, Urminsky & Zheng 2006, Journal of Marketing Research 43:39-58"
    url: "https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf"
    access: Relevant sections read
    sections: "Abstract, introduction, theory, café program, illusory progress tests, most of the music program, and parts of the retention section and general discussion"
  - citation: "Nunes & Drèze 2006, Journal of Consumer Research 32:504-512"
    url: "https://doi.org/10.1086/500480"
    access: Abstract only
  - citation: "Crawford, Couper & Lamias 2001 (through Conrad et al. 2010)"
    access: Secondary account only
verifiedOn: 2026-12-22
---
```

### Body

```mdx
## Why it happens

Early progress tells people how long the rest will take. If half the questions are done and the bar shows 20%, the form looks much longer than it is.

This can happen without anyone planning it. In a 2001 survey, the hard questions came first. When the indicator said 20%, people had already spent about half of the time they would spend in total. We know that study only through a later paper.

A slow start also seems to leave a lasting impression. In a 2010 experiment, people who saw slow progress at first found the survey less interesting, and thought it took longer, than people who saw fast progress at first. The indicator sped up by the end, but that did not seem to change their view.

## What to do

1. Make the bar count the work, not the pages. A page with six questions should move it further than a page with one.
2. Say how long the form takes, and check that against real times.
3. Remove questions you do not need. That cuts the real work, not just how it looks.
4. If an answer adds questions, say so. Do not let the bar stop or jump back without a reason.
5. Save answers as people go, so stopping does not mean starting again.

These steps follow from the cause. We found no study that tested them in a sign-up form.

## Example (fictional app)

*Before:* The borrower card form has ten questions on five pages, and the bar counts pages. The first page has six of the questions. When you finish it, the bar says "20%".

*After:* The bar counts questions. When you finish the first page, it says "60%".

The questions are the same in both. This is an example, not a measured result.

## Evidence: {frontmatter.rating}. {frontmatter.scope}.

In a 2010 experiment, 3,179 people started a web survey with 57 pages of questions. Some saw their progress at the top of each page, as text such as "17% completed". The share who quit depended on how that number moved:

- **Slow at first, then faster:** 21.8%
- **Steady:** 14.4%
- **No indicator:** 12.7%
- **Fast at first, then slower:** 11.3%

Only the slow start differed reliably from no indicator. The invitation promised five to seven minutes, but the survey took more than 20, which the authors say may have hidden a benefit. In a second experiment, the slow start again had the highest rate.

A 2013 review of 32 survey experiments found the same direction. With a slow start, the odds of quitting were 1.56 times as high as with no indicator. A steady indicator did not reliably help. A fast start helped reliably only after one unusual study was left out. The review includes the 2010 experiments, so the two are not independent.

*Common misquote:* "People speed up as they get close to a goal, so show them progress and they will finish." The idea is called the goal gradient. In a 2006 café study, customers did buy coffee faster as they neared a free one, but that result comes from 949 finished cards. The researchers also bought back 73 unfinished cards. Those they analyzed showed no steady speed-up. In the 2010 survey, people did not change pace with any indicator.

Giving people a head start is also less certain than it sounds. In the café, 108 customers got either a 10-stamp card or a 12-stamp card with two stamps already filled in. The second group finished in 12.7 days on average, compared with 15.6. That measures speed. We did not find how many in each group finished. Another 2006 study reports that a head start raised completion, but we have read only its abstract.
```

"When not to use this", "Check your app" and "Sources" come from the frontmatter.

### Where the numbers come from

| Claim | Source |
|---|---|
| 3,179 people, 57 pages, four quit rates, reliability | Fact sheet 5; paper, Experiment 1 |
| "17% completed" as text at the top of each page | Paper, Experiment 1 method |
| 5 to 7 minutes promised, over 20 taken | Fact sheet 5 |
| Less interesting, seemed longer, view did not reverse | Paper, Experiment 1 debriefing results and summary |
| Second experiment: 19.9% slow, 14.4% steady, 14.3% none, 11.3% fast | Paper, Experiment 2 breakoffs |
| 20% shown at about half the time | Paper introduction, describing Crawford et al. 2001 |
| 32 experiments, 1.56, steady, fast start and the outlier, ethics | Fact sheet 5 |
| No surveys under five minutes | Review discussion |
| Review includes the 2010 experiments | Review Table 1 ("Conrad 1", "Conrad 2") |
| 949 and 73 cards, 108 customers, 12.7 and 15.6 days | Fact sheet 2 |

**Left out on purpose:** the car wash percentages, vendor lift figures and LinkedIn's profile meter. The first are known only second hand. The others have no traceable study.

## 6. Shared code changes

- `src/demos/index.ts`: `'they-quit-partway': () => import('./progress').then((m) => m.progress)`.
- No change to the player, the `Demo` interface or the schema.

`ENTRIES` item for `tests/e2e/site.spec.ts`:

```ts
{
  url: '/they-quit-partway',
  title: 'They quit partway',
  evidence: 'Evidence: Conditional. Tested in interfaces.',
  sources: 5,
  quoted: '"60%"',
  slider: 'What the bar shows at halfway',
  duration: '5000',
  keys: {
    initial: '20 percent', left: '10 percent',
    home: '10 percent', end: '50 percent',
    announced: 'It matches the work all the way.',
  },
  change: { value: '40', showAt: 2400, state: 'paused', playFrom: 0 },
  announce: {
    value: '30',
    described: 'the bar shows 30%',
    announced: 'The second half moves it the other 70%.',
  },
},
```

If the first of these two entries is already merged, "home lists every entry" needs no change.

## 7. Edge cases and tests

- **Purity:** shuffled `(t, value)` pairs give identical strings. Round coordinates to 2 decimals.
- **Halfway is exact:** at t = 2400 the app's percentage equals the slider value, for all five values. Watch for floating point: round `100 * shown` and compare whole numbers.
- **Percentages** match the table in section 2.
- **Never ahead:** `shown(w) <= w` for every value and every `n`, with a tolerance of 1e-9. At 50 they are equal.
- **Ends:** 0% at n = 0 and 100% at n = 10, for every value.
- **Boundaries:** at `400 + 400n - 1` the count is `n - 1`, and at `400 + 400n` it is `n`, for n = 1 to 10.
- **Steady pace:** the time between counts is always 400 ms, and the question and count do not depend on `value`.
- **One cause:** at any `t`, two values differ in the app only in the fill width and the percentage.
- **App matches chart:** the last point of the bar line has the same share as the bar fill.
- **At 50%:** the bar line and work line have the same points, and the gap has no area. Blue is on top, so the ink line is hidden. That is intended.
- **At 10%:** the first two questions both show 0%. Never draw a minimum fill.
- **n = 0:** no lines, gap or dots, and no path with a single point.
- **Halfway label:** absent at t = 2399, present from 2400 to the end.
- **Static end:** t = 4400 and t = 5000 give the same drawing.
- **Color:** `#1746c7` appears only on the items listed in section 3.
- **Copy:** `describe` and captions never contain "quit", "leave", "give up", or "motivat". The only percentages in `describe` are the slider value and its remainder.
- **Nothing withheld appears:** the built page contains neither "car wash", "19%" nor "34%".
- **Summary length:** keep it at two lines or more on a wide screen. With one line, the whole drawing fits in 760 px and the shared "waits until the trace is on screen" test fails.

## 8. Before publishing

- `status` stays `draft`: Nunes & Drèze is known only from its abstract, and Crawford et al. only second hand. Read both, or cut the sentences that use them.
- `DESIGN.md`: update this entry's row, and record that no demo draws quitting.
- `docs/it-feels-slow.md`: the screen list should say "Borrower card sign-up form", not "Borrower stamp card".
