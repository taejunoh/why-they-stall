# "They accept what's preset": build spec

## 1. Decision

**The slider changes one thing: which answer is already selected when the screen opens.** Every time, Save is tapped and no option is.

- **Rating:** Conditional. Tested in interfaces.
- **Result:** the app records "Reminder on", "Reminder off" or nothing.
- **No numbers in the demo.** They go in Evidence, because the size is the unsettled part.
- **No crowd and nobody switching sides.** The studies compared different groups of people.

**Two additions to `six-entries.md`**
- **A blue "Preset answer" line above the three facts.** Without it, the lower half of the drawing never names the cause. The three facts keep their order: option tapped, Save tapped, recorded.
- **No playback** (removed 2026-12-22). The drawing always shows the screen after the tap, and there is no fingertip.

### Keep or remove playback

**Removed on 2026-12-22 by the user's decision.** The entry has no playback: the slider is the only control, and the drawing is always the final state. The criteria below are kept as the record.

This is the weakest case for motion of the six. **I expect it to be removed.** To decide by looking:

1. Look at the three stills (turn on reduced motion). Say in one sentence why the records differ.
2. Turn reduced motion off. Move the slider through all three positions and let each one play.

**Remove playback if any of these is true:**
- Your sentence after step 1 already said that the taps were the same and only the preset differed.
- By the second position, you were waiting for the fingertip to finish.
- You looked only at the last line, "Recorded".

**Keep it** only if seeing the identical tap is what convinced you that the person did nothing different.

**If you remove it:** set `durationMs: 0`, make `svg` ignore `t` and draw the state at 3000, set each still's `t` to 0, and return `{ showAt: 0, playFrom: 0 }`. `DemoPlayer` then leaves out the `.timeline` block when `durationMs` is 0, and the player skips the button, timeline and autoplay. The `Demo` interface stays the same. Without playback the fingertip has no job, so leave it out too. The three facts carry the action.

## 2. Data (all invented)

| Value | Slider name | Selected option | App after Save | Recorded |
|---|---|---|---|---|
| 0 | Don't remind me | Don't remind me | Reminder off | Reminder off |
| 1 | Neither | none | Choose one to save | Nothing |
| 2 | Remind me | Remind me | Reminder on | Reminder on |

The screen always lists "Remind me" first. Only the selected circle changes.

## 3. Demo

File `src/demos/preset/`, export `preset`. Registry key: `they-accept-whats-preset`.

```ts
durationMs: 0
cause: {
  label: 'Preset answer', min: 0, max: 2, step: 1, initial: 2,
  format: (v) => NAMES[v],   // "Don't remind me" | "Neither" | "Remind me"
  speak: (v) => NAMES[v],
}
onChange: () => ({ showAt: 0, playFrom: 0 })
```

`v = clamp(round(value), 0, 2)`, also inside `format` and `speak`.

`svg` ignores `t`. It always draws the preset selected, the result text under Save, and the three facts filled in: option tapped "No", Save tapped "Yes", and what was recorded.

There is no timeline and no fingertip: `durationMs` is 0, so the page has no Play button and no Timeline slider.

### Geometry (viewBox 320 × 422)

**App**
- "Fictional app": centered at (160, 14), 13 px, secondary.
- Frame: x 50, y 22, 220 × 250, radius 22, white, 1.5 px secondary stroke.
- "Tool Library": (66, 45), 14 px bold. Rule at y 55, x 51 to 269.
- "Return reminder": (66, 79), 15 px bold. "The day before a tool is due": (66, 99), 13 px, secondary.
- Options: circles at (75, 127) and (75, 161), r 8. Text at (94, 132) and (94, 166), 15 px.
  - Not selected: white, 1.5 px secondary stroke.
  - Selected: white, 2 px blue stroke, blue dot with r 4.5. The dot means color isn't the only signal.
- Save: x 66, y 192, 188 × 40, radius 8, ink. "Save" centered at (160, 217), 15 px bold, white. No pressed state.
- Result text: centered at (160, 256), 15 px bold, ink. All three results look the same, with no error color.

