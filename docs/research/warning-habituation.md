# Warning habituation ("They dismiss warnings without reading"): source-checked fact sheet (compiled 2026-12-22)

Access levels: **Full text read** / **Relevant sections read** / **Page summary read** / **Abstract only** / **Secondary account only**.
Figures and images were not inspected; numbers come from text and tables. "My calculation" and "my reading" are not the authors' claims.
Downloads and extracted text: a temporary folder, not kept (scratch space, may be cleared).

## 0. Recommended rating (my judgment)

| Claim | Rating | Label |
|---|---|---|
| The more same-looking dialogs people have just dismissed, the less likely they are to notice what is different in the next one | **Conditional** | Tested in interfaces |
| "Users ignore warnings" | **Mixed**, do not use | Tested in interfaces |

**Rate the page Conditional.** The direction is consistent in lab, online and one field-style experiment, but its size depends on the dialog's design and how often and how closely exposures come, and large field data show most people heed several real browser warnings.

## 1. Lab studies of real warnings

### Egelman, Cranor & Hong 2008, CHI, pp. 1065–1074
https://css.csail.mit.edu/6.566/2018/readings/youve-been-warned.pdf (course copy). **Relevant sections read** (abstract, introduction, method, results, discussion).

- 60 people bought from real shops, then got simulated spear-phishing mail. **97%** followed at least one phishing link.
- Active warnings: **79%** heeded. Entered data: Firefox active 0/20, IE active 9/20 (45%), IE passive 9/10, no warning 9/10 (Table 1).
- Claimed to have seen the warning before: IE active 50% vs Firefox 20% (p < .048).
- Recognizing the warning correlated with ignoring it (r = .506) and with not reading it fully (r = −.309).
- **Limit:** correlational, self-reported recognition; the two active warnings differ in design as well as familiarity. Authors attribute it to confusing them with similar, less serious dialogs.

### Sunshine, Egelman, Almuhimedi, Atri & Cranor 2009, USENIX Security
https://www.usenix.org/legacy/event/sec09/tech/full_papers/sunshine.pdf. **Relevant sections read** (abstract, related work, lab study and its tables, design discussion). Also has a survey of over 400 people.

- 100 people, 20 per warning, two tasks. Ignored the certificate warning (Table 5):

| | FF2 | FF3 | IE7 | Single-page | Multi-page |
|---|---|---|---|---|---|
| Bank | 18 (90%) | 11 (55%) | 18 (90%) | 9 (45%) | 12 (60%) |
| Library | 19 (95%) | 12 (60%) | 20 (100%) | 16 (80%) | 19 (95%) |

- The same warning type gets very different results by design. The study did **not** vary number of exposures.
- Authors suspect their new warnings would lose force once habituated: a prediction, not a result.

## 2. Field evidence: against the blanket claim

### Akhawe & Felt 2013, "Alice in Warningland", USENIX Security, pp. 257–272
https://www.usenix.org/system/files/conference/usenixsecurity13/sec13-paper_akhawe.pdf. **Relevant sections read** (abstract, §4–8 excerpts).

- Browser telemetry, **25,405,944** warning impressions. Click-through (proceeding):

| Warning | Firefox | Chrome |
|---|---|---|
| Malware | 7.2% | 23.2% |
| Phishing | 9.1% | 18.0% |
| SSL | 33.0% (beta) | 70.2% |

- Chrome SSL: the most frequent error type had the highest click-through (untrusted issuer 81.8% vs expired 57.4%) and was dismissed faster. The authors call this **consistent with** warning fatigue (§5, §7.5). It is not a test of it: error type and frequency are confounded.
- §7 gives Firefox SSL as 31.6% in one sentence and 33.0% elsewhere; use "about a third".
- Sample: people who opted in to telemetry.

### Felt, Ainslie, Reeder, Consolvo et al. 2015, CHI ("Improving SSL warnings")
https://research.google.com/pubs/archive/43265.pdf. **Relevant sections read** (abstract, field experiment, survey limitations, conclusion).

