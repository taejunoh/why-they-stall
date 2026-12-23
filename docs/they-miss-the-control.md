# "They miss the control": build spec

## 1. Decision

**The slider changes one thing: the height of a full-width Reserve button, from 2 to 10 mm.** A sideways bell curve beside it, on the same scale, shows where taps land in a published model. The parts of the curve beyond the button's edges are filled with ink. Those are the misses.

**What the motion shows:** the button shrinks a lot while the curve barely narrows, so more ink appears.

- **Rating:** Strong. Tested in interfaces.
- **Principle line:** "Touch accuracy". Fitts's law appears only under "Common misquote", because it predicts time, not misses.
- **The curve is the only drawn human behavior.** It uses σ² = 0.0154H² + 1.0123 (Yamanaka & Usuba 2020, Experiment 1). No dots, no fingertip, no "95% band".

**Two details added to the approved design**
- **The button moves in steps** through the tested heights and rests at each one. Numbers appear only at rest, so no number is ever shown for an untested height.
- **A row of bars records the model's misses** at each height the button has passed. It adds no new data: each bar equals the ink area above. It shows that equal 2 mm steps do not cost the same. It also keeps the drawing tall enough for the shared "waits until the trace is on screen" test.

## 2. Data

`sigma(H) = sqrt(0.0154 * H * H + 1.0123)`, in mm. The misses are the area of a normal curve, centered on the button, that lies beyond ±H/2.

| Height | σ (mm) | Model misses | Shown as | Misses in the study | Shown as |
|---|---|---|---|---|---|
| 2 mm | 1.036 | 33.45% | 33% | 28.45% | 28% |
| 4 mm | 1.122 | 7.46% | 7% | 6.92% | 7% |
| 6 mm | 1.252 | 1.65% | 2% | 2.73% | 3% |
| 8 mm | 1.413 | 0.46% | 0.5% | 2.09% | 2% |
| 10 mm | 1.598 | 0.17% | 0.2% | 0.21% | 0.2% |

- Both percentage columns are 100 minus the success rates printed in the paper's Figure 3.
- **Rounding:** whole percent from 1% up, one decimal below 1%.
- Compute the model column in code. Store the study column as constants.
- At 8 mm the study's misses are about four times the model's. That is why `describe` always gives both numbers.

```ts
const HEIGHTS = [2, 4, 6, 8, 10];
const pdf = (y: number, s: number) => Math.exp((-y * y) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

/** Share of taps outside the button: 1 minus Simpson's rule over [-h/2, h/2]. */
function missShare(h: number) {
  const s = sigma(h), n = 200, d = h / n;
  let sum = pdf(-h / 2, s) + pdf(h / 2, s);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * pdf(-h / 2 + i * d, s);
  return 1 - (sum * d) / 3;
}

/** Heights visited, starting from the far end of the range. */
const pathTo = (v: number) =>
  v <= 6 ? HEIGHTS.filter((h) => h >= v).reverse() : HEIGHTS.filter((h) => h <= v);
```

| Slider | Path |
|---|---|
| 2 | 10, 8, 6, 4, 2 |
| 4 | 10, 8, 6, 4 |
| 6 | 10, 8, 6 (a tie, so it shrinks) |
| 8 | 2, 4, 6, 8 |
| 10 | 2, 4, 6, 8, 10 |

## 3. Demo

Slug `they-miss-the-control`. Files in `src/demos/touch/` (`frame.ts`, `render.ts`, `index.ts`), exported as `touch`.

```ts
durationMs: 4500,
imageLabel: 'Fictional app button beside a curve of where taps land, above bars of the misses at each height',
cause: {
  label: 'Button height', min: 2, max: 10, step: 2, initial: 4,
  format: (v) => `${v} mm`,
  speak: (v) => `${v} millimeters`,
},
onChange: () => ({ showAt: 4500, playFrom: 0 }),
```

