# "It isn't clear what belongs together": build spec

## 1. Decision

**The slider changes one thing: how close each label sits to its own date.** The gap below a label and the gap above it always add up to 24 units, so moving a label toward one date moves it away from the other. The dates never move.

- **Rating:** Strong. Extended to interfaces. "Strong" covers grouping by relative distance. "Extended" covers forms.
- **Playback:** none (removed 2026-12-22). The drawing shows the labels at the slider's value.
- **While dragging:** the labels follow the slider directly.
- **No invented behavior:** nobody misreads the form, and there is no percentage and no "clear enough" line. The only mark is the point where the gaps are equal.

**Two points that differ from `six-entries.md`**
- **"Small eye-tracking article" became "The article gives no sample size or statistics".** Penzo reports no number of participants, so "small" has no source.
- **No playback.** `six-entries.md` plans one. It was removed on 2026-12-22.

### Keep or remove playback

**Removed on 2026-12-22 by the user's decision.** The entry has no playback: the slider is the only control, and the drawing is always the final state. The criteria below are kept as the record.

Dragging already moves the labels, so playback has to add something that dragging doesn't. **I expect it to be removed.** To decide by looking:

1. Reload the page without touching anything and watch it play once.
2. Then drag slowly from 5 to 19 and back.
3. Watch only the word "Return", between 11 March and 15 March.

**Remove playback if any of these is true:**
- Dragging showed "Return" leaving one date for the other as clearly as playback did.
- You could judge the grouping only during the pauses, so three still positions would do the same job.
- The first frame confused you, because it shows 19 while the slider says 5.

**Keep it** only if, before you touched the slider, playback made you see that the same label changes partner while the dates stay still.

**If you remove it:** set `durationMs: 0`, make `svg` ignore `t` and draw the final state, set each still's `t` to 0, and return `{ showAt: 0, playFrom: 0 }`. `DemoPlayer` then leaves out the `.timeline` block when `durationMs` is 0, and the player skips the button, timeline and autoplay. The `Demo` interface stays the same. Move the note's sentence about judging the labels while they are still to the end, and shorten it to "Judge the spacing after you stop dragging."

## 2. Data (all invented)

| Label | Its own date (below) | Date above |
|---|---|---|
| Collect | 8 March | 4 March (half visible) |
| Renew from | 11 March | 8 March |
| Return | 15 March | 11 March |
| Late after | 18 March (half visible) | 15 March |

- **Both pairings make sense.** Dates run in order either way, so meaning doesn't give the answer away.
- **No letter drops below the line** (no g, j, p, q or y) in any label or date. Otherwise the gap below would look smaller than the equal gap above. Check this before changing any word.
- **No weekdays,** so the dates can't be wrong for a given year.

## 3. Demo

File `src/demos/grouping/`, export `grouping`. Registry key: `it-isnt-clear-what-belongs-together`.

```ts
durationMs: 0
cause: {
  label: "Label's gap to its own date", min: 5, max: 19, step: 1, initial: 5,
  format: (v) => `${v} below, ${24 - v} above`,
  speak: (v) => `${v} units below, ${24 - v} units above`,
}
onChange: () => ({ showAt: 0, playFrom: 0 })
```

`v = clamp(round(value), 5, 19)`. `svg` ignores `t`, and the gap below each label is `v`. The app and the trace both draw from this one number. The two numbers shown are `v` and `24 - v`, so they always add up to 24.

There is no timeline: `durationMs` is 0, so the page has no Play button and no Timeline slider.

### Geometry (viewBox 320 × 452)

One gap unit is one viewBox unit. Capital letters at 15 px are 10 units tall in this font (0.668 em), so each step of 44 is 10 for a date, 10 for a label and 24 for the two gaps.

**App, in drawing order**
1. "Fictional app": centered at (160, 14), 13 px, secondary.
2. Frame: x 50, y 22, 220 × 266, radius 22, white, 1.5 px secondary stroke.
3. Dates `i = 0..4`: (66, `89 + 44i`), 15 px, ink, regular.
4. Labels `i = 0..3`: (66, `89 + 44(i + 1) - 10 - gap`), 15 px, ink, regular.
5. Two white covers: x 60, width 200, at y 66 to 84 and y 260 to 276. They cut the first and last dates in half without `clipPath` ids, which would repeat across the stills.
6. "Tool Library": (66, 45), 14 px bold. Rule at y 55, x 51 to 269.
7. "Pickup form": (66, 75), 15 px bold. Rules at y 84 and y 260, x 51 to 269.
8. "Save": centered at (160, 279), 14 px bold.