**Trace** (names start at x 10, 13 px, ink; values end at x 300, bold)

| Line | y | Value style |
|---|---|---|
| Preset answer | 303 | 17 px, blue |
| Option tapped | 336 | 15 px, ink |
| Save tapped | 369 | 15 px, ink |
| Recorded | 402 | 17 px, ink |

Hairlines at y 315, 348 and 381, from x 10 to 300.

**Blue** (`#1746c7`) marks only the selected circle and the "Preset answer" value. At "Neither", only that value is blue.

## 4. Stills, `describe` and note

| t | value | Caption |
|---|---|---|
| 0 | 2 | "Remind me" is preset. One tap on Save records "Reminder on." |
| 0 | 0 | "Don't remind me" is preset. The same tap records "Reminder off." |
| 0 | 1 | Nothing is preset. The same tap records nothing, and the app asks for a choice. |

**`describe`**
- **0:** "Don't remind me" is selected at the start. Save is tapped and no option is, so the app records "Reminder off."
- **1:** Neither option is selected at the start. Save is tapped and no option is, so the app records nothing and asks for a choice.
- **2:** "Remind me" is selected at the start. Save is tapped and no option is, so the app records "Reminder on."

**Image label:** "Fictional app reminder setting above a list of what was tapped and what was recorded"

**Note:** "Illustration, not evidence. We invented the app and the person who skips the options. This shows what happens if someone taps Save without choosing. It does not show how many people do. Asking for a choice when nothing is preset is how we built this app; another app might save a blank answer."

## 5. Page (MDX, ready to use)

File `src/content/problems/they-accept-whats-preset.mdx`. `[problem].astro` and `EntryCopy.astro` add the demo, limits, check and sources in the usual order.

