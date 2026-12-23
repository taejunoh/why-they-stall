# "They can't see what belongs together": source-checked fact sheet (compiled 2026-12-22)

Access labels: **Full text read** / **Relevant sections read** / **Page summary read** / **Abstract only** / **Secondary account only**.
Downloads and extracted text: a temporary folder, not kept (temporary; a reboot can clear it).
"My calculation" marks numbers that no source prints.

## 0. Verdict

**Suggested rating (my judgment): Strong, Extended to interfaces.**
- **Strong** for the perceptual claim: all else equal, things that are relatively closer are more likely to be seen as a group. Quantified, and reproduced in newer work.
- **Extended** for the planned claim (spacing decides which label goes with which field). I found **no controlled study that varied label-to-field distance against the neighbouring field and counted wrong pairings.** Interface studies of grouping exist, but for menus, icons, displays and label position, not this.
- Grouping can also **slow** people down when it groups the wrong things (§5). Do not say "more grouping is better".

## 1. Wertheimer 1923

"Laws of Organization in Perceptual Forms", abridged English translation (Ellis 1938), https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm
Access: **Relevant sections read** (the whole abridged translation; figures missing from the text; not the German original).

- Method: demonstrations with dot rows and drawings. No participants, counts or statistics.
- Proximity: in a row with alternating 3 mm and 12 mm gaps, dots are seen as close pairs (§I).
- A graded series (§V): the two gaps always sum to 22 mm (2/20, 5/17, 8/14, 11/11, 14/8, 17/5, 20/2). Ends are clearly grouped, the middle is uniform, in-between cases are weak.
- Wertheimer calls these **factors** that compete: similarity (§II–III), common fate, direction (good continuation), closure, **past experience** (§VIII), and objective set, where the earlier arrangement carries over (§VI). Similarity or direction can beat proximity (§III, §VII).

## 2. How grouping strength depends on distance

### 2.1 Kubovy, Holcombe & Wagemans 1998, Cognitive Psychology 35: 71–98
https://lirias.kuleuven.be/retrieve/93542
Access: **Relevant sections read** (introduction, model, response errors, Exp. 1 discussion, general discussion).

- Stimuli: dot lattices that can be seen as stripes in one of several directions, shown for 300 ms; observers pick the direction. Reanalysis of 7 observers (16 lattice shapes), plus three experiments (10, 9 and 18 students).
- **Pure distance law:** the odds of one grouping over another depend on the **ratio of the distances**, not on the lattice's overall shape (adding the lattice angle explained a median 3.9% of the remaining variance).
- Attraction falls off steeply: f(v) = e^(−α(v/a − 1)), a = shortest distance. A representative slope is about −6.6 (the minus sign is my reading of a garbled PDF glyph); a power function with exponent about −7.3 fits equally well in the range 1–2.5.
- Holds across changes of overall scale: only relative distance matters in the range tested.
- Authors' limits: artificial dot patterns; proximity isolated on purpose; "a beginning".

**My calculation** (two competing directions only, α = 6.6, dot lattices, not forms): a distance ratio of 1.1 gives the nearer one about 66%; 1.25 gives about 84%. Never present these as label-field probabilities.

### 2.2 Proximity combined with similarity

- **Kubovy & van den Berg 2008**, Psychological Review 115: 131–154, https://doi.org/10.1037/0033-295x.115.1.131 — **Abstract only** (plus the Wagemans review). Three dot-lattice experiments: proximity and similarity strengths **add**.
- **Van der Hulst, van Heusden, Wagemans & Moors 2024**, Attention, Perception & Psychophysics 86: 1186–1205, https://doi.org/10.3758/s13414-023-02770-w — **Relevant sections read** (abstract, introduction, method, general discussion opening).
  - Replicated the additive result (25 students); **every observer grouped by proximity**, some ignored luminance similarity; large individual differences in sensitivity.
  - In a second experiment (26 recruited, 2 excluded) with stronger luminance differences, the two cues **interacted** instead of adding. So additivity is not a general rule.

### 2.3 Older quantification
Oyama 1961 found a power function with exponent about 2.89 — **Secondary account only** (Wagemans 2012). Exponents differ widely between methods; do not quote one as "the" constant.

## 3. Proximity against other cues

| Source | Finding | Access |
|---|---|---|
| Wagemans et al. 2012, Psychological Bulletin 138: 1172–1217, https://ruccs.sas.rutgers.edu/images/archive/personal-manish-singh/papers/Wagemans_etal_2012_I.pdf | Review: classic and newer principles, pure distance law, additivity; some combinations add and some do not (table of current positions). Grouping strengths are not given by the classic demonstrations | Relevant sections read (grouping principles, quantitative lattice work, proximity in contours, summary table) |
| Palmer 1992, Cognitive Psychology 24, https://doi.org/10.1016/0010-0285(92)90014-s | **Common region**: items inside one bounded area tend to group | Secondary account only (Wagemans, p. 1181) |
| Palmer & Rock 1994, Psychonomic Bulletin & Review 1: 29–55, https://doi.org/10.3758/BF03200760 | **Uniform connectedness**: joined regions are taken as one unit first, shown even against proximity and similarity. Argued mainly by demonstration | Relevant sections read (abstract, introduction, passages on proximity and connectedness) |
| Han, Humphreys & Chen 1999, Perception & Psychophysics 61: 661–674, https://doi.org/10.3758/BF03205537 | Reaction times: grouping by proximity can be as fast as by connectedness; connecting already-close elements added nothing | Abstract only |