- Chrome field experiment, adherence (not proceeding): old warning **30.9%** (n = 4,551), new text only 32.1% (4,075), new design **58.3%** (4,633), new design in yellow 53.3% (4,528).
- After release: 37% to 62%.
- So **visual design moved behaviour a lot** with exposure history unchanged. Comprehension did not improve as hoped.

### Reeder, Felt, Consolvo, Malkin, Thompson & Egelman 2018, CHI (experience sampling)
https://blues.cs.berkeley.edu/wp-content/uploads/2018/01/chi18-warnings.pdf. **Relevant sections read** (abstract, introduction and findings, habituation analysis).

- Over 6,000 Chrome and Firefox users surveyed at the moment of real warnings.
- 64.1% of Firefox and 50.6% of Chrome participants (those analysed for consistency) proceeded on some sites and not others. Authors: a majority showed strong evidence of **not** being habituated to current browser warnings.
- They find no single dominant failure such as habituation; site reputation and context mattered.

## 3. Controlled habituation experiments

### Bravo-Lillo, Cranor, Komanduri, Schechter & Sleeper 2014, SOUPS, pp. 105–111: the cleanest count manipulation
https://www.usenix.org/system/files/conference/soups2014/soups14-paper-bravo-lillo.pdf. **Relevant sections read** (abstract, introduction, method, Table 1, results, discussion, limitations).

- Mechanical Turk, 3,071 recruited, 2,567 finished. A dialog is shown repeatedly, then its text changes to tell the person to press the other button.
- Control dialog, share who complied the first time (percentages are my calculation from Table 1 counts):

| Prior exposures | 1 | 3 | 20 | 150 s of dialogs |
|---|---|---|---|---|
| Complied | 50/106 = **47%** | 43/107 = **40%** | 24/114 = **21%** | 7/106 = **7%** |

- "Attractors" that force interaction with the changed text held up: typing it (71%, 76%, 87%, 87%) and swiping it (58%, 54%, 55%, 59%). Delay-and-reveal designs lost ground.
- **Note:** even after one exposure only about half complied. Repetition is not the whole problem.
- **Limits (authors):** artificial, not a security decision; rapid repetition within minutes, unlike real life.

### Bravo-Lillo, Komanduri, Cranor et al. 2013, "Your attention please", SOUPS
https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/a6_Bravo-Lillo.pdf. **Relevant sections read** (abstract, Exp. 3 method and results, limitations).

- Exp. 3, 872 finished, habituation then a changed instruction: forced-interaction attractors noticed it first time far more often than control (control about 14%; inhibitive attractors 44–74%).

### Anderson, Kirwan, Jenkins, Eargle, Howard & Vance 2015, CHI, pp. 2883–2892
https://doi.org/10.1145/2702123.2702322. **Abstract only.**

- fMRI: visual processing activity dropped sharply **after the second exposure** and kept falling. A warning that changes appearance resisted this, also in a mouse-tracking experiment.
- Same programme, J. Management Information Systems 33(3): 713–743 (2016), "From warning to wallpaper": fMRI n = 25, mouse tracking n = 80. **Abstract only** (repository returned 403).

### Vance, Kirwan, Bjornn, Jenkins & Anderson 2017, CHI (five-day fMRI and eye tracking)
https://www.cl.cam.ac.uk/events/shb/2017/vance1.pdf (author copy). **Relevant sections read** (abstract, introduction, method and results excerpts, discussion, limitations).

- Attention fell over a workweek, **recovered partly overnight**, and fell less for changing warnings (four rotating variations).
- Scanner setting; 260 warnings per session, far more than real use; measures attention, not decisions.

### The three-week field experiment: exact adherence numbers
Jenkins, Kirwan, Bjornn, Anderson & Vance, author workshop draft, https://www.cl.cam.ac.uk/events/shb/2017/vance2.pdf. **Relevant sections read** (hypotheses, design, analysis, discussion, conclusion).