Labels and dates share x, size, weight and color. Nothing else is drawn between the rules at 84 and 260. The covers must stay below the labels' highest point, which is cap top 94 at gap 19.

**Trace**

| Item | Position |
|---|---|
| Blue swatch, "Label to its own date", value | Swatch (10 to 26, 307); text (34, 311), 13 px; value ends at (300, 312), 17 px bold, blue |
| Ink swatch, "Label to the date above", value | Swatch (10 to 26, 330); text (34, 334), 13 px; value ends at (300, 335), 17 px bold, ink |
| Scale | `X(g) = 40 + (g - 5) * 240 / 14`; `Y(d) = 416 - (d - 5) * 66 / 14` |
| Line to the date above | (40, 350) to (280, 416), 3 px, ink |
| Line to its own date | (40, 416) to (280, 350), 3 px, blue |
| Equal mark | Hairline at x 160, y 350 to 416 |
| Axis | y 422, x 40 to 280, 1 px secondary |
| Axis text | "5 below", "Equal", "19 below" at x 40, 160, 280, y 440, 13 px, secondary, centered |
| Ink marker | Circle at (`X(gap)`, `Y(24 - gap)`), r 8, white fill, 3 px ink stroke |
| Blue marker | Circle at (`X(gap)`, `Y(gap)`), r 5, blue, drawn last |

- **Both lines are always complete.** Only the markers and numbers move.
- **At 12, the blue marker sits inside the ink ring,** so both stay visible.
- **Blue** (`#1746c7`) marks only the label's gap to its own date, which is what the slider sets. It never appears in the app, because a color difference would be a second grouping cue.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 0 | 5 | 5 below, 19 above. Each label is nearer its own date. |
| 0 | 12 | 12 below, 12 above. The spacing no longer says which date a label belongs to. |
| 0 | 19 | 19 below, 5 above. Each label is nearer the date above. The dates have not moved. |

**`describe`**
- **5 to 11:** "Each label is {v} units from its own date, below it, and {24 - v} from the date above. It is nearer its own date."
- **12:** "Each label is 12 units from the date below and 12 from the date above. The spacing does not say which one it belongs to."
- **13 to 19:** "Each label is {v} units from its own date, below it, and {24 - v} from the date above. It is nearer the date above, which is not its own."

**Image label:** "Fictional app form with labels between dates, above a chart of each label's distance to the date below and the date above"

**Note:** "Illustration, not evidence. We invented the form, the dates, and the gap sizes. The two gaps always add up to 24, so moving a label toward one date moves it away from the other. We mark only the point where the gaps are equal, because we found no tested size that is clear enough for everyone. The list is cut off at both ends, because its first or last line would give the pairing away. In this form, each label belongs to the date below it. The demo does not show how people read a form. Judge the spacing after you stop dragging."

## 5. Page (MDX, ready to use)

File `src/content/problems/it-isnt-clear-what-belongs-together.mdx`. `[problem].astro` and `EntryCopy.astro` add the demo, limits, check and sources in the usual order.