`value` snaps to `clamp(round(value / 2) * 2, 2, 10)`. Step `i` (from 1) starts at `A(i) = 500 + 900 * (i - 1)` and goes from `path[i - 1]` to `path[i]`.

| Time | Button and curve | Numbers and bars |
|---|---|---|
| 0 to 499 | At rest at the start height | Height label; first bar and its percentage |
| A(i) to A(i)+599 | Height eases to the next one. Edges, guides, curve and ink follow it | Height label hidden, no height highlighted |
| A(i)+600 | At rest at `path[i]` | Height label returns; bar `i + 1` appears |
| After the last step | Static | Static |

- **Last change:** 3800 ms for sliders 2 and 10, 2900 for 4 and 8, 2000 for 6.
- **Easing:** `p*p*(3-2*p)` on the height. Compute everything else from the current height. No fades.
- **Dashed start curve:** from the first moment the height differs from the start height, draw the start curve dashed, with the label "Dashed: at 10 mm" (or 2 mm).
- **Dragging** shows the end state for that value. After 400 ms it plays from 0.

### Geometry (viewBox 320 × 440)

Vertical scale: 13 px per mm. Button center `CY = 172`. Current height `H`, top edge `CY - 6.5H`, bottom edge `CY + 6.5H`. All text is 13 px unless noted.

**App**
- "Fictional app, enlarged": centered at (82, 14), secondary.
- Frame, open at the bottom: `M8 266V44a22 22 0 0 1 22-22h104a22 22 0 0 1 22 22V266`, white, 1.5 px secondary.
- "Tool Library": (20, 45), 14 px bold. Hairline at y 55, x 9 to 155. "Cordless drill": (20, 82), 15 px bold.
- Button: x 20, width 124, height 13H, radius 5, white, 2 px blue outline. "Reserve": centered at (82, 177), 15 px bold, ink. The label never scales.

**Curve**
- Baseline: vertical secondary line at x 212, from `CY - 84.5` to `CY + 84.5` (±6.5 mm).
- A point at `y` mm sits at `(212 + 250 * pdf(y, sigma(H)), CY + 13y)`. Keep 250 fixed. The curve must get taller as it narrows so that its area stays the same.
- Sample at most every 0.25 mm. Build three areas that meet exactly at ±H/2: middle `#dfe5e1`, both tails ink. Then a 1.5 px ink outline over the full range.
- Start curve: 1.5 px secondary, dash `3 3`. Its label ends at (312, 272), secondary.
- "Where taps land" ends at (312, 45), ink. "in the model" ends at (312, 61), secondary.

**Height marks (blue)**
- Guides: dashed `2 3`, 1 px, from x 145 to 312 at both button edges.
- Bracket: 2 px vertical line at x 184 between the edges. At rest, leave a gap from `CY - 10` to `CY + 10` for the label, centered at (184, 176.5), bold.

**Bars**
- "Taps that miss the button, in the model": (10, 298).
- Axis: secondary line at y 412, x 10 to 310.
- Column `i` (0 to 4, for 2 to 10 mm) is centered at `x = 40 + 60i`. Bar: 40 wide, `230 * missShare` high, ink. Percentage: centered 7 px above the bar, bold.
- Height labels: y 431, secondary. The current height is blue and bold while at rest. All five labels are always shown.

**Color:** blue only on the button outline, guides, bracket and height labels. Misses are ink.

**Checked:** I rendered every slider position's end state and frames from the steps with the site's font. No text overlapped or left the drawing. At 360 px page width the drawing is 344 px wide, so 13 px text shows at about 14 px.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 0 | 4 | At 10 mm high, almost all of the curve lies on the button. |
| 4500 | 4 | At 4 mm, the curve is only a little narrower. The ink shows the misses: 7% in the model. |
| 4500 | 2 | At 2 mm, a third of the model's taps miss the button. |

The first still uses t = 0 because the button starts there at 10 mm with only one bar recorded.

