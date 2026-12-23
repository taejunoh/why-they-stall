# "They didn't notice the change": build spec

Build this after `they-forget-between-screens.md`. It reuses `src/demos/draw.ts` and `src/demos/lanes.ts` from section 7 of that spec.

## 1. Decision

**The slider changes one thing: how long the screen is blank before the new version appears.** It has three positions: none, 0.1 s and 0.5 s. The pickup time always changes from 5 pm to 3 pm, once, at the 2-second mark.

With no blank, one row of six changes. With either blank, all six rows vanish, and only one comes back different. The trace counts what the drawing does, not what the viewer sees.

**Choices made here, within the approved decisions**
- **Everything inside the frame disappears**, including the app name and screen title. The study behind the 0.5 s position hid the page content the same way. The frame and "Fictional app" stay.
- **All six lanes look the same after a blank.** Marking the changed row in the trace would give away the difference that the blank hides. The description and captions name it instead.
- **Blue marks only the blank:** its label and a bar as long as the blank. The marks, lines and count are ink or gray.
- **The mark ends where the blank starts,** so the gap for 0.1 s stays visible.

**Rating: Strong. Tested in interfaces.** The rating covers the disruption claim. "Tested in interfaces" rests on a student paper, one phone study we know second hand, and a tablet study. The page says so.

## 2. Data (all invented)

| Row | Name | Before | After |
|---|---|---|---|
| 1 | Tool | Cordless drill | same |
| 2 | Pickup day | Thursday | same |
| 3 | **Pickup time** | **5 pm** | **3 pm** |
| 4 | Shelf | B4 | same |
| 5 | Deposit | $35 | same |
| 6 | Return by | Monday | same |

The tool, day, time and shelf match the first entry. The deposit matches "They forget between screens".

`BLANKS_MS = [0, 100, 500]`, chosen by slider position.

| Position | Closest evidence |
|---|---|
| None | "Instant" in Head 2015: the right element clicked in 75.22% of trials |
| 0.1 s | Between tested conditions. Rensink 1997 used 0.08 s blanks, but they repeated, with photos |
| 0.5 s | "Flicker" in Head 2015: 16.89% of trials |

Don't put these percentages in the demo.

## 3. Demo

```ts
cause = { label: 'Blank before the new screen', min: 0, max: 2, step: 1, initial: 2,
          format: (v) => ['None', '0.1 s', '0.5 s'][v],
          speak: (v) => ['No blank', '0.1 seconds', '0.5 seconds'][v] }
durationMs = 5000
onChange = () => ({ showAt: 5000, playFrom: 0 })
```

`position = clamp(round(value), 0, 2)`, `blank = BLANKS_MS[position]` and `CHANGE_MS = 2000`.

| Time | App | Trace |
|---|---|---|
| 0 to 1999 | Pickup details, 5 pm. Still | Six lines grow. Count "0 of 6" |
| 2000, no blank | 3 pm replaces 5 pm in the same frame | One mark, on Pickup time. "No blank". Count "1 of 6". All six lines continue |
| 2000, with a blank | Content removed, plain white frame | Six marks. Blank label. Count "6 of 6". Lines stop, and the blue bar grows |
| 2000 + blank | Content returns with 3 pm | Lines resume. The blue bar stops |
| 4000 to 5000 | Static | Static |

- **Blank interval:** `2000 <= t < 2000 + blank`. At exactly 2000 + blank, the new content shows.
- **No easing anywhere.** The change is one instant, and that instant is the cause.
- **While dragging the slider:** show t = 5000. The app is identical there at every position, so dragging never blanks the screen. The replay starts from 0, which gives 2 seconds of stillness before the change.

### Geometry (viewBox 320 × 452)

I rendered this at 344 px and 360 px wide, at all three positions. No text overlaps or leaves the drawing.

**App**
- Frame, header, rules and rows: exactly as in the shared `phone` and `screen`.
- Screen title: "Pickup details". No step label.
- Values end at (254, 18.5) in each row, 14 px, regular weight, ink. The new time gets no bold and no color.
- Blank: `phone('')`, which draws the label and the white frame only.