`````mdx
---
title: "It isn't clear what belongs together"
principle: "Proximity"
summary: "People tend to see closer things as a group, so a label should sit clearly nearer its own value than any other."
status: draft
rating: Strong
scope: Extended to interfaces
limits:
  - "Do not rely on spacing alone when there is no room for a clearly larger gap, such as in a dense table. Use another cue, such as a line between rows. Boxes and lines can override spacing, so make sure they group the same things."
  - "Using distance to hide something is manipulation. Do not place a fee, a condition, or a warning far from the choice it affects, or beside something it does not belong to."
check: "With the first and last rows out of view, is each label clearly nearer its own field than the one before it, even without a box or a line?"
sources:
  - citation: "Wertheimer 1923 (abridged English translation, 1938)"
    url: "https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm"
    access: Relevant sections read
    sections: "The whole abridged translation, without its figures"
  - citation: "Kubovy, Holcombe & Wagemans 1998"
    url: "https://lirias.kuleuven.be/retrieve/93542"
    access: Relevant sections read
    sections: "Introduction, model, response errors, Experiment 1 discussion, and general discussion"
  - citation: "Van der Hulst, van Heusden, Wagemans & Moors 2024"
    url: "https://doi.org/10.3758/s13414-023-02770-w"
    access: Relevant sections read
    sections: "Abstract, introduction, method, and opening of the general discussion"
  - citation: "Wagemans et al. 2012"
    url: "https://ruccs.sas.rutgers.edu/images/archive/personal-manish-singh/papers/Wagemans_etal_2012_I.pdf"
    access: Relevant sections read
    sections: "Grouping principles, lattice studies, proximity in contours, and summary table"
  - citation: "Palmer & Rock 1994"
    url: "https://doi.org/10.3758/BF03200760"
    access: Relevant sections read
    sections: "Abstract, introduction, and passages on proximity and connectedness"
  - citation: "Palmer 1992"
    url: "https://doi.org/10.1016/0010-0285(92)90014-s"
    access: Secondary account only
  - citation: "Penzo 2006"
    url: "https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php"
    access: Full text read
  - citation: "Brumby & Zhuang 2015"
    url: "https://discovery.ucl.ac.uk/1499240/1/DuncanBrumby_Visual%20Grouping_paper359final.pdf"
    access: Full text read
verifiedOn: 2026-12-22
---

## Why it happens

Spacing works by comparison. In the demo, a label with 5 units below it and 19 above looks tied to the date below. With 12 on each side, the spacing says nothing. One gap means little until you compare it with the other.

In 1923, Max Wertheimer described this with a row of dots. His two gaps always added up to 22 mm. At 2 and 20 mm, the dots formed clear pairs. At 11 and 11 mm, the row looked even. The demo uses the same idea with labels and dates.

Distance is one cue among several. Things that look alike, a shared box, or a joining line can strengthen it or override it. So can habit: many forms put the label above its field, and that can settle an unclear gap.

## What to do

1. When labels sit above their fields, make the gap above each label clearly larger than the gap below it.
2. Compare the two gaps. Do not check one gap against a fixed number.
3. Scroll until the first and last rows are out of view, then check the rows in the middle.
4. Check again with larger text, labels that wrap, and error messages showing.
5. Connect each label to its field in the code too. Spacing only helps people who can see it.

These steps follow from the cause. We found no study that tested which gaps are clear enough in a form.

## Example (fictional app)

*Before:* On the pickup form, every gap is 12 units. "Return" sits halfway between 11 March and 15 March.

*After:* The gap below each label is 5 units, and the gap above it is 19. "Return" sits just above 15 March. The dates are in the same places, and the form is the same length.

This is an example, not a measured result.

## Evidence: {frontmatter.rating}. {frontmatter.scope}.

The strong part is about seeing: other things being equal, people tend to see nearer things as a group. A 1998 paper looked again at data from 7 people and ran three experiments with 10, 9, and 18 students. How strongly dots grouped depended on how the distances compared, not on their absolute size, within the range it tested. In a 2024 study of 25 students, everyone grouped by closeness, though some were much more sensitive to it than others.

Forms are the extended part. The 1998 study showed dots for 0.3 seconds. A form has words, a reading order, and no time limit. We found no study that counted wrong pairings in forms. In one eye-tracking article, people paired labels correctly even across large gaps, but took longer. Moving from label to field typically took about 500 milliseconds with large, uneven gaps, and about 50 with the label directly above. The article gives no sample size or statistics, and it changed distance, position, and alignment together.

Grouping does not always make people faster. In a test with 36 people, putting boxes around groups of menu items slowed the search when the items were in random order: 4.51 seconds, compared with 3.95 without boxes. That test used boxes, not spacing.

*Common misquote:* "The law of proximity says that close things are seen as a group." Wertheimer described closeness as one factor among several that compete, and showed cases where similarity or direction wins. Later work added shared boxes and joining lines. We know the original study of shared boxes only through a 2012 review.
`````