**`describe(v)`:** "At {v} mm, the model puts {model} of taps outside the button. In the study behind it, {study} missed."

| v | Text |
|---|---|
| 2 | At 2 mm, the model puts 33% of taps outside the button. In the study behind it, 28% missed. |
| 4 | At 4 mm, the model puts 7% of taps outside the button. In the study behind it, 7% missed. |
| 6 | At 6 mm, the model puts 2% of taps outside the button. In the study behind it, 3% missed. |
| 8 | At 8 mm, the model puts 0.5% of taps outside the button. In the study behind it, 2% missed. |
| 10 | At 10 mm, the model puts 0.2% of taps outside the button. In the study behind it, 0.2% missed. |

**Note:** "Illustration, not evidence. We invented the app. The curve is a model fitted to one 2020 study, in which 12 seated students tapped bars with an index finger. We center it on the button and give it a perfectly regular shape. The study tested 2, 4, 6, 8, and 10 mm; other heights appear only while the button moves. Other conditions give other numbers. In a 2006 study of standing people using a thumb, errors stopped falling reliably only from about 9.6 mm."

## 5. Page

`src/content/problems/they-miss-the-control.mdx`

### Frontmatter

```yaml
---
title: "They miss the control"
principle: "Touch accuracy"
summary: "On a touchscreen, the smaller a control is, the more taps land outside it. Taps spread out around the point people aim for, and that spread shrinks much less than the control does."
status: draft
rating: Strong
scope: Tested in interfaces
limits:
  - "Bigger is not always better. Large controls take space and push other things off the screen. In the 2006 thumb study, going from 9.6 to 11.5 mm did not reliably lower errors."
  - "Do not use size against people. A large Accept beside a tiny Decline, or a close button too small to hit, turns misses into choices people did not make."
check: "Is every tappable area at least 44 pt or 48 dp high, and what happens when a tap lands just outside it?"
sources:
  - citation: "Yamanaka & Usuba 2020, Proceedings of the ACM on Human-Computer Interaction 4 (ISS), article 205"
    url: "https://doi.org/10.1145/3427333"
    access: Relevant sections read
    sections: "Abstract; sections 1, 2.1 to 2.3, 5, and 6"
  - citation: "Parhi, Karlson & Bederson 2006, MobileHCI, 203-210"
    url: "https://www.telerik.com/docs/default-source/blogs-docs/parhi-mobilehci06-pdf"
    access: Full text read
  - citation: "Henze, Rukzio & Boll 2011, MobileHCI"
    url: "https://www.uni-ulm.de/fileadmin/website_uni_ulm/iui.inst.100/institut/Papers/Prof_Rukzio/2011/2011_henze_mobilehci2011.pdf"
    access: Full text read
  - citation: "Bi, Li & Zhai 2013, CHI, 1363-1372"
    url: "https://research.google.com/pubs/archive/41645.pdf"
    access: Full text read
  - citation: "Holz & Baudisch 2011, CHI, 2501-2510"
    url: "https://static.siplab.org/papers/chi2011-understanding_touch.pdf"
    access: Relevant sections read
    sections: "Abstract, introduction, parts of the studies, final results, implications, and conclusion"
  - citation: "Fitts 1954, Journal of Experimental Psychology 47:381-391 (1992 reprint)"
    url: "https://www.cs.princeton.edu/courses/archive/fall08/cos436/FittsJEP1954.pdf"
    access: Full text read
  - citation: "MacKenzie 1992, Human-Computer Interaction 7:91-139"
    url: "https://www.yorku.ca/mack/hci1992.html"
    access: Relevant sections read
    sections: "Sections 2, 3.1, 3.2, and 3.4; end of 3.5"
  - citation: "Usuba et al. 2023"
    url: "https://doi.org/10.1145/3626469"
    access: Abstract only
  - citation: "Kasahara, Yamanaka & Miyashita 2026 (preprint)"
    url: "https://arxiv.org/pdf/2603.23865"
    access: Relevant sections read
    sections: "Abstract, introduction, related work, model overview, Experiment 3 results, and part of the discussion"
  - citation: "Apple, Human Interface Guidelines: Accessibility"
    url: "https://developer.apple.com/design/human-interface-guidelines/accessibility"
    access: Relevant sections read
    sections: "Mobility"
  - citation: "Google, Material Design: Accessibility"
    url: "https://m2.material.io/design/usability/accessibility.html"
    access: Relevant sections read
    sections: "Touch targets"
  - citation: "W3C, Understanding WCAG 2.5.5: Target Size (Enhanced)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html"
    access: Relevant sections read
    sections: "Intent and related resources"
verifiedOn: 2026-12-22
---
```

