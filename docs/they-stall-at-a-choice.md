# "They stall at a choice": build spec

## 1. Decision

**The slider changes one thing: how many differences the person has to weigh, from 1 to 4.** The list always has the same six drills.

With one difference, one drill comes first. Each added difference puts a different drill first, so the list stops giving a single answer.

**Why this cause**
- **It matches the evidence.** The 2010 review treats "no clearly best option" as necessary for overload but not sufficient. The 2015 review names two related conditions: no dominant option, and more features to compare.
- **It corrects the popular story.** The list length never changes.
- **It is something an app builder controls:** which differences to show, and whether to ask what matters.
- **It keeps the preference idea from DESIGN.md.** Knowing what you want means fewer differences to weigh. That goes in the text, not in a second control.

**Rejected**
- **Number of options:** averages about zero across studies, and drawing comparison paths implies people compare every pair.
- **Number of known requirements:** this is filtering, so it only shows subtraction. Chernev 2003 tested having an ideal in mind, not filters.
- **Strength of preference (weighted scores):** needs an invented model of how people decide.
- **How much the drills conflict:** the cleanest variable, but it means changing the products, which an app builder can't do.

**Does motion help? Partly, and I expect a close call.** Motion shows that the drill leaving first place is the one that just won, and that the added difference moves it. But still 3 carries much of the same idea.

To judge it, view the three stills first and write the cause in one sentence. Then play the demo and move the slider. If the sentence doesn't get clearer and you find no fix for your apps, change direction. The fallback is cheap: the same drawings, stepped by the slider without playback.

**Rating: Mixed. Extended to interfaces.**
- **Mixed, not Conditional:** DESIGN.md defines Conditional as depending on *known* conditions, and these aren't settled. The 2010 review found no sufficient condition. The 2014 reanalysis neither confirmed nor ruled out harm. A 2022 preregistered study found no effect at high or low preference certainty.
- **Extended:** the label covers the cause the slider moves. Interface tests changed the number of options. We have read none that changed the number of differences.

## 2. Data (all invented)

| Drill | Weight | Battery | Noise | Wait |
|---|---|---|---|---|
| Ash | 1.3 kg | 75 min | 70 dB | 9 days |
| Birch | 1.8 kg | 40 min | 80 dB | 2 days |
| Cedar | 1.6 kg | 50 min | 77 dB | 5 days |
| Elm | 1.1 kg | 30 min | 75 dB | 7 days |
| Maple | 1.4 kg | 60 min | 72 dB | 3 days |
| Oak | 2.1 kg | 90 min | 84 dB | 4 days |

| k | Column | List header | Order |
|---|---|---|---|
| 0 | none | A to Z | Ash, Birch, Cedar, Elm, Maple, Oak |
| 1 | Weight | Lightest first | **Elm**, Ash, Maple, Cedar, Birch, Oak |
| 2 | Battery | Longest battery first | **Oak**, Ash, Maple, Cedar, Birch, Elm |
| 3 | Noise | Quietest first | **Ash**, Maple, Elm, Cedar, Birch, Oak |
| 4 | Wait | Shortest wait first | **Birch**, Maple, Oak, Cedar, Elm, Ash |

Compute the orders from the values. There are no ties. Don't swap values casually: my first data set reversed the whole list, and every row collapsed into one spot mid-move.

## 3. Demo

`cause = { label: "Differences to weigh", min: 1, max: 4, step: 1, initial: 4 }`, `durationMs = 5000`

`n = clamp(round(value), 1, 4)` and `S(k) = 400 + 1100 * (k - 1)`, giving 400, 1500, 2600 and 3700.

| Time | App | Trace |
|---|---|---|
| 0 to 399 | A to Z, no values | "1st" and "6th" labels only |
| S(k) | Header and row values switch to difference k | Column label k appears |
| S(k)+200 to S(k)+700 | Rows move to the new order | Lines follow the same movement |
| S(k)+700 | A dot appears beside the new first drill and stays with it | Dot and drill name appear at 1st; the count updates |
| S(n)+1300 onward | Static | Static |

