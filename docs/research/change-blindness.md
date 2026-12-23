# Change blindness ("They didn't notice the change"): source-checked fact sheet (compiled 2026-12-22)

Access levels: **Full text read** / **Relevant sections read** / **Page summary read** / **Abstract only** / **Secondary account only**.
Figures and images were not inspected; numbers come from text and tables. "My calculation" and "my reading" are not the authors' claims.
Downloads and extracted text: a temporary folder, not kept (scratch space, may be cleared).

## 0. Recommended rating (my judgment)

| Claim | Rating | Label |
|---|---|---|
| A change that coincides with a disruption (blank, flicker, blink, splashes, screen swap) is often missed | **Strong** | Tested in interfaces |
| A change farther from the point of gaze is more likely to be missed | **Conditional** | Extended to interfaces |

**The planned demo rests on the second claim, so rate the page Conditional.** Reasons:

- The planned demo is one instant transition with no disruption. In that setting the sources show detection is usually high, even away from gaze (Henderson & Hollingworth's control: 34/35 and 35/35 about 10° from the target, 2 observers).
- The distance effects were measured with saccades, blinks or flicker, not with a plain single change.
- I found no interface study that measured gaze-to-change distance.
- Fixating the change does not guarantee seeing it.

**Recommended change to the design:** let the transition include a brief screen swap, or move the slider to a different cause (section 8).

## 1. Core laboratory studies

### Rensink, O'Regan & Clark 1997, Psychological Science 8(5): 368–373
https://www.cs.ubc.ca/~rensink/publications/download/PsychSci97-RR.pdf (author site). **Full text read.**

- Flicker paradigm: image A and changed A' shown 240 ms each with 80 ms grey blanks, order A, A, A', A', for up to 60 s. 48 real-world photos, 27° × 18°. 10 observers per experiment, told the change types in advance (pp. 369–370).
- Central interest (CI) = mentioned by 3 or more of 5 describers; marginal interest (MI) = mentioned by none. MI changes were larger on average (22 vs 18 sq. deg).
- Exp. 1: MI **17.1 alternations (10.9 s)**, CI **7.3 (4.7 s)**. Some images took over 80 alternations (50 s).
- Same images **without blanks: 1.4 alternations (0.9 s)**, and no CI/MI difference (p. 371).
- Exp. 2: filling the gap between identical images, so each image was up for longer, barely helped.
- Exp. 3: a valid verbal cue sped detection greatly, so the changes were visible.
- Introduction, on earlier brief-display work: detection was poor once the gap exceeded 60–70 ms (p. 368). That is prior work, not this experiment.

**Against the popular telling:** the effect here needs the blank. Without it, people found the same changes in under a second. The repeated flicker is also not what an app does.

### Simons & Levin 1998, Psychonomic Bulletin & Review 5(4): 644–649
https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1998-simons.pdf (third-party scan). **Full text read.**

- A door carried between a pedestrian and an experimenter hid a swap of experimenter for about 1 s.
- Exp. 1: **7 of 15** pedestrians noticed. All who noticed were students of about the experimenters' age.
- Exp. 2: experimenters dressed as construction workers; **4 of 12** students noticed (3 more claimed to only when asked directly).
- Limits (pp. 648–649, and my reading): tiny samples; social-group explanation rests on two small, non-randomised groups. A change to the person in front of you is not a change on a screen.

### O'Regan, Rensink & Clark 1999, Nature 398: 34 ("mudsplashes")
- Version of record: https://www.nature.com/articles/17953. **Abstract only.**
- Authors' penultimate draft: https://kevin-oregan.net/assets/Mudsplash/Nature_text/mudtext.html and supplement https://kevin-oregan.net/assets/Mudsplash/Nature_Supp_Inf/Nature_Supp_Inf.html. **Full text read** (draft and supplement, not the printed version).

- 48 picture pairs, each shown 3 s; six small patterned shapes for 80 ms at the moment of change, **not covering the change**. 10 observers.
- CI changes usually seen at once; MI changes usually only on a later repeat, and **13–30% of MI changes, depending on type, were never found in 40 s**.

**Design relevance:** the disruption need not blank the screen. Small unrelated things appearing at the same moment (toasts, badges, skeleton loaders) are an analogy, not a tested case.

### Simons, Franconeri & Reimer 2000, Perception 29(10): 1143–1154 (gradual change)
https://doi.org/10.1068/p3104. **Abstract only** (via Europe PMC). The author-hosted PDF was unreachable.

- Two experiments: changes made gradually enough can go unnoticed with **no disruption**; in one, people found more changes with a disruption than without.
- Numbers, **Secondary account only** (quoted in Brock et al. 2018): detection 97% instant without disruption, 64.3% gradual, 57.4% instant with disruption. Check the original before printing.

### Simons & Rensink 2005, Trends in Cognitive Sciences 9(1): 16–20
https://www.cs.ubc.ca/~rensink/publications/download/S&R-TICS-05a.pdf. **Relevant sections read** (pp. 17–20).

- Attention is needed to see a change but may not be enough.
- Missing a change does **not** show that the earlier view was not stored. It may not have been compared (four "requirements of scope").
- So do not write "the brain never stored it".

## 2. Does distance from gaze matter?

| Study | Setting | Result | Access |
|---|---|---|---|
| Henderson & Hollingworth 1999, Psych Science 10(5): 438–443, https://www.jhenderson.org/vclab/PDF_Pubs/Henderson_Hollingworth_PsychSci_1999.pdf | Change made during an eye movement; 21 viewers, 35 rendered scenes; told to watch for changes | Detection fell with eccentricity in **3 of 4** conditions. Not for deletion of the object the eyes were moving to (good even from 7–8°) | Full text read |
| O'Regan, Deubel, Clark & Rensink 2000, Visual Cognition 7: 191–211, https://www2.psych.ubc.ca/~rensink/publications/download/VisCog-ODCR.pdf | Change at each blink; 10 students, 48 pictures | Sharp drop by about 2°, then roughly flat at about 0.1 per blink from 2° to 10° | Relevant sections read (pp. 191–204) |
| Hollingworth, Schrock & Henderson 2001, Memory & Cognition 29: 296–304, https://jhenderson.org/vclab/PDF_Pubs/Hollingworth_Schrock_Henderson_MC_2001.pdf | Flicker. Exp. 1: 8 people (from the F test df); Exp. 2: 12, eyes free vs held at centre | Gaze was on the changed object at response in 74.5% of trials. Held at centre: detection 91.0% vs 99.4%, slower, false alarms 18.1% vs 0 | Relevant sections read (abstract, intro, Exp. 1 results, Exp. 2) |
| Pringle, Irwin, Kramer & Atchley 2001, PB&R 8: 89–95, https://link.springer.com/content/pdf/10.3758/BF03196143.pdf | Flicker with driving scenes; 25 young, 26 older | Central changes (within 6°) 7.9 s vs peripheral 9.4 s; accuracy also higher centrally | Full text read |
| Zelinsky 2001, P&P 63(2), https://doi.org/10.3758/bf03194463 | Arrays of objects with mask | Argues observers compare items peripherally | Abstract only |
| Rosenholtz, arXiv 1706.02764, https://arxiv.org/pdf/1706.02764 | Review passage citing unpublished work by Sharan et al. | Hard changes needed fixation closer to the change even when observers knew what and where | Relevant sections read (peripheral vision and change blindness); Sharan data: Secondary account only |

**Failures, limits, moderators**

- O'Regan 2000 (p. 201): **even when fixating the change within 1°, it was missed more than 40% of the time.**
- O'Regan 2000 (p. 203): the authors say the eccentricity effect may be a **consequence of where attention went, not its cause**.
- O'Regan 2000: few trials beyond 6–8°; authors say treat with caution (p. 199).
- Pringle measured distance from the **image centre** (initial fixation), with no eye tracking.
- O'Regan's curve is a **step**, not a smooth slope. A slider with a smooth fall-off would be invented.
- Other moderators across studies: interest or meaning, salience, type of change, age, breadth of attention (Pringle).
- My calculation: at 30 cm viewing distance 2° is about 1 cm, so on a phone "near the gaze" is a very small area. No source tested this.

## 3. Disruption versus distance: how much does each matter?

No study I found crosses "disruption yes/no" with "distance from gaze" in a full design, so the two cannot be compared as effect sizes.

- **Disruption:** large and consistent. 0.9 s without blank vs 10.9 s with (Rensink, MI); web flicker 17% vs instant 75% detection (section 4).
- **Distance:** real but smaller and conditional, and demonstrated under disruption. Pringle: 7.9 vs 9.4 s.
- **A page load is not necessarily a blank:** see Head 2015 below.

## 4. Interface evidence

| Study | Setting | Result | Access |
|---|---|---|---|
| Head 2015, UNC master's paper, https://cdr.lib.unc.edu/downloads/0p096b65j (not peer-reviewed) | Mock e-commerce pages; 122 analysed, 3,444 trials; 5 s to click the changed element | Correct: **half-second hidden page 16.89%**, normal page reload 69.96%, instant change 75.22%. Reload vs instant not significant for accuracy; median times 1,321 vs 1,252 ms | Relevant sections read (literature review to conclusion, pp. 6–35) |
| Brock, Quigley & Kristensson, CHI 2018, https://research-repository.st-andrews.ac.uk/handle/10023/13179 | 7-inch tablet map; 16 + 16 people who expected changes | Gradual change missed 43% while moving the tablet vs 29% still. Exp. 2 errors: gradual 64%, **instant with no blank 42%** (tablet moving), no-change 6% | Relevant sections read (abstract to discussion) |
| Davies & Beeharee, CHI 2012, "The case of the missed icon" | Phone icon grid | No disruption 93% detected; orientation change 21%; more icons, more misses. Also blank and notification pop-up conditions | **Secondary account only** (Head 2015; Brock 2018). ACM and CORE not openable |
| DiVita et al. 2004, Human Factors 46: 205–218, https://doi.org/10.1518/hfes.46.2.205.37340 | Naval tactical display, 8 objects, attention moved to another screen | Two or more selections needed to find the changed object on nearly 1/3 of trials | Abstract only |
| Durlach 2004, HCI 19(4): 423–451, https://doi.org/10.1207/s15327051hci1904_10 | Review for monitoring systems | Recommends dedicated change-detection tools | Secondary account only |
| Varakin, Levin & Fidler 2004, HCI 19(4): 389–422, https://doi.org/10.1207/s15327051hci1904_9 | Review for interface design | Users and designers over-predict what will be noticed | Secondary account only |

- Head's reload result **contradicts the common claim** that a page refresh acts like a flicker. My inference: the browser may not have shown a blank; load timing was not controlled and the pages were small (307 KB). The author names similar limits.
- Brock's effect of device motion shows that something other than a blank can hide a change on a handheld.
- I found no controlled study showing that an **animated transition or highlight** restores detection in ordinary app screens. Do not promise that animation fixes it. Head names it as future work.

## 5. Change blindness is not inattentional blindness

- Change blindness: failing to notice that something **changed** between views. Inattentional blindness: failing to notice that an **unexpected item** is there at all, while busy with something else.
- Jensen, Yao, Street & Simons 2011, WIREs Cognitive Science 2: 529–546, https://doi.org/10.1002/wcs.130. **Abstract only.**
- Rensink 2009, Encyclopedia of Consciousness, https://www2.psych.ubc.ca/~rensink/publications/download/EncycConsc-CB-IB-rr.pdf. **Relevant sections read** (opening and glossary).
- Classic inattentional case (the gorilla): Simons & Chabris 1999, https://doi.org/10.1068/p281059. **Abstract only.** Do not use it to illustrate this page.
- Banner blindness is a third thing; do not merge it.

## 6. Criticism and newer work

- Interpretive criticism is strong (Simons & Rensink 2005): the phenomenon is solid, claims about empty memory are not.
- Rosenholtz 2020, AP&P, https://doi.org/10.3758/s13414-019-01968-1 (**Abstract only**): part of such "failures" reflects limits of peripheral encoding and of task decision complexity.
- Beliefs: people overestimate their own change detection (Simons & Rensink 2005, p. 17).
- I found **no meta-analysis** and **no preregistered direct replication** of the flicker or eccentricity results, through 2026. This was a handful of searches, not a systematic review. "Strong" for disruption rests on convergence across many methods.

## 7. Safety: flashing

- WCAG 2.3.1 (Level A), https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html and https://www.w3.org/TR/WCAG22/. **Relevant sections read** (criterion, intent, thresholds).
- Nothing may flash more than **3 times in any one second**, unless below the general and red flash thresholds. A general flash is a pair of opposing luminance changes of 10% or more where the darker state is below 0.80. The area allowance is 25% of any 10° field. The Understanding page takes a 341 × 256 CSS px block as the 10° field, so 25% would be 21,824 px² (my calculation). A sentence on the same page gives 87,296 px² (the whole block) as the flashing area; use the smaller figure.
- 2.3.2 (AAA) allows no more than three per second at all.
- One blank between two screens is one flash. The 240/80 ms flicker shows one blank every 320 ms, **about 3.1 per second** (my calculation), over three if the blank counts as a flash. Do not reproduce it.
- For the demo: no loop, no autoplay repeat; a mid-toned blank rather than white-to-black; make sure dragging the slider or scrubbing cannot retrigger the swap more than 3 times a second; keep the reduced-motion stills.

## 8. What one slider can honestly move

| Option | Evidence | What would be invented |
|---|---|---|
| **A. Swap type: in place → page reload → blank gap** (my recommendation if honesty comes first) | Best supported; tested on web and mobile | It is three steps, not a continuum. Any detection percentage for the reader's screen |
| **B. Distance from gaze, with a brief blank swap held constant** (closest to the plan) | Conditional. Direction supported in several studies | The gaze point (no eye tracking), the shape of the fall-off, any miss rate, phone-size distances. Show a threshold ("on the spot you look at" vs "away"), not a smooth gradient, and show that on-the-spot can still miss |
| C. Speed of a gradual change | Simons 2000, Brock 2018 | Exact durations; the original was read only as an abstract |
| D. Distance with no disruption (current plan) | **Not supported** | Essentially the whole effect |

For B, a caption such as "Distance matters most when something else interrupts the change" matches the evidence.

## Could not open (not bypassed)

Simons et al. 2000 PDF (Northwestern: proxy 502 / connection refused; Colorado copy: certificate error); Davies & Beeharee (CORE 403); mudsplash printed text (paywall; typeset.io and PhilArchive 403); Durlach technical report (DTIC 403). Some hosts failed certificate checks and were not forced.
