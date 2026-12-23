# "They miss the control": source-checked fact sheet (compiled 2026-12-22)

Access labels: **Full text read** / **Relevant sections read** / **Page summary read** / **Abstract only** / **Secondary account only**.
Downloads and extracted text: a temporary folder, not kept (temporary; a reboot can clear it).
"My calculation" marks numbers that no source prints.

## 0. Verdict

**The planned cause is not Fitts's law.** Fitts's law predicts **how long** an aimed movement takes, assuming the person keeps a small, steady miss rate. "Smaller targets get missed more" is a separate finding about **where touches land** (endpoint spread), studied for fingers as the dual Gaussian model. Fitts's law can sit beside the item, not name it.

**Suggested rating (my judgment): Strong, Tested in interfaces**, for the claim "on a touchscreen, shrinking a small target raises the share of taps that miss it."
- Same direction in every source below that varied size: lab phones, a keypad, a very large in-the-wild game.
- The **size of the effect is not fixed**: it moves with posture, finger, speed, screen position, shape and device. Never print one miss rate as universal.
- "Tested" means phone experiments with abstract targets, keypads and a game. I found no study of miss rates for ordinary app buttons in a shipped product.

If the page keeps "Fitts's law" as the principle name, the rating describes a different claim from the name. Suggested principle line: "Touch accuracy (finger spread)".

## 1. What Fitts measured

**Fitts 1954**, J Exp Psych 47: 381–391, read as the APA 1992 reprint (JEP: General 121: 262–269). https://www.cs.princeton.edu/courses/archive/fall08/cos436/FittsJEP1954.pdf
Access: **Full text read** (reprint).

- Experiment 1: 16 right-handed college men tapped back and forth between two plates **with a stylus** (1 oz and 1 lb), 4 widths (0.25–2 in) × 4 distances (2–16 in) (pp. 262–264).
- The dependent variable is **mean time per movement** (0.18–0.73 s with the light stylus; Table 1).
- Errors were kept low by instruction (accuracy over speed): 1.2% (light) and 1.3% (heavy); worst cell 3.6% and 4.1% (p. 264).
- Other tasks: disc transfer (16 men) and pin transfer (20 adults); no errors were possible or permitted.
- Index of difficulty: ID = −log2(Ws / 2A) = log2(2A/W), in bits (p. 266). The thesis is that bits per second stays roughly constant over a middle range, and falls off outside it (p. 267).

**MacKenzie 1992**, Human-Computer Interaction 7: 91–139. https://www.yorku.ca/mack/hci1992.html
Access: **Relevant sections read** (§2, §3.1, §3.2, §3.4, end of §3.5).

- Usual form MT = a + b·log2(2A/W) (§2.2, Eq. 6). The HCI form now common is log2(A/W + 1).
- Error rate (§3.4): the information analogy assumes about **4% misses** (±2.066 SD of a normal spread of hits). When the observed rate differs, width is replaced after the fact by the **effective width** We = 4.133 × SD of the hit points.
- So in this framework misses are an assumption or a correction input, not the prediction.
- Known failures (§3.2): curvature at low ID; width and distance do not contribute equally; error rates rose as width shrank in Wade et al. 1978 and Card et al. 1978 (**Secondary account only** for both).
- My calculation: halving W adds about 1 bit, so it adds a fixed number of milliseconds (the slope b). It does not double the time, and it says nothing about doubling misses.

## 2. Where touches land, and misses against size

### 2.1 Parhi, Karlson & Bederson, MobileHCI 2006, pp. 203–210
https://www.telerik.com/docs/default-source/blogs-docs/parhi-mobilehci06-pdf (third-party copy of the paper) — **Full text read**.

20 right-handed adults (17 men, 3 women; 19–42), standing, **right thumb**, HP iPAQ PDA (240×320; a resistive screen as far as I know, the paper does not say). Square targets with neighbours at **0 mm spacing**, lift-off selection, told to favour accuracy (§4).

| Single taps: target side | 3.8 | 5.8 | 7.7 | 9.6 | 11.5 mm |
|---|---|---|---|---|---|
| Error rate (Fig. 4) | 29.9% | 12.9% | 5.0% | 2.8% | 1.6% |
| Largest ±2 SD hit box over 9 screen regions (Fig. 5) | 6.5×6.5 | 7.0×8.6 | 6.7×7.9 | 9.1×8.9 mm | — |