Published version: Vance, Jenkins, Anderson, Bjornn & Kirwan 2018, MIS Quarterly 42(2): 355–380, https://doi.org/10.25300/misq/2018/14124. **Abstract only** (publisher and repository returned 403). **Check these numbers against it before printing.**

- 134 students recruited, 108 valid, 102 analysed (55 same-looking, 47 changing). A research-built third-party app store on their own Android phones, 15 weekdays, 7,248 permission warnings (4.74 a day each), 2,695 with a risky permission.
- Correctly rejecting risky permissions:

| | Start | End of three weeks |
|---|---|---|
| Same look every time | 87% | **55%** |
| Changing look (16 variants) | 87% | **76%** |

- Each further warning lowered the odds (β = −0.028 per warning, p < .001); changing looks slowed the decline (β = 0.013, p < .01). A gap since the last warning helped (β = 0.419, p < .05).
- Limits (my reading): students told to watch for listed permissions, course credit, apps actually safe, time and number of warnings rise together. The **permission text changed each time**; only the look was constant.

## 4. Does it carry over from other notifications, and do identical looks matter?

### Vance, Eargle, Jenkins, Kirwan & Anderson 2019, "The fog of warnings", SOUPS
https://par.nsf.gov/servlets/purl/10176924. **Relevant sections read** (abstract, introduction, method, results, discussion, limitations, conclusion).

- 600 Mechanical Turk participants (487 got a warning). A security warning appeared after the 1st image, or after 14 dismissals of a performance notification.
- Odds of clicking through, position 15 vs 1 (one-tailed tests): permission warning **OR 2.60** (p = .008), extension install **OR 1.95** (p = .047); save-executable OR 1.00, open-macro OR 0.59 (not significant).
- My calculation from Table 2: permission warning about 25% to 46% click-through.
- The two that carried over looked most like the notification. A visually unrelated stimulus did not speed up, so not plain fatigue.
- **Limit:** the four warnings differ in content and stakes as well as looks, so similarity was **not isolated**.

### Vance et al. 2025, MIS Quarterly 49(4): 1357–1384
https://doi.org/10.25300/misq/2025/18531. **Abstract only** (bot check at publisher). Two field experiments and one fMRI: carry-over can be reduced by making warnings **differ in look or in how you respond**.

### Böhme & Köpsell 2010, CHI, pp. 2403–2406
https://doi.org/10.1145/1753326.1753689. **Abstract only.** Field experiment, **80,000** users of a privacy tool, 2 × 2 × 3 dialog variants: the more a consent dialog **resembled a licence agreement**, the more people accepted without weighing it. Polite wording and voluntary-sounding buttons lowered consent.

## 5. Neighbouring fields

### Cookie consent
None of these counts prior exposures, so they do not show habituation.

- Utz et al. 2019, CCS, https://doi.org/10.1145/3319535.3354212. **Abstract only.** Over 80,000 visitors: position, choice type and framing change interaction and consent. Fatigue is stated as background.
- Bielova et al. 2023, https://www.usenix.org/system/files/sec23winter-prepub-365-bielova.pdf. **Relevant sections read** (abstract, habituation passages). 3,947 people: design strongly affects refusal; many report accepting out of habit (50% of those asked why they accepted).
- Machuletz & Böhme 2020, https://arxiv.org/pdf/1908.10048. **Relevant sections read** (habituation passages only). Not used for any claim.

### Clinical alerts
Ancker et al. 2017, BMC Medical Informatics and Decision Making 17:36, https://doi.org/10.1186/s12911-017-0430-8 (PMC5387195). **Relevant sections read** (abstract, introduction, method, results, discussion). A 2019 correction only fixes an affiliation.

- 112 primary care clinicians, 2010–2013, 1,266,325 practice reminders and 326,203 drug alerts.
- Each extra reminder per encounter: **30% lower** likelihood of acceptance; each 5-point rise in repeated reminders: 10% lower.
- **No support for desensitization over time** in 6 newly introduced alerts (only one fell after an early peak).
- Background figure the paper cites from earlier work: 49–96% of alerts overridden. Secondary; do not print as this study's result. Overrides are often justified.