**Trace**
- "Rows that vanished or changed": (10, 288), 13 px. Count ends at (300, 288), 17 px bold.
- Lanes, names (ink), lines and time labels: exactly as in the shared `lanes`. The change is at x 200.
- Mark: 4 × 12 ink rect from x 196 to 200.
- Blank label: y 314, 13 px bold, blue, centered on the blank: x 200, 202.5 or 212.5. Text: "No blank", "0.1 s blank" or "0.5 s blank". Appears at t = 2000 at its final position.
- Blank bar: y 321.5, 4 px blue line from x 200 to `laneX(min(t, 2000 + blank))`. That is 5 units long for 0.1 s and 25 for 0.5 s. No bar for "None".

**Lane data**

```ts
const lane = (row) => ({
  name: row.name,
  spans: blank
    ? [{ from: 0, to: CHANGE_MS, kind: 'shown' }, { from: CHANGE_MS + blank, to: Infinity, kind: 'shown' }]
    : [{ from: 0, to: Infinity, kind: 'shown' }],
  marks: blank || row.name === 'Pickup time' ? [CHANGE_MS] : [],
});
```

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 5000 | 0 | No blank. The pickup time changes from 5 pm to 3 pm, and the other five rows stay still. |
| 2300 | 2 | A 0.5-second blank. All six rows vanish at the same moment. |
| 5000 | 2 | All six rows are back, and pickup is now 3 pm. Nothing on the screen says which row is different. |

**`describe`**
- **0:** "The pickup time changes from 5 pm to 3 pm while the other five rows stay still. One row of six changes."
- **1:** "The screen goes blank for 0.1 seconds, then returns with the pickup time changed from 5 pm to 3 pm. All six rows vanish, and only that one comes back different."
- **2:** "The screen goes blank for 0.5 seconds, then returns with the pickup time changed from 5 pm to 3 pm. All six rows vanish, and only that one comes back different."

**Image label:** "Fictional pickup screen above a chart of when each of its six rows vanishes or changes"

**Note:** "Illustration, not evidence. We invented the screen and the change. You may see it easily, because we told you where to look. The marks show what the drawing does, not what people notice. The settings with no blank and with 0.5 seconds are like two conditions in the web study below. The 0.1-second setting falls between them, and we found no interface test of it. The blank is white and happens once each time the demo plays."

## 5. Page copy (draft)

Slug `they-didnt-notice-the-change`, status `draft`.

**They didn't notice the change**
Change blindness

A change is easy to miss when the screen goes blank at the same moment.

**Why it happens**
When one row changes and everything else stays still, that row is the only thing that moves. Movement tends to draw attention.

When the screen goes blank, every row vanishes and comes back. Nothing about that moment points to the row that is different. To find it, people have to compare the new screen with what they remember of the old one.

Missing a change does not prove that people never took in the old screen. They may simply not have compared the two.

**What to do**
1. Update the value in place, and keep everything else still.
2. If the screen must reload, say what changed in words: "Pickup moved from 5 pm to 3 pm."
3. Put that message next to the new value.
4. If the change could cost people something, such as a missed pickup, ask them to confirm it.

These steps follow from the cause. We found no controlled study showing that an animation or a highlight fixes this in ordinary app screens.

**Example (fictional app)**
*Before:* The pickup screen reloads and is blank for half a second. It comes back with 3 pm where it said 5 pm. Nothing says so.

*After:* The screen stays in place and only the time changes. The line below it says "Pickup moved from 5 pm to 3 pm."

The new time is the same in both. This is an example, not a measured result.

**Evidence: Strong. Tested in interfaces.**
In a 2015 web study, 122 people looked at mock shop pages and had 5 seconds to click what had changed. They clicked the right element in 75.22% of trials when it changed in place, and in 16.89% when the page was hidden for half a second. This is a master's paper without peer review. People had practiced the task, so they knew a change was coming.

The effect is well established in lab studies. In a 1997 study with photos, people found changes in 0.9 seconds on average. With an 80-millisecond blank between the versions, repeated over and over, changes to less important details took 10.9 seconds. An app screen usually changes once, so those times do not carry over.

For phones, we know one 2012 study only through two later papers. It reports that people caught 93% of icon changes with no disruption, but 21% when the screen changed orientation.

A blank is not the only cause, and changing in place is not a guarantee. In a 1999 photo study, a few small shapes that flashed up elsewhere were often enough to hide a change to a less important part of the picture. In a 2018 tablet study, people missed 42% of instant changes while they were moving the tablet.