| Serial (4-digit keypad): key side | 5.8 | 7.7 | 9.6 | 11.5 | 13.4 mm |
|---|---|---|---|---|---|
| Error rate (Fig. 8) | 16.5% | 8.3% | 5.0% | 5.0% | 3.5% |

- No significant difference in error rate from 9.6 mm (single) or 7.7 mm (serial) upward. Recommendation: 9.2 mm single, 9.6 mm serial (§6).
- Time kept improving with size even where errors did not. In the serial task the keypads scaled uniformly (same ID), yet larger keys were faster, which **Fitts's law does not explain** (§5.2.1).
- The hit box grows with the target: the spread is not a fixed cloud.

### 2.2 Bi, Li & Zhai, "FFitts law", CHI 2013, pp. 1363–1372
https://research.google.com/pubs/archive/41645.pdf — **Full text read**.

- 12 participants, Android phone, **index finger**, phone held in the other hand, as fast and accurately as possible.
- Model: touch spread = a part that follows the speed–accuracy tradeoff + a part belonging to the finger (σa) that the user cannot reduce. σa = 0.94 mm (bar targets), 1.5 mm (2D) (Tables 1, 3).

| Target width | 2.4 mm | 4.8 mm | 7.2 mm |
|---|---|---|---|
| 1D bars: error rate (two distances, 20 / 30 mm) | 29% / 38% | 14% / 11% | 3% / 6% |
| 1D bars: SD of touch points σ (mm) | 1.21 / 1.33 | 1.52 / 1.52 | 1.66 / 1.78 |
| 2D circles: error rate | 66% / 65% | 25% / 27% | 7% / 7% |
| 2D circles: σ (mm, bivariate) | 1.68 / 1.72 | 1.84 / 1.88 | 1.98 / 1.97 |

- What it **models** is completion **time** (R² about 0.91–0.96), better than plain Fitts for small targets. The error rates are data reported along the way.
- At 2.4 mm the spread implied an effective width more than twice the target.

### 2.3 Success-rate models (misses as the prediction)

**Bi & Zhai 2016**, UIST, https://doi.org/10.1145/2984511.2984546 — **Abstract only**. Predicts success from target size alone (no distance); differences from observed rates under 5 points at 4.8 and 7.2 mm, under 10 at 2.4 mm.

**Yamanaka & Usuba 2020**, Proc. ACM HCI 4 (ISS), art. 205. https://doi.org/10.1145/3427333 (author-group copy on miyashita.com) — **Relevant sections read** (abstract, §1, §2.1–2.3, §5, §6).
- The spread has the form σ² = αW² + σa² (Eq. 4–5): it shrinks with the target only down to a floor.
- Their Exp. 1 (12 participants, bar heights 2–10 mm, 2,400 trials): success rose from **71.6% to 99.8%**; σ² = 0.0154W² + 1.0123 along the bar's short axis; model within 5 points.
- Exp. 2 (amplitudes 20–60 mm): distance had only a small effect on spread.
- They restate Bi & Zhai's circle-target regression: σx² = 0.0075W² + 1.6834, σy² = 0.0108W² + 1.3292 (mm, §2.3.2).

