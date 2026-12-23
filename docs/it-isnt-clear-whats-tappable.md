# "It isn't clear what's tappable": build spec

## 1. Decision

**The slider changes one thing: the edge around the control.** It has three positions: None, Outline and Fill. The words, their size, their color and their place never change.

- **Rating:** Thin. Tested in interfaces. One study varied this cause directly.
- **App:** a loan screen with five short lines in one text style. "Renewal" is the control. The other four are plain text.
- **Trace:** three facts: the edge, the control's name, and "Plain lines that look the same as the control". The count is 4, 0 and 0. It describes the screen, not a person.
- **No playback.** Nothing happens over time. The slider is the only control.

**Choices made here, within the approved decisions**
- **Two lines are added to the trace:** the edge, in blue, and the control's name. Without the first, the lower half never names the cause. The second is how the trace names the control at every position.
- **The fill is a light blue made from the accent color.** The study's fill was gray. Blue marks the cause on this site, and ink text stays readable on it.
- **The control is the fourth of five lines,** so that being last doesn't give it away.
- **All five lines are indented by 14 units,** so an edge fits around one of them without moving any text.

## 2. Data (all invented)

| Line | Text | Control |
|---|---|---|
| 1 | Cordless drill | no |
| 2 | Spare battery | no |
| 3 | Front desk | no |
| 4 | **Renewal** | **yes** |
| 5 | Late fees | no |

| Value | Slider name | Edge drawn | Plain lines that look the same |
|---|---|---|---|
| 0 | None | none | 4 |
| 1 | Outline | 2 px blue line | 0 |
| 2 | Fill | light blue area, no line | 0 |

The three positions match styles 1, 2 and 3 without shadow in Lücken 2015: text only, outline only, and fill only. Don't add shadow, 3D or a scale of "flatness".

Every line is a noun. Don't add values such as "$2 a day" to the plain lines, because a line without one would then stand out.

## 3. Demo

Folder `src/demos/tappable/`, export `tappable`. Registry key: `it-isnt-clear-whats-tappable`.

```ts
durationMs: 0
cause: {
  label: 'Edge around the control', min: 0, max: 2, step: 1, initial: 0,
  format: (v) => ['None', 'Outline', 'Fill'][v],
  speak: (v) => ['No edge', 'Outline', 'Fill'][v],
}
onChange: () => ({ showAt: 0, playFrom: 0 })
```

`v = clamp(round(value), 0, 2)`, also inside `format`, `speak` and `describe`. `svg` ignores `t`. There is no timeline, so there is no timeline table.

### Geometry (viewBox 320 × 366)

**App**
- `phone(screen('Your loan', '', []) + lines)`, from `src/demos/draw.ts`.
- Lines: x 80, y 112, 145, 178, 211 and 244. 15 px, regular weight, ink. Each is `<g data-line="name">`.
- Edge, drawn before the text: `<rect data-part="edge">`, x 66, y 191, 82 × 30, radius 8. "Renewal" is 55.3 wide, so about 13 units are left on each side.

| Position | Rect |
|---|---|
| None | not drawn |
| Outline | fill `#ffffff`, stroke `#1746c7`, 2 px |
| Fill | fill `#1746c7` with `fill-opacity="0.3"`, no stroke |

On white, the fill comes out as `#b9c8ee`. Ink text on it has a contrast of 9.9:1. The fill itself has 1.7:1 against white. WCAG 1.4.11 doesn't require more here, because the control has visible text.

**Trace** (labels start at x 10, 13 px, ink; values end at x 300, 17 px bold)

| Line | y | Value |
|---|---|---|
| Edge around the control | 288 | None, Outline or Fill, **blue** |
| The control | 321 | Renewal, ink |
| Plain lines that look the same as the control | 354 | 4, 0 or 0, ink |

Hairlines at y 300 and 333, from x 10 to 300. The longest label is 251 wide, which leaves 29 units before the number.

Work out the count from the data: the number of plain lines whose edge matches the control's. Don't type it in.

**Blue** (`#1746c7`) marks only the edge and its name in the trace.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 0 | 0 | No edge. Renewal is the control, and four plain lines look the same. |
| 0 | 1 | An outline. The words have not changed, and no plain line looks the same. |
| 0 | 2 | A light fill, with no outline. Again, no plain line looks the same. |

**`describe`**
- **0:** Renewal is the control. It has no edge, so all four plain lines look the same as it does.
- **1:** Renewal is the control. It has an outline, and none of the four plain lines looks the same.
- **2:** Renewal is the control. It has a light fill, and none of the four plain lines looks the same.

**Image label:** "Fictional loan screen with five short lines, above a list naming the control and counting the plain lines that look the same"

**Note:** "Illustration, not evidence. We invented the screen, its five lines, and which one is the control. The count describes the screen, not what anyone notices or does. In the main study below, people used a mouse on mock shop pages with two buttons on each. This is one phone screen with one control. We use blue to point out the edge. The study used a black outline and a gray fill."