### Undo versus confirm
I found **no controlled study** comparing them on errors. Treat "use undo instead" as design guidance, not a research result.

## 6. Is "number of prior similar dialogs" the supported single cause?

**It is the best-supported one that a slider can move, not the only cause.**

- Manipulated count directly: Bravo-Lillo 2014 (1, 3, 20), Fog 2019 (0 vs 14 notifications), the fMRI series, the field experiment (continuous).
- Other causes with at least as large effects: **design** of the warning (Felt 2015: 31% vs 58%; Sunshine 2009), **understanding** and **site reputation** (Reeder 2018), **error type** (Akhawe 2013), time since last warning.
- **Identical looks** are a condition on the effect, tested by changing looks between repeats (slower decline, not none) and by similarity across dialog types (suggestive, confounded). Say "same-looking", not "similar topic".
- Ancker finds repetition within a patient matters but no slow desensitization: "repeats that carry no information" may be the better reading there.

**Against the popular telling**
- "Nobody reads warnings": Firefox malware and phishing warnings were heeded over 90% of the time.
- "Reading is the measure": studies measure proceeding, noticing a change, or brain and gaze signals, **not reading**. Keep the page title as the problem, and do not claim the demo shows reading.
- "Habituation is permanent": there is partial recovery after a break.
- "A new look fixes it": it slows the decline (76% vs 55%), and people habituate to changing warnings too.

## 7. Criticism, replications, newer work

- Laboratory habituation uses far denser exposure than daily life (authors of Bravo-Lillo 2014 and Vance 2017 say so).
- Lab participants may feel safe; Sunshine-type studies are known to be hard to run cleanly.
- Much of the count evidence comes from two research groups (Carnegie Mellon and co-authors; Brigham Young and co-authors).
- I found **no meta-analysis** and no independent preregistered replication of the count effect through 2026. This was a set of searches, not a systematic review.

## 8. Help versus manipulation

- **Help:** interrupt only when there is a real decision; remove repeats; make serious warnings look and behave differently from routine notices; put the specific consequence where it cannot be skipped, sparingly (forced interaction costs time).
- **Manipulation:** making consent or acceptance dialogs look like the routine ones people click through, training a habit with repeated harmless prompts before asking for something costly, or making refusal harder than acceptance.
- A changing look used only to force attention to marketing would spend the same attention that safety warnings need (my reading).

## 9. What one slider can honestly move

**Recommended cause:** "Same-looking dialogs before this one", with look held identical and one line of text different in the last one.

- **Positions: 1, 3 and 20** (the three tested counts in Bravo-Lillo 2014). No zero position: that study has none. Positions between them are not tested.
- **Draw:** the run of identical dialogs as a stack or lanes over time, then the last one with its changed line. Show that the frames differ only in that line.
- **Do not draw** a person clicking, fading text, shrinking attention or a miss. Those are invented behaviour.
- **Numbers:** keep 47 / 40 / 21% out of the demo; put them in Evidence with "online task, not a security decision".
- **Invented:** the app, the dialog wording, the timing.
- **Possible second position set, not a second slider:** same look vs changed look. Tested, but only as static vs rotating designs.
- **Safety:** no rapid flashing as dialogs stack; keep to three or fewer changes a second (WCAG 2.3.1), and provide the reduced-motion stills.
- Suggested check question: "How many dialogs that look like this one does a person dismiss before they meet this one?"

## Could not open (not bypassed)

MIS Quarterly 2018 PDF (publisher 403, repository 403; used abstract and the separate author workshop draft); JMIS 2016 repository PDF (403); Decision Support Systems 2016 accepted manuscript (403, not used); MIS Quarterly 2025 (bot check); BYU lab page for the 2018 study (proxy 502); CMU copy of Bravo-Lillo 2013 (proxy 502; used the authors' Microsoft Research copy); Egelman 2008 at guanotronic.com (404; used the MIT course copy); Böhme & Köpsell PDF (author address 404).