### Body

```mdx
## Why it happens

People aim for a control, but their taps land spread out around it. When the control gets smaller, the spread narrows too, but only a little. More of it ends up outside.

In a 2020 study, people tapped bars from 2 to 10 mm high. By the study's formula, the spread at 2 mm was still about 65% of the spread at 10 mm. The bar itself was 20% as high.

Trying harder only helps so much. A 2013 study treats part of the spread as the limited precision of the finger itself. Another part is a steady offset. People line up the top of the finger with the target, while many screens read the contact area underneath.

## What to do

1. Make the tappable area at least 44 pt high on iOS or 48 dp on Android, even if the visible label is smaller. On the web, the stricter WCAG target size is 44 CSS pixels.
2. Extend the area that responds, not only the drawing. A whole row can be the target.
3. Give the most room to controls people use often and to those where a miss costs something.
4. Plan for the miss. Check what sits next to the control, and make a wrong tap easy to undo.
5. Check the size on a real phone, standing up and using one thumb.

The sizes in step 1 are platform guidance, not research thresholds. We found no study of miss rates for ordinary app buttons in a released product.

## Example (fictional app)

*Before:* Reserve is a thin bar, just tall enough for its label. You tap slightly below it, and nothing happens.

*After:* The bar looks the same, but the area that responds is 48 dp high. The same tap now works, and the button changes to "Reserved."

This is an example, not a measured result.

## Evidence: {frontmatter.rating}. {frontmatter.scope}.

Every study we read that varied the size of small targets found more misses on the smaller ones. How many more depends on the finger, posture, speed, and place on the screen, so no single miss rate fits every app.

- **2020, seated, index finger:** 12 students missed 28% of taps on bars 2 mm high and 0.2% on bars 10 mm high. The demo uses the formula from this experiment. It is off by up to 5 percentage points.
- **2013, index finger:** 12 people missed 29 to 38% of taps on bars 2.4 mm wide and 3 to 6% on bars 7.2 mm wide.
- **2006, standing, one thumb:** 20 people missed 29.9% of taps on 3.8 mm squares and 1.6% on 11.5 mm squares. From 9.6 mm up, the difference was not reliable.
- **2011, a phone game:** In a game that logged 120 million touches, players on four common phones missed more than 40% of circles under 8 mm. They were under time pressure.

*Common misquote:* "Fitts's law says small targets get missed." Fitts's law predicts how long an aimed movement takes when the share of misses stays small and steady. In Fitts's 1954 tapping experiment, people used a stylus and missed about 1% of the time. Where taps land is a separate question.

Another popular claim is that screen edges and corners act as endless targets. That idea comes from the mouse, where the edge stops the pointer. On touchscreens, studies disagree. One found fewer errors with a gap at the edge, and another found more hits when the target touched it.
```

"When not to use this", "Check your app" and "Sources" come from the frontmatter.

### Where the numbers come from