- **Blue moves first, then black.** Use `#1746c7` only for the list header (from k = 1) and the column labels. They are the cause. Dots, lines and rows are the result, in ink.
- **Easing:** `p*p*(3-2*p)`, on y only. No fades.
- **Layer order while moving:** previous first drill on top, new first drill next, then the rest. The falling drill is the one to follow.
- **Slider change:** while dragging, show `S(n)`. After 400 ms, play from `S(n)`, so only the newest difference plays. With reduced motion, seek to 5000.

### Geometry (viewBox 320 × 452)

**App**
- "Fictional app": centered at (160, 14).
- Frame: x 50, y 22, 220 × 252, radius 22.
- "Tool Library": (66, 45), 14 px bold. Rule at y 55.
- "Drills": (66, 75), 15 px bold. Header text ends at (254, 75), 13 px. Rule at y 84.
- Rows: `y = 85 + position * 28`. White rect at x 66, 188 × 27, with a hairline below.
- In each row: dot at (73, 14), r 4.5. Name at (86, 18.5), 15 px, bold once it has been first. Value ends at x 254, 13 px.

**Trace**
- "Drills that came first": (10, 297). Count, such as "2 of 6": ends at x 300, 17 px bold.
- Position p sits at `y = 340 + 15p`. "1st" and "6th" end at x 30. Hairline at y 340 from x 40 to 300.
- Time maps to `x = 40 + (t - 1100) / 15`, from t = 1100. Column k is flat for 40 px from `40 + 73.33(k-1)`, then moves for 33.33 px.
- Each move is a cubic Bézier with control points at 1/3 and 2/3 of its width, at the start and end heights. This equals the easing exactly, so the line records the row's movement.
- Lines: 1 px `#55605a` at 60% opacity. From the column where a drill comes first, 3 px ink.
- Name: centered over the flat part, y 329, 13 px bold. Column label: y 442, 13 px bold, blue.
- Reveal the lines with a nested `<svg>` of growing width, not `clipPath`. Ids would repeat across the stills. Keep `<text>` out of the nested SVG, because the 360 px test measures text against its closest `<svg>`.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 5000 | 1 | One difference, weight. Elm is lightest, so it comes first. |
| 5000 | 2 | Add battery life. Oak takes first place, and Elm drops to last. |
| 5000 | 4 | Four differences, four drills in first place. It is still the same six drills. |

**`describe`** (each ends with "The list has the same six drills.")
- **1:** "Only weight matters. Elm is lightest, so it comes first."
- **2:** "Weight and battery matter. Elm comes first on one, Oak on the other."
- **3:** "Weight, battery, and noise matter. Each puts a different drill first: Elm, Oak, and Ash."
- **4:** "Weight, battery, noise, and wait matter. Each puts a different drill first: Elm, Oak, Ash, and Birch."

**Image label:** "Fictional app list of six drills above a chart of each drill's place in the list"

**Note:** "Illustration, not evidence. We invented the drills and chose their numbers so that each difference puts a different drill first. If one drill were best at everything, adding differences would not change first place. Coming first is also a simple stand-in for best: a drill that is second at everything may suit someone better. The demo shows how the list changes, not how people compare drills or when they give up. In the closest study we found, people choosing from six options were not less satisfied when there were more differences."

## 5. Page copy (draft)

Slug `they-stall-at-a-choice`, status `draft`.

**They stall at a choice**
Choice overload

A choice can be harder when the options differ in several ways and none is best at everything that matters. The number of options alone does not tell you whether people will stall.

**Why it happens**
If only weight matters, the lightest drill is the answer. If battery life and noise matter too, a different drill can come first each time. The list cannot settle that. The person has to decide what to give up.

A 2015 review of 53 studies linked choice overload to four things: options with no clear best, a harder task (such as more features to compare), unclear preferences, and wanting to decide with little effort.

Knowing what you want may help. In four experiments published in 2003, people choosing from the larger set switched away from their pick less often when they had an ideal in mind. That measured switching, not stalling.

**What to do**
1. Ask what the person needs to do before you show the list.
2. In the list, show the differences that matter for that task. Keep the rest on the detail page.
3. If one option fits best, put it first and say why.
4. Name the trade-off in plain words, such as "Lightest, but the shortest battery life."
5. Keep every option easy to reach, and let people change what matters to them.

These steps follow from the cause. We found no study showing that grouping, sorting, or filtering wins back lost purchases in a live app.

Place in a list matters. In a 2007 study of search results, people often clicked the first result even when the second had been judged more relevant. That helps when the first option really is the best fit, and misleads when it is not.