### Where the claims come from (fact sheet `research/proximity.md`)

| Claim | Section |
|---|---|
| Wertheimer: sum of 22 mm, 2 and 20, 11 and 11, competing factors | 1 |
| 1998: 7 people, then 10, 9 and 18 students, 300 ms, relative distance | 2.1 |
| 2024: 25 students, everyone grouped by closeness, sensitivity varied | 2.2 |
| Shared boxes, joining lines, habit | 3 and 6 |
| Eye-tracking: about 500 and 50 ms, correct pairing, no sample size | 4.1 |
| Menus: 36 people, 4.51 and 3.95 seconds | 4.2 |
| Label and field also linked in code | 6 |

I also checked the 1998, eye-tracking and menu claims against the paper text. The 1923 and 2024 claims rest on the fact sheet, because no copy of either text was saved.

**Left out on purpose:** the fact sheet's calculated grouping percentages (dots, not forms), and Das 2008, Seckler 2014, Niemelä & Saarinen 2000 and Tullis 1983 (abstract only, and none tests this claim).

## 6. Edge cases and tests

**Unit**
- **Purity:** shuffled values give identical strings.
- **No playback:** `durationMs` is 0, and `svg` gives the same string at every `t`.
- **Constant sum:** for every value, read y from the `<text>` elements. For each label, the gap above (`label.y - 10 - previousDate.y`) plus the gap below (`date.y - 10 - label.y`) equals 24.
- **Dates never move:** the five date elements are identical at every value.
- **Path:** the gap equals the value for all 15 values.
- **Trace matches app:** the blue marker's x gives the same gap as the label positions.
- **No extra cues:** labels and dates have the same `x`, `font-size`, `fill` and `font-weight`. No label or date contains g, j, p, q or y.
- **Color:** blue never appears in the app group. In the trace it appears only on the own-date swatch, value, line and marker.
- **Copy:** `describe`, captions and `speak` never contain "wrong", "mistake", "confus", "clear" or "%".
- **Out of range:** values 4 and 20 draw the same as 5 and 19.

**Browser** (add to `ENTRIES`; the home page count follows the list)

| Field | Value |
|---|---|
| `evidence`, `sources`, `quoted` | "Evidence: Strong. Extended to interfaces.", 8, `"Return"` |
| `slider`, `duration` | "Label's gap to its own date", "0" (`noPlayback`) |
| `keys.initial`, `left`, `home` | "5 units below, 19 units above" (the slider starts at its minimum) |
| `keys.end`, `keys.announced` | "19 units below, 5 units above", "It is nearer the date above, which is not its own." |
| `change` | value "12": drawing and text update at once and then stay |
| `announce` | value "12", described "12 units", announced "The spacing does not say which one it belongs to." |

- With `noPlayback`, the shared tests expect no Play button or Timeline, and no redraw without input.
- Rename the home page test, which says "both entries".

## 7. Shared code changes

`DemoPlayer.astro` leaves out the `.timeline` block when `durationMs` is 0. `src/demos/player.ts` then skips the button, timeline and autoplay. Its guard before a replay keeps such a demo from scheduling one, because `playFrom` (0) is not below the duration (0):

```ts
if (!reducedMotion.matches && playFrom < duration) {
  replayTimer = window.setTimeout(() => play(playFrom), REPLAY_DELAY_MS);
}
```

## 8. Checked and still open

Before playback was removed, I built this spec in a scratch copy of the site with the real font and ran it in Chrome.

- **Drawing:** checked by eye at t = 4500 for values 5, 12 and 19, and at t = 0. I checked values 10, 11 and 13 only in a rougher render with another font.
- **Tests:** the path, holds, constant sum, trace match, letters, color and copy checks in section 6 passed. So did every shared browser test for this page, including no overflow and text of at least 12 px at 360 px.
- **Slider:** the value text takes its own line at every value, so the slider doesn't move while you drag.
- **Playback:** removed on 2026-12-22 by the user's decision.

**Before publishing (doesn't block the prototype):** read Palmer 1992, or cut the sentence about shared boxes. Then update the row in `DESIGN.md` section 5 (title, cause and "Extended to interfaces").