## 5. Page (MDX, ready to use)

File `src/content/problems/it-isnt-clear-whats-tappable.mdx`. The frontmatter is at the top. `[problem].astro` and `EntryCopy.astro` add the demo, limits, check and sources in the usual order.

`````mdx
---
title: "It isn't clear what's tappable"
principle: "Signifiers"
summary: "A control with no outline or fill can look like plain text. In one online study, buttons like that were chosen least and took longest."
status: draft
rating: Thin
scope: Tested in interfaces
limits:
  - "Do not put an outline around everything. If plain text has one too, the outline no longer sets a control apart. A list where every row is a link, like this site's home page, may not need an outline. We found no study that tested one."
  - "Never make a choice look like plain text to hide it, such as a filled Accept button beside a Decline that looks like part of a sentence. Do not make an ad look like one of your own controls."
check: "Without trying anything, can you point to every control on the screen, and does any plain text look the same as one of them?"
sources:
  - citation: "Lücken, Bruder & Steinicke 2015 (in German)"
    url: "https://dl.gi.de/handle/20.500.12116/7879"
    access: Full text read
  - citation: "Moran 2017, Nielsen Norman Group (not peer-reviewed)"
    url: "https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/"
    access: Full text read
  - citation: "Urbano, Guerreiro & Nicolau 2020 (author copy)"
    url: "http://web.tecnico.ulisboa.pt/hugo.nicolau/publications/2020/Urbano-BIT-2020.pdf"
    access: Full text read
  - citation: "Swearngin & Li 2019"
    url: "https://arxiv.org/pdf/1902.11247"
    access: Full text read
  - citation: "Spiliotopoulos, Rigou & Sirmakessis 2018"
    url: "https://doi.org/10.3390/mti2020031"
    access: Abstract only
  - citation: "Norman 2008"
    url: "https://jnd.org/signifiers-not-affordances/"
    access: Full text read
  - citation: "W3C, Understanding WCAG 2.2, success criterion 1.4.11, Non-text Contrast"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"
    access: Relevant sections read
    sections: "Boundaries and examples"
verifiedOn: 2026-12-22
---

## Why it happens

A signifier is any cue that people can perceive and use to work out what something is for. The design writer Don Norman proposed the word for this in 2008. An outline around a word is one such cue.

Take the outline away and the control still works. But if it has the same type, size, and color as the text around it, nothing in its look says that it is a control. People are left with its words, its position, or trying it.

## What to do

1. Give each control something that no plain text on that screen has. An outline or a light fill is enough.
2. Keep that look off anything that does nothing.
3. Use the same look for the same kind of control on every screen.

Step 1 follows from the one study that tested this directly. The other two are our judgment.

## Example (fictional app)

*Before:* A loan screen lists five short lines in one text style. "Renewal" opens a new screen. The other four do nothing, and they look the same.

*After:* "Renewal" has an outline. Its text, size, and color are the same as before, and the other four lines have not changed.

This is an example, not a measured result.

## Evidence: {frontmatter.rating}. {frontmatter.scope}.

One study tested this cause directly. In 2015, 332 people clicked through 18 mock shop pages online. Each page showed two buttons, with their styles picked at random. Buttons that were only text, with no outline or fill, were clicked least often and took the longest. The difference in time was reliable against each of the other five styles.

Those five did not differ reliably from each other in time. They included a plain outline, a plain gray fill, and a 3D look. Adding a shadow made no reliable difference either.

The study has clear limits:

- "Least often" means against the other button on the page. The paper reports no test for how often each style was clicked.
- The times cover only the button people chose.
- People used a mouse on web pages, not a finger on a phone.
- It is a four-page paper, and we found no repeat of it.

Other studies point the same way, but they changed several things at once, so they cannot say that the outline was the reason. In a 2017 test by a consulting firm, 71 people took 22% longer on average to find where to click when the cues were weak. On 3 of the 9 pages, though, people's gaze followed nearly the same pattern either way. Those pages had little on them, a familiar layout, and targets that stood out. In a 2020 study, 40 people were asked to click everything that looked clickable. With a flat design instead of a realistic one, errors rose from 6% to 11% for younger adults and from 10% to 25% for older adults.

Not every study finds a cost. A 2018 study reported no effect of flat design on recognizing icons, or on time or errors with them. We have read only its abstract.

People do misjudge what is tappable. In a 2019 study, workers looked at screenshots of Android apps and labeled 20,174 elements. Of the elements that were not clickable, 39% got the label "tappable". Of the clickable ones, 10% got "not tappable". This shows how screens look to people, not what they do when using them.

The web accessibility guidelines do not require a visible boundary when a control's text or position already identifies it. They still encourage one.

*Common misquote:* "Flat design makes people 22% slower." That number is from the 2017 test. It covers only the time spent looking for where to click, on nine pairs of pages where several cues were weakened together. The article itself says the slowdown for a whole task would often be smaller.
`````

### Where the claims come from (fact sheet `research/clickability.md`)