**Example (fictional app)**
*Before:* Six drills are listed from A to Z. Every row shows weight, battery, noise, and wait. Nothing says which one matters.

*After:* The app asks, "What are you doing?" You tap "Drilling overhead." Elm moves to the top with the line "Lightest, but the shortest battery life." The other five drills are still below it.

The drills are the same in both. This is an example, not a measured result.

**Evidence: Mixed. Extended to interfaces.**
A 2010 analysis of 50 experiments with 5,036 people found an average effect of 0.02, which is close to zero, but results varied widely. The 2015 review also found no overall effect until it took conditions into account. A 2014 reanalysis neither confirmed nor ruled out that more options can hurt.

The closest test we found asked students to pick among pens, then MP3 players. Going from 6 options to 30 lowered satisfaction when the options differed in many ways (6 or 9), but not when they differed in few (1 or 4). Some of these results narrowly missed the usual cut-off. People also rated the choice as more complex when there were more differences. But with 6 options, as in this demo, more differences did not come with lower satisfaction. The study did not measure stalling.

Interface tests changed the number of options, and they disagree. In a test with 1.6 million Alibaba shoppers, 5.13% bought from phone messages showing two products, compared with 3.08% for one and 4.29% for four. A simulated shop with 12 to 72 chocolate bars found no meaningful effect on satisfaction. A donation screen with 2 to 80 charities found none on giving.

*Common misquote:* "Offering 24 jams instead of 6 cut sales tenfold." In that 2000 study, about 30% of people who stopped at the small display later used a coupon, compared with about 3% at the large one. That was 31 people and 4 people. The large display also stopped more passersby, 60% compared with 40%, and people tasted between one and two jams on average at both. A later attempt in an upscale Berlin grocery store, with 504 shoppers, found no overload. About 32% used a coupon after seeing 24 jams, and 33% after seeing 6.

Hick's law is a different idea. It describes how quickly people make the one correct response to a signal, not how they choose what they prefer.

**When not to use this**
- "Do not cut your range just because it is long. When one option is clearly best, or people already know what they want, a long list may do no harm. The 2010 review notes that when stores cut their range, sales often fell or stayed the same, though they sometimes rose."
- "Hiding a difference that matters is manipulation. Do not leave out a cost or a drawback to make a choice look simple. If a suggestion is paid for, say so. Never call something the best fit without a true reason."

**Check your app**
When options differ in several ways, can people see which difference matters for their task and what they give up with each choice?

### Where the numbers come from (fact sheet sections)

| Claim | Section |
|---|---|
| Jam: 30% and 3%, 31 and 4 people, 60% and 40%, 1.38 and 1.50 jams tasted | 1 |
| 50 experiments, 5,036 people, 0.02; German attempt; no sufficient condition | 2 |
| 53 studies, four conditions, no overall effect without moderators | 3 |
| 2014 reanalysis | 4 |
| 2003 switching, larger set, all four experiments | 5 |
| Alibaba, chocolate shop, donation screen | 6 |
| Pens and MP3 players; range cuts; no live-interface remedy | 7 |
| Hick's law | 8 |

I also checked the dominance, feature-count, range-cut, 2014 and Alibaba claims against the paper text.

## 6. Sources and schema

**The schema needs one new value.** Add `Relevant sections read`, plus an optional `sections` text field that is required with that value (use a Zod `refine`). Show it as "Relevant sections read: Study 1; parts of Studies 2 and 3."

The fact sheet defines "Full text read" as "read the sections cited, not necessarily every page". So no source here should say `Full text read` yet. Check whether the first entry has the same problem.