- The priority claim for connectedness is **disputed** (Peterson 1994; Kimchi 2000 — **Secondary account only**, via Wagemans).
- For design: a border, box, background or connecting line can override spacing. A spacing-only demo must keep those absent.

## 4. Does it show up in real interfaces?

### 4.1 Forms

**Penzo 2006**, "Label Placement in Forms", UXmatters, https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php — **Full text read** (article, not reader comments).
- Eye-tracking on test forms; experts and novices; **no sample size, statistics or peer review**.
- Label above field: label-to-field saccades about 50 ms. Right-aligned beside: about 170–240 ms. Left-aligned beside (large uneven gaps): about 500 ms.
- **Contradicts the strong telling:** even with the large gaps, users linked label and field correctly, with a single saccade. Distance cost time and effort, not wrong pairing.
- Confounded: distance, position and alignment changed together. It is not a test of proximity alone.
- The author warns to keep the next label visibly separate from the field above.

**Das, McEwan & Douglas 2008**, NordiCHI, https://doi.org/10.1145/1463160.1463217 — **Abstract only**. Small sample of UK university-educated users; right-aligned labels recommended for multi-column forms, unexpectedly against the usual advice.

**Seckler et al. 2014**, CHI, https://doi.org/10.1145/2556288.2557265 — **Abstract only**. N = 65: forms improved by 20 guidelines together were faster with fewer submission attempts. Cannot isolate spacing.

### 4.2 Grouping in other interface layouts

| Source | Finding | Access |
|---|---|---|
| Brumby & Zhuang, CHI 2015, https://discovery.ucl.ac.uk/1499240/1/DuncanBrumby_Visual%20Grouping_paper359final.pdf | 36 people, 36-item menus, grouping by **boxes** (common region, not spacing). Semantically ordered menus: grouping helped only with larger groups (3.04 vs 3.62 s for large vs small groups with boxes). **Random menus: boxes slowed search, 4.51 vs 3.95 s**. No main effect of grouping | Full text read |
| Niemelä & Saarinen 2000, Human Factors, https://doi.org/10.1518/001872000779697999 | Spatially grouping identical icons sped visual search | Abstract only |
| Tullis 1983, Human Factors 25: 657–682, https://doi.org/10.1177/001872088302500604 | Review of alphanumeric screen formats; proposes measures of density, grouping and layout complexity to evaluate displays | Abstract only |
| Schroeder & Cenkci 2018, Educational Psychology Review, https://doi.org/10.1007/s10648-018-9435-9 | Learning materials with text placed with its picture: g = 0.63, 58 comparisons, n = 2,426. A neighbouring effect (split attention), not form filling | Secondary account only (search-result excerpt) |

**Perception vs performance:** perception is well established; performance effects are real in some layouts, depend on whether the grouping matches the content, and are mostly untested for label–field pairs.

## 5. What contradicts the popular telling

| Claim | What the sources say |
|---|---|
| "The law of proximity" | Wertheimer describes one factor among several that compete |
| "Use N px spacing and things group" | What matters is **relative** distance against the competing neighbour (§2.1) |
| "Closer always wins" | Similarity, direction, experience, common region and connectedness can override it |
| "Grouping makes interfaces faster" | Only when the groups match meaning; wrong groups can hurt (Brumby) |
| "Users will fill the wrong field" | Not shown by anything I read; Penzo saw correct pairing with a time cost |

## 6. Limits and moderators

- Laboratory results use brief displays of abstract dots and a forced choice. A form gives unlimited time, words, field borders and reading order.
- Field borders already create common regions; convention ("labels sit above") is past experience. Both can settle an ambiguous gap.
- Individual sensitivity to proximity varies a lot (Van der Hulst 2024), though all observers there showed it.
- Not checked: screen-magnifier users, right-to-left scripts, older adults, narrow mobile layouts. Proximity is visual only; programmatic label association is a separate requirement.

## 7. What one slider can honestly move

**Cause: the ratio between a label's gap to its own field and its gap to the other field.** Move the label (or the space between field pairs) while the **sum of the two gaps stays constant**, as in Wertheimer's 22 mm series. This changes one thing and leaves form height alone.

- At equal gaps the caption can say the spacing no longer tells you which field the label belongs to.
- As the ratio moves apart, the grouping becomes clear; past that it flips to the other field.
- Keep colour, weight, borders, boxes and lines identical on both sides. Unbordered or underline-only fields avoid a common-region cue; if fields have boxes, say so.

**What would be invented:** any percentage of users who mispair; any error or completion-time number; where exactly "clear" begins; the animation of a viewer's eye or a wrong entry. A wrong-field entry, if shown, must be captioned as a possibility, not a measured outcome.

A safe one-sentence answer: "People tend to read the closest things as belonging together, so a label should be clearly nearer its own field than any other."

A checklist question: "Is each label visibly closer to its own field than to the one before it, without relying on a box to rescue it?"

## 8. Could not open (not bypassed)

PMC (bot check: Wagemans; the author copy was used), Napier repository (403: Das), MDPI (403: a form error-message study, not used), USF Digital Commons (403: a thesis on button grouping), ScienceDirect (Palmer 1992, no open copy found). The York Wertheimer page failed TLS verification with curl (verification was not disabled) and was read in the built-in browser. Not read: the German Wertheimer original, Kubovy & Wagemans 1995, Oyama 1961, Wroblewski 2008, Tullis 1983 full text, Parkinson et al. 1985. Searches were not systematic; I may have missed a label-spacing experiment.