*Common misquote:* "Every page reload hides what changed." In the 2015 study, people clicked the right element in 69.96% of trials after a normal page reload. That was not reliably different from changing it in place. The paper's own discussion calls the two different, but its accuracy test does not support that. The pages were small, so a slow reload with a long blank could be another matter.

**When not to use this**
- "Do not announce every change. If nobody needs to act on it, a quiet update in place is enough. When people open a completely different screen, there is no old version to compare."
- "Never use a blank, a reload, or a quiet update to hide a change that costs people something, such as a higher price or a new default. Say what changed before they agree to it."

**Check your app**
When something people rely on changes, does the rest of the screen stay still, or does the screen say in words what changed?

### Where the numbers come from

| Claim | Fact sheet section | Also checked in the paper text |
|---|---|---|
| 122 people, 5 seconds, 75.22%, 16.89%, 69.96% | 4 | Yes |
| Practice before the trials | Not in the sheet | Yes, Head, Procedure |
| Reload and instant not reliably different; the discussion disagrees | 4 | Yes, results 2.1 and discussion 1.1 |
| Small pages (307 KB) | 4 | Yes |
| 0.9 and 10.9 seconds, 80 ms | 1 | Yes |
| 93% and 21% on phones | 4 | Yes, in Brock 2018. Head 2015 also gives the 93% |
| 42% missed while moving | 4 | Yes |
| Movement draws attention | Not in the sheet | Yes, Brock's background section, citing another paper |
| Small shapes hid changes to less important parts | 1 | Yes, authors' draft |
| A miss does not prove the view was not stored | 1 | Yes |
| No study of animation or highlights | 4 | Not applicable |

## 6. Frontmatter

```yaml
title: "They didn't notice the change"
principle: "Change blindness"
summary: "A change is easy to miss when the screen goes blank at the same moment."
status: draft
rating: Strong
scope: Tested in interfaces
limits: # the two paragraphs under "When not to use this"
check: "When something people rely on changes, does the rest of the screen stay still, or does the screen say in words what changed?"
sources:
  - citation: "Head 2015, master's paper, University of North Carolina at Chapel Hill (not peer-reviewed)"
    url: "https://cdr.lib.unc.edu/downloads/0p096b65j"
    access: Relevant sections read
    sections: "Literature review to conclusion, pages 6 to 35"
  - citation: "Rensink, O'Regan & Clark 1997"
    url: "https://www.cs.ubc.ca/~rensink/publications/download/PsychSci97-RR.pdf"
    access: Full text read
  - citation: "Brock, Quigley & Kristensson 2018"
    url: "https://research-repository.st-andrews.ac.uk/handle/10023/13179"
    access: Relevant sections read
    sections: "Abstract to discussion"
  - citation: "O'Regan, Rensink & Clark 1999 (authors' draft and supplement, not the printed version)"
    url: "https://kevin-oregan.net/assets/Mudsplash/Nature_text/mudtext.html"
    access: Full text read
  - citation: "Simons & Rensink 2005"
    url: "https://www.cs.ubc.ca/~rensink/publications/download/S&R-TICS-05a.pdf"
    access: Relevant sections read
    sections: "Pages 17 to 20"
  - citation: "Davies & Beeharee 2012"
    access: Secondary account only
verifiedOn: 2026-12-22
```

6 sources. No schema change.

## 7. Flash safety

**The rule (WCAG 2.3.1):** nothing flashes more than three times in one second, unless the flashing area is small enough. We use 21,824 px² as the limit, which is 25% of a 341 × 256 px block.

**Playback is safe by count.** It blanks once and doesn't loop. A slider change can start another blank only after a 400 ms wait plus 2 seconds of stillness.

**Scrubbing is safe by area.** Someone can drag the timeline back and forth across the blank faster than three times a second, so only the area protects them. I measured it in my render at 360 px, the widest the drawing gets:

| What changes | Area |
|---|---|
| Content to blank | 7,408 px² |
| Blank to new content | 6,447 px² |
| Everything that differs between any two timeline stops, at any slider position | 11,291 px² |
| Limit | 21,824 px² |

The third row is the one that matters. It is an upper bound for any order of scrubbing and dragging. It is about half the limit, so there is room for small text edits but not for a dark or filled button.