| Source | Access | Sections |
|---|---|---|
| Iyengar & Lepper 2000 | Relevant sections read | Study 1; parts of Studies 2 and 3 |
| Scheibehenne, Greifeneder & Todd 2010 | Relevant sections read | Preconditions, results, and discussion |
| Chernev, Böckenholt & Goodman 2015 | Relevant sections read | Moderators, results, publication bias, and discussion |
| Chernev 2003 | Relevant sections read | Experiments 1 to 4 |
| Simonsohn, Nelson & Simmons 2014 | Relevant sections read | Abstract and choice overload section |
| Long, Sun, Dai, Zhang et al. 2025 | Relevant sections read | Introduction, design, and results (accepted manuscript) |
| Moser et al. 2017 | Relevant sections read | Sections on choice satisfaction |
| Lindkvist & Luke 2022 | Relevant sections read | Abstract, part of the method, and discussion |
| Proctor & Schneider 2018 | Relevant sections read | Pages 1283 to 1288 |
| Greifeneder, Scheibehenne & Kleber 2010 | Full text read | |
| Scheibehenne 2008, The effect of having too much choice (doctoral thesis, Humboldt-Universität zu Berlin) | Relevant sections read | Chapter II jam study, pages 41 to 47; Table 2, page 90 |
| Hick 1952 | Abstract only | |
| Joachims et al. 2007, ACM Transactions on Information Systems 25(2) | Relevant sections read | Section 3 (study), section 4, sections 5.1 to 5.2, and section 6 |

Use the URLs in the fact sheet. The Joachims URL (https://www.cs.cornell.edu/people/tj/publications/joachims_etal_07a.pdf) comes from `research/serial-position.md`. `verifiedOn: 2026-12-22`.

## 7. Shared code changes

```ts
export interface Demo {
  durationMs: number;
  imageLabel: string;
  note: string;
  cause: { label: string; min: number; max: number; step: number; initial: number;
           format(v: number): string;   // visible: "2.0 s" | "4"
           speak(v: number): string };  // aria-valuetext: "2.0 seconds" | "1 difference"
  stills: { t: number; value: number; caption: string }[];
  describe(value: number): string;
  onChange(value: number): { showAt: number; playFrom: number };
  svg(t: number, value: number): string; // pure; replaces mount()
}

// src/demos/index.ts: keys are entry ids
export const demos: Record<string, () => Promise<Demo>>;
```

- **`onChange`:** response time returns `{ showAt: 4500, playFrom: 800 }`. This demo returns `S(n)` for both. The player uses `durationMs` as `showAt` with reduced motion.
- **`svg` replaces `mount`:** the stills need a string at build time, and `destroy` is never called. The player sets `stage.innerHTML = demo.svg(t, value)`.
- **Remove from the player and components:** `unit`, `toFixed(1)` on the cause value, `REPLAY_FROM_MS`, and the fixed labels. The timeline keeps its seconds text.
- **Components:** `DemoPlayer` takes `id` and `demo`, and writes `data-demo={id}`. `Stills` takes `demo`. `Note` takes `text`. `[problem].astro` loads `demos[entry.id]` and throws if it is missing. The client script loads through the same registry, so each page fetches only its own demo.

**Order of work:** refactor with the first entry's drawings and behavior unchanged, then the schema, the new demo, the page, and the tests.

## 8. Edge cases and tests

- **Purity:** shuffled `(t, value)` pairs give identical strings.
- **Data:** no ties in any column, orders match section 2, and there are four different first drills.
- **Same drills:** every frame contains all six names exactly once in the app group.
- **Boundaries for each k ≤ n:**
  - at S(k)-1 the old header shows, and at S(k) the new one
  - rows are still at S(k)+200 and settled at S(k)+700
  - the count is k-1 at S(k)+699 and k at S(k)+700
- **One cause:** for t < S(k+1), the drawing is the same for every n ≥ k. After S(n)+1300, it matches t = 5000.
- **Trace matches list:** at mid-move, each line's position equals its row's position.
- **n = 1:** one column, one dot, "1 of 6".
- **Color:** blue appears only on the header and column labels.
- **Copy:** `describe` and captions never contain "stall", "overwhelm", "too many", "confus" or "give up". `speak(1)` is "1 difference".
- **Schema:** `Relevant sections read` without `sections` fails.
- **Browser:** run the shared tests for both entries. Change the home page count from 1 to 2. Add one test that a slider change to 3 shows t = 2600, then plays from there.
- **First entry:** its SVG strings match those from before the refactor.

## 9. Follow-ups

- **DESIGN.md:** update the choice row (cause, and "Mixed" as the final rating) and the `Demo` interface in section 8.
- **Before publishing (doesn't block the prototype):**
  - Find out what the 2016 corrigendum to the 2015 review corrects.
  - Read Greifeneder et al. 2010, because it is the closest test of this cause.
  - Read the German supermarket dissertation, or cut that sentence.