**My calculation** from those two circle regressions, centred touches, circular target (index finger, that study's conditions only):

| Diameter | 2 mm | 4 mm | 6 mm | 8 mm | 10 mm |
|---|---|---|---|---|---|
| σx / σy (mm) | 1.31 / 1.17 | 1.34 / 1.23 | 1.40 / 1.31 | 1.47 / 1.42 | 1.56 / 1.55 |
| Predicted hit rate | 28% | 70% | 91% | 98% | 99% |

### 2.4 In the wild: Henze, Rukzio & Boll, "100,000,000 taps", MobileHCI 2011
https://www.uni-ulm.de/fileadmin/website_uni_ulm/iui.inst.100/institut/Papers/Prof_Rukzio/2011/2011_henze_mobilehci2011.pdf — **Full text read**.

- Android game, circles; 91,731 installations, 120,626,225 touches.
- Errors rise sharply below 15 mm and exceed **40% under 8 mm** (four common phones).
- At 10.89 mm diameter they observed 14.2–18.9% errors, against 5% in Parhi's 7.7 mm squares (their equivalence); they attribute the gap partly to **time pressure**, unseen next targets and busy backgrounds.
- Targets under 12 mm, HTC Wildfire: **31.7% errors at the screen border, 17.6% in the centre**.
- Touches are systematically skewed toward the lower right. A correcting shift lowered errors from 13.39% to 12.34% (a 7.8% relative cut) in a quasi-experiment; small effect (r = .04).
- Limits (authors): no control over context, self-selected players, mostly Western locales.

### 2.5 Why touches are off: offset

- **Holz & Baudisch 2010**, CHI, pp. 581–590, https://static.siplab.org/papers/chi2010-generalized_perceived_input_point_model.pdf — **Relevant sections read** (abstract, first study, Fig. 7, second study results). 12 participants, stationary capacitive pad, footswitch to commit, no time limit. A button had to be **15 mm** across to hold 95% of touches with no correction, **5.4 mm** if offsets for finger angle and person were removed. Much of the "fat finger" error is systematic offset, not noise.
- **Holz & Baudisch 2011**, CHI, pp. 2501–2510, https://static.siplab.org/papers/chi2011-understanding_touch.pdf — **Relevant sections read** (abstract, introduction, parts of the studies, final results, implications, conclusion). People aim with features on top of the finger, while the sensor reads the contact area underneath. Offsets 4 mm → 1.6 mm under that model; 95% button size 7.9 mm (contact-area sensing) vs 4.9 mm.

### 2.6 Keyboards and posture

- **Azenkot & Zhai 2012**, MobileHCI, pp. 251–260, https://doi.org/10.1145/2371574.2371612 — **Secondary account only** (I did not open it). Touch offsets and spread differ between index finger, one thumb and two thumbs.
- **Yin, Ouyang, Partridge & Zhai 2013**, CHI, https://research.google.com/pubs/archive/41930.pdf — **Relevant sections read** (abstract, introduction, research methods). Reanalysis of the Azenkot & Zhai data: touches fell outside the intended key on average 7.98% of the time (index 7.92%, one thumb 6.59%, two thumbs 10.69%; 30 right-handers after filtering).

## 3. Spacing

| Source | Finding | Access |
|---|---|---|
| Colle & Hiszem 2004, Ergonomics 47: 1406–1423, https://doi.org/10.1080/00140130410001724228 | 20 people, kiosk keypad, keys 10–25 mm, gaps 1 or 3 mm: **no measurable spacing effect**; smaller keys gave more errors, 20 ≈ 25 mm | Abstract only |
| Leitão & Silva 2012 (PLoP), https://mural.maynoothuniversity.ie/6045/1/PS-Target-Spacing.pdf | 40 older adults, phone, sizes 7–21 mm, gaps 0–10.5 mm or a lone target: size mattered (accuracy lower below 14 mm), **spacing did not show significant effects** | Relevant sections read (participants, design, tap results, spacing statements) |
| Parhi 2006 | Used 0 mm spacing, citing Colle & Hiszem | Full text read |

- Reading (mine): spacing did not change how often the **intended** target was hit at these sizes. A gap can still decide whether a miss lands on a neighbour or on nothing; that is geometry, and I found no study that measured it well. Small targets with spacing are under-studied here; do not claim spacing is useless.

## 4. Edges and corners: the "infinite target" misquote

The idea comes from mouse pointing, where the screen border stops the cursor. A finger is not stopped the same way.

- **Avrahami 2015**, CHI, https://doi.org/10.1145/2702123.2702439 — **Abstract only**. On touch devices, being near the edge can **slow** reaction.
- **Usuba et al. 2023**, https://doi.org/10.1145/3626469 — **Abstract only**. Crowdsourced: a gap from the edge reduced movement time **and** error rate.
- Henze 2011: more errors at the border (above).
- **Contrary newer result:** Kasahara, Yamanaka & Miyashita 2026, https://arxiv.org/pdf/2603.23865 (preprint of an extended version; conference paper https://doi.org/10.1145/3772318.3791183) — **Relevant sections read** (abstract, introduction, related work, model overview, Exp. 3 results, part of the discussion). Success **improved** when a rectangular target touched a flat-bezel edge, because users tapped target and bezel together. Skew appeared within about 6–7 mm of the edge; thick cases or raised bezels may remove the effect.
- Parhi 2006 also recommended extending right-column targets to the edge (right-thumb users).

Safe wording: "On a touchscreen an edge is not an infinitely large target. Its effect on accuracy depends on the setup, and studies disagree."

## 5. Where 44, 48 and 24 come from

| Number | What the source says | Research cited? | Access |
|---|---|---|---|
| Apple 44×44 pt | Buttons: hit region at least 44×44 pt. Accessibility table: iOS default 44×44, **minimum 28×28 pt** | None in the sections read | Relevant sections read: https://developer.apple.com/design/human-interface-guidelines/accessibility (Mobility), …/buttons |
| Material 48×48 dp | About 9 mm; recommended element size 7–10 mm; Android adds 8 dp or more spacing | None in the sections read | Relevant sections read: https://m2.material.io/design/usability/accessibility.html (touch targets); https://support.google.com/accessibility/android/answer/7101858 |
| WCAG 2.5.8, 24 CSS px (AA) | Working Group reviewed research and guidelines, which favoured larger touch sizes; because the rule covers mouse too, it took 24 after **reviewing average target sizes of high-traffic sites** | Related resources: Parhi 2006 | Relevant sections read (intent, exceptions, spacing, related resources): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| WCAG 2.5.5, 44 CSS px (AAA) | No derivation of 44 in the sections read | Related resources include Apple, Microsoft and Google guidance, a fingertip tactile-mechanics paper and a thumb-use study | Relevant sections read (intent, related resources): https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html |

- 24 CSS px is **not** an evidence-based "safe for fingers" size. It is a compromise floor, and undersized targets can pass with spacing.
- pt, dp and CSS px are not millimetres. Do not convert them to research values without naming a device.

## 6. Popular claims to correct

| Claim | What the originals say |
|---|---|
| "Fitts's law says small targets are missed" | It predicts time at a roughly fixed miss rate |
| "Double the size, halve the time" | Time changes with a logarithm of distance/width |
| "Screen corners are infinite targets" | A mouse result; not established for touch (§4) |
| "44 pt is what research shows fingers need" | No citation in the guideline text read; measured needs vary from about 5 to 15 mm with correction, posture and criterion |
| "It's just fat fingers" | Part is systematic offset (Holz), part is spread that follows the target (Bi & Zhai) |

## 7. Criticism and newer work (through 2026)

- Fitts theory: Gori, Rioul & Guiard 2018 (ACM TOCHI, https://doi.org/10.1145/3231595) argue the information-theory account is incomplete and that miss rate should enter the difficulty index differently — **Abstract only**.
- FFitts: Ko et al. 2021 (https://par.nsf.gov/servlets/purl/10337563) report nominal width sometimes fits better than effective width; Yamanaka & Usuba 2021 (https://arxiv.org/pdf/2101.05244) report no agreed way to measure σa — both **Abstract only**.
- Success-rate modelling keeps extending (on-screen start 2020, edges 2026). No source I read disputes that small targets raise misses.

## 8. What one slider can honestly move

**Cause: target size (mm), with one stated posture.** It is the cause with the most direct evidence.

Design the dots so that:
1. The spread follows σ² = αW² + σa², using one named regression (§2.3). Do **not** draw a fixed cloud and only shrink the box: that overstates the cause, because people's taps tighten somewhat on smaller targets.
2. The floor is visible: below a few mm the cloud stops shrinking while the target keeps shrinking.
3. The readout names the conditions: "index finger, lab, circle target (model)".

**What would be invented:** every individual dot (fixed pseudo-random set); zero offset from centre; no individual differences, speed pressure or walking; screen-pixel drawing scale standing in for mm; values between or beyond the tested 2–10 mm; applying a circle model to rectangular buttons. Do not draw touch time unless a second Fitts figure is clearly separated.

A checklist question that fits the evidence: "Is the smallest frequent control at least about 9 mm on a real phone, and what happens if the tap lands just outside it?" (9 mm is a design choice informed by Parhi and the platform guides, not a threshold.)

## 9. Could not open (not bypassed)

ACM (403: Usuba 2023, Bi & Zhai 2016), OpenReview (403, one dual-Gaussian paper), typeset.io (403, Henze copy; the author-institution copy was used instead), W3C mobile task-force research wiki (429), Azenkot & Zhai (no open copy found). Several hosts failed TLS verification with curl (verification was not disabled); MacKenzie was read in the built-in browser. Not read: Avrahami full text, MacKenzie's 2018 chapter, Jin et al. 2007, Komine & Nakanishi 2013. Searches were not systematic.