| Claim | Section | Also checked in the source text |
|---|---|---|
| 332 people, 18 pages, two buttons, random styles, mouse | 2 | Yes |
| Text only: clicked least, slowest; reliable against all five others; no other pair differed; no shadow effect | 2 | Yes |
| No test reported for click counts; times only for the chosen button | 2 | Yes |
| Black outline, gray fill, neither with the other | 2 | Yes, figure 1 |
| No repeat found | 2 | From the sheet's searches, which were not systematic |
| 71 people, 22%, 9 pages, 3 alike and why; smaller for a whole task; several cues changed | 3 | Yes |
| Not peer-reviewed | 3 | From the sheet |
| 40 people; 6 to 11% and 10 to 25% | 3 | Yes, section 4.2. The effect of design was reliable overall; the paper doesn't test each age group alone |
| 2018 study with no effect on icons | 3 | Yes, abstract only |
| 20,174 elements; 39 and 10% | 4 | Yes |
| Norman's term, 2008 | 1 | Yes |
| No boundary required, still encouraged | 5 | Yes |
| Home page list | 9 and `second-batch.md` | Not applicable: no study found |

**Left out on purpose**
- **Click counts and seconds per style:** the paper prints no table, so they were read off a chart.
- **Burmistrov 2015:** the two sets used different pages, and it adds nothing the 2020 study doesn't show.
- **Halverson & Hornof 2004:** it is about link colors, and we couldn't confirm that the copy was authorized.
- **Schneidermeier 2014, Tullis & Siegel 2010 and the icon-shading study:** known only second hand.
- **The two link-underline studies:** underlining is a different cue from an edge.

The 2018 article's own site returned 403 for the full text. Its abstract was read in the OpenAlex index, so its access stays "Abstract only".

## 6. Edge cases and tests

**Unit (`tests/unit/tappable.test.ts`)**
- **Purity:** shuffled values give identical strings.
- **No playback:** `durationMs` is 0, and `svg` gives the same string at every `t`.
- **One cause:** the three drawings differ only in the `edge` rect, the edge name and the count.
- **Same text:** all five lines have the same size, weight, color and x at every value.
- **Count:** 4, 0 and 0, and it equals the number of plain lines that match the control in the data.
- **One edge:** no `edge` rect at 0, one at 1 and 2, and it always sits behind "Renewal".
- **Color:** blue appears only on the edge and its name. The only colors are `#17201c`, `#55605a`, `#d5dad7`, `#1746c7` and `#ffffff`.
- **Copy:** `describe` and captions contain no digits and never "miss", "find", "people", "tap" or "%".
- **Out of range:** values -1 and 3 draw the same as 0 and 2.

**Browser** (add to `ENTRIES`)

```ts
{
  url: '/it-isnt-clear-whats-tappable',
  title: "It isn't clear what's tappable",
  evidence: 'Evidence: Thin. Tested in interfaces.',
  sources: 7,
  quoted: '"Renewal"',
  slider: 'Edge around the control',
  noPlayback: true,
  duration: '0',
  keys: { initial: 'No edge', left: 'No edge', home: 'No edge', end: 'Fill',
          announced: 'It has a light fill' },
  change: { value: '1', still: 1, described: 'It has an outline' },
  announce: { value: '2', described: 'It has a light fill',
              announced: 'none of the four plain lines looks the same' },
}
```

- **Slider stays put:** at 360 px and 1200 px, its top edge is at the same height for all three values.

**Flash area**
- Nothing plays, so only dragging can change the picture. All three positions together change 3,916 px² at 360 px, against a limit of 21,824 px².
- The existing test expects a timeline. To cover this page, let it run without one: use a duration of 0 when there is no `[data-timeline]`, and skip that input event.

```ts
const timeline = root.querySelector<HTMLInputElement>('[data-timeline]');
// ...
duration: Number(timeline?.max ?? 0),
// in the event loop, after querySelector:
if (!input) continue;
```

## 7. Files and follow-ups

- **Files:** `src/demos/tappable/{frame,render,index}.ts`, the MDX file, the unit test, the flash-test edit above, and this line in `src/demos/index.ts`:

```ts
'it-isnt-clear-whats-tappable': () => import('./tappable').then((m) => m.tappable),
```

- **No change** to the player, the `Demo` interface, the schema or the CSS. The site's home list stays as it is.
- **DESIGN.md:** as listed in `second-batch.md`, including the rule that a Thin entry needs at least one study that varied the slider's cause directly.
- **Before publishing (doesn't block the build):** read the 2018 article in full, or keep the "only its abstract" sentence.

## 8. Checked

I built this in a scratch copy of the site with the real font. I looked at the drawing at all three positions and at the whole page at 360 px.

- **Text:** nothing overlaps or leaves the drawing.
- **Browser tests:** every shared test, the slider-position test and the edited flash test passed for this page. They ran in Playwright's headless Chromium, not in installed Chrome.
- **Unit tests:** only the one-cause check and one no-playback check were run. The rest of the list in section 6 is still to be written.