**Drawing rules**
- The blank is the frame's own `#ffffff`. Never use gray, black or a loading skeleton.
- Every filled rect in the app is `#ffffff`.
- No red anywhere.
- No loop, and no fade in or out.

## 8. Edge cases and tests

**Unit (`tests/unit/change.test.ts`)**
- **Purity:** shuffled `(t, value)` pairs give identical strings.
- **Boundaries, for blank b:** old content at 1999. Blank from 2000 to 1999 + b, if b > 0. New content at 2000 + b.
- **Count:** "0 of 6" at 1999. At 2000, "1 of 6" for position 0 and "6 of 6" for positions 1 and 2.
- **One change:** the before and after screens differ only in the Pickup time row.
- **One cause:** for t < 2000, the whole drawing is the same at every position. For t >= 2500, the app group is.
- **Dragging:** the app group at `onChange(v).showAt` is the same for every v, and it is never blank.
- **Trace matches the app:** at every 25 ms, a lane has a line reaching `laneX(t)` exactly when its row is on the screen (0 < t <= 4000, excluding the instants 2000 and 2000 + b).
- **Same lanes:** with a blank, all six lanes are identical apart from name and height.
- **One blank per play:** stepping every 10 ms from 0 to 5000, content disappears once for positions 1 and 2, and never for position 0.
- **Fills:** at every t and position, every rect in the app group is `#ffffff`, and the blank screen contains no elements inside the frame.
- **Color:** blue appears only on the blank label and bar. The only colors anywhere are `#17201c`, `#55605a`, `#d5dad7`, `#1746c7` and `#ffffff`.
- **Copy:** `describe` and captions never contain "miss", "notice", "blind", "%" or "gaze".

**Browser: flash area.** Run it for this entry and for `/they-forget-between-screens`.

1. Open the page at 1200 px wide, device scale 1. Check that the drawing is 360 px wide.
2. For every slider position, set the slider, then set the timeline to every 100 ms stop. Use real `input` events. The timeline event cancels the pending replay.
3. Take a screenshot of `[data-stage]` at each stop.
4. For each pixel, keep the lowest and highest relative luminance across all screenshots.
5. Count pixels where the lowest is below 0.80 and the difference is at least 0.10. Expect fewer than 21,824.

One pixel's range across all frames covers every possible order, so there is no need to simulate dragging. This is about 150 screenshots here and 280 for the other entry. Give the test a 60-second timeout.

**Browser: dragging.** Send 20 quick `input` events that cycle through the three positions. After each one, `data-t` is 5000 and the stage contains "3 pm".

**Browser: shared tests.** Add this to `ENTRIES`:

```ts
{
  url: '/they-didnt-notice-the-change',
  title: "They didn't notice the change",
  evidence: 'Evidence: Strong. Tested in interfaces.',
  sources: 6,
  quoted: '"Pickup moved from 5 pm to 3 pm."',
  slider: 'Blank before the new screen',
  duration: '5000',
  keys: { initial: '0.5 seconds', left: '0.1 seconds', home: 'No blank', end: '0.5 seconds',
          announced: 'The screen goes blank for 0.5 seconds' },
  change: { value: '1', showAt: 5000, state: 'ended', playFrom: 0 },
  announce: { value: '0', described: 'the other five rows stay still',
              announced: 'One row of six changes.' },
}
```

**Edge cases that need no code**
- **A slow device can skip the 0.1 s blank.** At 60 frames per second it lasts about 6 frames. If one frame takes longer than 0.1 s, the viewer sees an in-place change, while the trace still shows the blank. The timeline has a stop at 2000, so the blank can always be found by hand.
- **Reduced motion:** the player rests at 5000 and shows the stills. Playback, with its single blank, runs only on request.

## 9. Files and follow-ups

- **Files:** `src/demos/change/{frame,render,index}.ts`, and in `src/demos/index.ts`:

```ts
'they-didnt-notice-the-change': () => import('./change').then((m) => m.change),
```

- **Order of work:** frame and unit tests, render, page, then the shared, dragging and flash tests. Don't merge without the flash test.
- **DESIGN.md:** the change blindness row, as already listed in `six-entries.md`.
- **Before publishing (doesn't block the build):** find a readable copy of Davies & Beeharee 2012, or keep the "only through two later papers" sentence.