`````mdx
---
title: "They accept what's preset"
principle: "Defaults"
summary: "A preset can change what gets recorded, but by how much varies widely, and recorded is not the same as done."
status: draft
rating: Conditional
scope: Tested in interfaces
limits:
  - "Do not count on a preset to change what people do. It can do little, or backfire. In two experiments published in 2004, the effect could shrink or reverse when people thought about the seller's motive."
  - "A preset that serves you against the person is manipulation. Do not preselect marketing, add-ons, tips, or data sharing. Explaining the preset does not fix this: in seven experiments, telling people how it worked changed how fair it seemed, but not how much it influenced them. In the EU, a pre-ticked box is not valid consent for cookies. This is not legal advice."
check: "For each preset, would most people pick it if you asked, and can they change it in one step?"
sources:
  - citation: "Johnson & Goldstein 2003"
    url: "https://www.dangoldstein.com/papers/DefaultsScience.pdf"
    access: Full text read
  - citation: "Chandrashekar et al. 2023"
    url: "https://open.lnu.se/index.php/metapsychology/article/view/3108"
    access: Relevant sections read
    sections: "Abstract, methods, results, and start of the discussion"
  - citation: "Jachimowicz, Duncan, Weber & Johnson 2019"
    url: "https://elke-u-weber.com/media/2019_behavioralpublicpolicy_jachimowicz.pdf"
    access: Relevant sections read
    sections: "Abstract, introduction, method, results, and discussion; part of the moderator coding skipped"
  - citation: "Maier et al. 2022"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501/"
    access: Relevant sections read
    sections: "Letter text and part of table 1"
  - citation: "Utz et al. 2019"
    url: "https://arxiv.org/pdf/1909.02638"
    access: Relevant sections read
    sections: "Abstract, parts of the method, Experiment 2 results, and section 4.3.3"
  - citation: "Altmann, Falk, Heidhues & Jayaraman 2014"
    url: "https://docs.iza.org/dp8680.pdf"
    access: Relevant sections read
    sections: "Abstract and introduction (working paper)"
  - citation: "Egebark & Ekström 2013"
    url: "https://ifnstorprodsc01.blob.core.windows.net/wfiles/wp/wp975.pdf"
    access: Relevant sections read
    sections: "Abstract and introduction (working paper)"
  - citation: "Güntürkün et al. 2025"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12560092/"
    access: Relevant sections read
    sections: "Abstract, introduction, study 1, methods, and limitations"
  - citation: "Choi, Laibson, Cammarota, Lombardo & Beshears 2024"
    url: "https://bfi.uchicago.edu/wp-content/uploads/2025/08/Beshears.pdf"
    access: Relevant sections read
    sections: "Abstract and introduction"
  - citation: "Steffel, Williams & Pogacar 2016"
    url: "https://doi.org/10.1509/jmr.14.0421"
    access: Relevant sections read
    sections: "Abstract and introduction"
  - citation: "Brown & Krishna 2004"
    url: "https://doi.org/10.1086/425087"
    access: Abstract only
  - citation: "Court of Justice of the European Union 2019, press release on case C-673/17 (Planet49)"
    url: "https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf"
    access: Full text read
verifiedOn: 2026-12-22
---

## Why it happens

If someone taps Save without choosing, the preset becomes the answer. The record looks the same whether they agreed with it, meant to change it, or never noticed it.

Why people keep a preset is only partly understood. A 2003 paper suggests three reasons: it can look like advice, changing it takes effort, and it can feel like what you already have. A 2019 review found larger effects where a preset seemed likely to read as advice or as the current state. It found no clear link with effort, but few of its studies had varied effort.

## What to do

1. Preset the answer most people would pick if you asked them.
2. If you don't know what that is, or if it costs money or shares data, preset nothing and ask.
3. Say what the preset will do, right beside it.
4. Make it as easy to change as to keep, now and later.
5. Do not treat a kept preset as a preference. Record whether the person chose it.

These steps are our judgment, not a tested recipe.

## Example (fictional app)

*Before:* The reminder setting opens with "Don't remind me" selected. You tap Save, and the app records "Reminder off." Nobody asked you.

*After:* The library doesn't know what most people want, so nothing is selected. You tap Save, and the app says "Choose one to save." You tap "Remind me" and save again. Now the record is your answer.

If the library had asked its members and most wanted reminders, presetting "Remind me" would also be fair. This is an example, not a measured result.

## Evidence: {frontmatter.rating}. {frontmatter.scope}.

A 2019 review of 58 comparisons, with 73,675 people, found that people were usually more likely to end up with an option when it was preset than when they had to opt in. In studies with a yes or no outcome, the average rise was 27 percentage points. The results varied widely: 46 clear increases, 10 with no clear effect, and 2 clear decreases. A 2022 reanalysis covered a wider group of design changes that includes presets. After adjusting for missing studies, it called the evidence undecided. It did not test presets alone.

The same question can give different sizes. Both of these online experiments asked people to imagine they had just moved to a new state:

| Agreed to donate organs | Opt-in | Must choose | Opt-out |
|---|---|---|---|
| 2003 study, 161 people | 42% | 79% | 82% |
| 2023 replication, 1,920 people | 62.5% | 69.7% | 73.5% |

In both, asking with nothing preset came out closer to opt-out than to opt-in. The 2023 paper also repeated a second study, about being contacted with health information, and found no preset effect: 61.1% with opt-in and 60.5% with opt-out.

Presets have been tested in live interfaces too. On a German shopping site, 0.16% of visitors who answered one cookie notice accepted every category when none was ticked, compared with 83.55% when all were. On a donation site, the preset amount became the most common gift, but total giving did not change. At a Swedish university, making printers print on both sides by default cut daily paper use by 15%.

What is recorded can be far from what happens. A 2025 study of 24 countries found that switching to opt-out brought no clear average rise in donors after death, though some countries did see one. Across nine natural experiments, enrolling employees in a savings plan automatically raised long-run saving by 0.6% of income.

*Common misquote:* "In opt-out countries, nearly everyone agrees to donate their organs." The 2003 paper does show rates from 86% to almost 100%, but they mostly count people who had not opted out. They are not people who said yes, and they are not donations. The same paper estimated that opt-out countries had about 16% more donors.
`````

### Where the claims come from (fact sheet `research/defaults.md`)