| Claim | Source |
|---|---|
| Formula, 12 people, seated, index finger, 2 to 10 mm | Paper sections 4 and 5; fact sheet 2.3 |
| 28% and 0.2% missed; up to 5 points off | Paper section 5.3.2 and Figure 3 |
| 65% and 20% | Our calculation: 1.036 / 1.598, and 2 / 10 |
| 9.6 mm, 29.9%, 1.6%, 20 people standing | Fact sheet 2.1 |
| 29 to 38%, 3 to 6%, finger precision | Fact sheet 2.2 |
| 120 million, over 40% under 8 mm, time pressure | Fact sheet 2.4 |
| Offset | Fact sheet 2.5 |
| Fitts and "about 1%" (1.2% and 1.3%) | Fact sheet 1 |
| Edges | Fact sheet 4 |
| 44 pt, 48 dp, 44 CSS px | Fact sheet 5 |

## 6. Shared code changes

- `src/demos/index.ts`: `'they-miss-the-control': () => import('./touch').then((m) => m.touch)`.
- No change to the player, the `Demo` interface or the schema.
- The body has a list with bold lead-ins inside Evidence. Global styles already cover `ul`.

`ENTRIES` item for `tests/e2e/site.spec.ts`:

```ts
{
  url: '/they-miss-the-control',
  title: 'They miss the control',
  evidence: 'Evidence: Strong. Tested in interfaces.',
  sources: 12,
  quoted: '"Reserved."',
  slider: 'Button height',
  duration: '4500',
  keys: {
    initial: '4 millimeters', left: '2 millimeters',
    home: '2 millimeters', end: '10 millimeters',
    announced: 'At 10 mm, the model puts 0.2% of taps outside the button.',
  },
  change: { value: '8', showAt: 4500, state: 'ended', playFrom: 0 },
  announce: { value: '2', described: 'At 2 mm', announced: 'In the study behind it, 28% missed.' },
},
```

Rename the test "home lists both entries" to "home lists every entry".

## 7. Edge cases and tests

- **Purity:** shuffled `(t, value)` pairs give identical strings. Round coordinates to 2 decimals.
- **Model against the paper:** `100 * (1 - missShare(h))` is within 0.02 of 66.55, 92.54, 98.35, 99.54 and 99.83. (The paper's formula is rounded, so two values differ by 0.01.)
- **Ink equals misses:** the area of the two tail shapes divided by the area of all three equals `missShare(H)` within 0.003, at every tested height and mid-step.
- **Same total area:** the three shapes add up to the same area at every height, within 0.5%. This catches a curve scaled to a fixed peak.
- **Shared scale:** the button's edges, the guides and the points where the ink starts have the same y at rest and mid-step.
- **Paths:** match the table in section 2. A value of 6 starts from 10.
- **Boundaries for each step:** at `A(i) - 1` the button is still at rest; at `A(i) + 599` the new bar is absent; at `A(i) + 600` it is present and the height label shows a tested height.
- **No untested numbers:** at every `t` in steps of 50, each "mm" label is 2, 4, 6, 8 or 10.
- **Same prefix:** sliders 2, 4 and 6 draw the same frame until their paths differ. So do 8 and 10.
- **Static end:** `t = 4200` and `t = 4500` give the same drawing.
- **No dots:** the SVG has no `<circle>`.
- **Color:** `#1746c7` appears only on the button outline, guides, bracket and height labels.
- **Smallest button:** at 2 mm the button is 26 px high and the 15 px label stays inside it.
- **Smallest bar:** at 10 mm the bar is about 0.4 px high. The percentage carries the value, so never draw a minimum height.
- **Copy:** `describe` matches section 4 for all five values. `describe` and captions never contain "safe", "enough", "fat finger" or "95%".
- **Summary length:** keep it at two lines or more on a wide screen. With one line, the whole drawing fits in 760 px and the shared "waits until the trace is on screen" test fails.

## 8. Before publishing

- `status` stays `draft`: Usuba 2023 is known only from its abstract.
- The Parhi link goes to a third-party copy. Replace it if an author or publisher copy can be opened.
- `DESIGN.md`: update this entry's row, and record the touch curve as the one sourced exception to "no drawn human behavior".