| Claim | Section |
|---|---|
| 42, 79 and 82%; 161 people; three reasons; 86 to almost 100%; about 16% more donors | 1 |
| 2025 study, 24 countries, no clear average rise | 2 |
| Savings: nine natural experiments, 0.6% of income | 3 |
| 58 comparisons, 73,675 people, 27 points, 46, 10 and 2; advice, current state and effort | 4 |
| 2022 reanalysis, evidence undecided | 4 |
| 62.5, 69.7 and 73.5%; 61.1 and 60.5%; cookie notice; donations; printers | 5 |
| Seller's motive; telling people doesn't remove the effect | 6 |
| EU ruling | 7 |

I also checked these against the paper text, except the 2004 seller's motive claim (abstract only, via the fact sheet). The replication's 1,920 people is its total after exclusions, from the paper.

**Left out on purpose:** Arshad 2019 (its correction couldn't be read), the Dutch figures in Jansen 2026 (the printed numbers conflict), Madrian & Shea 2001 (abstract only, and its well-known figures are second-hand), and suggested tips and "reject all" button placement (neither is a preset).

## 6. Edge cases and tests

**Unit**
- **Purity:** shuffled values give identical strings.
- **No playback:** `durationMs` is 0, `svg` gives the same string at every `t`, every fact is shown, and there is no fingertip or ring.
- **One cause:** the three drawings differ only in the option circles, the "Preset answer" value, the result text and the "Recorded" value.
- **Selected circles:** one at values 0 and 2, none at value 1.
- **Color:** blue appears only on the selected circle and the "Preset answer" value.
- **Copy:** `describe` and captions contain no digits and never "lazy", "most", "people" or "%".
- **Out of range:** values -1 and 3 draw the same as 0 and 2.

**Browser** (add to `ENTRIES`; the home page count follows the list)

| Field | Value |
|---|---|
| `evidence`, `sources`, `quoted` | "Evidence: Conditional. Tested in interfaces.", 12, `"Choose one to save."` |
| `slider`, `duration` | "Preset answer", "0" (`noPlayback`) |
| `keys.initial`, `left`, `home`, `end` | "Remind me", "Neither", "Don't remind me", "Remind me" |
| `keys.announced` | `so the app records "Reminder on."` |
| `change` | value "0": drawing and text update at once and then stay |
| `announce` | value "1", described "Neither option is selected", announced "asks for a choice" |

- **Slider stays put:** at 360 px, its top edge is at the same height for all three values.
- The 360 px overflow test also covers the table in Evidence.

## 7. Shared code changes

This page has the site's first table. Add to `src/styles/global.css`:

```css
table { width: 100%; margin: 0 0 1rem; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th, td { padding: 0.5rem 0 0.5rem 0.5rem; border-bottom: 1px solid var(--hairline); text-align: right; vertical-align: bottom; }
th:first-child, td:first-child { padding-left: 0; text-align: left; }

/* Long value names get their own line, so the slider stays put while dragging. */
.demo[data-demo='they-accept-whats-preset'] .cause-head { flex-direction: column; }
```

`DemoPlayer.astro` leaves out the `.timeline` block when `durationMs` is 0, and the player skips the button, timeline and autoplay. The `Demo` interface doesn't change.

## 8. Checked and still open

Before playback was removed, I built this spec in a scratch copy of the site with the real font and ran it in Chrome.

- **Drawing:** checked by eye before the tap and at t = 3000 for all three values. I checked the moving fingertip and the ring only in a rougher render with another font.
- **Tests:** the same action, boundaries, clearance, color and copy checks in section 6 passed. So did every shared browser test for this page, including no overflow and text of at least 12 px at 360 px.
- **Found and fixed:** "Don't remind me" wrapped to a second line at 360 px, so the slider jumped while dragging. With the CSS rule in section 7, the slider stays at the same height for all three values.
- **Playback:** removed on 2026-12-22 by the user's decision.

**Before publishing (doesn't block the prototype):** read Brown & Krishna 2004, or cut that sentence. Then update the row in `DESIGN.md` section 5 (cause and "Tested in interfaces").
