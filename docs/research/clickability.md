# "They can't tell what's tappable" (signifiers, perceived affordance): source-checked fact sheet (compiled 2026-12-22)

Access labels: **Full text read** / **Relevant sections read** / **Page summary read** / **Abstract only** / **Secondary account only**.
"My reading" and "my calculation" are not the authors' claims.
Downloads and extracted text: a temporary folder, not kept (scratch space, may be cleared).

## 0. Verdict

- **Best isolated property: a visible edge around a button label (outline or fill) against none** (Lücken et al. 2015, N = 332). Plain text with no edge was chosen least and was far slower. Shadow made no significant difference.
- **Most "flat versus 3D" studies do not isolate anything.** They change borders, fill, colour, underline and icons together.
- **Suggested rating (my judgment): Conditional, Tested in interfaces**, for the claim "when a control looks like ordinary text, people find or recognise it less reliably."
  - Direction agrees across several experiments and two large crowd-labelling studies.
  - It depends on age, layout, page density, convention and task, and there are null results.
  - **Strict alternative:** if the rating must rest only on the one-property evidence for the slider, it is **Thin** (one online study, abstract desktop-shop setting).
- **Suggested title:** keep "They can't tell what's tappable". Principle line: "Signifiers".
- **Differs from "They miss the control":** that one is about hitting a control the person already sees as a control.

## 1. Terms: Gibson and Norman

| Source | What changed | Access |
|---|---|---|
| Gibson 1979 | "Affordance": what the environment offers a particular actor, whether or not perceived | **Secondary account only** (Norman's account) |
| Norman 1988, *The Psychology of Everyday Things* | Brought the word into design; meant **perceivable** affordances | **Secondary account only** (his own later account) |
| Norman 1999, "Affordance, conventions and design", interactions 6(3): 38-43. https://jnd.org/affordance-conventions-and-design-part-2/ | Separates real affordance, perceived affordance and **convention**. On screens, designers mostly control what is perceived; "affords clicking" is a misuse | **Full text read** (author's page) |
| Norman 2008, "Signifiers, not affordances", interactions 15(6). https://jnd.org/signifiers-not-affordances/ | Proposes **signifier**: any perceivable cue, deliberate or accidental | **Full text read** (author's version) |
| Norman 2013, revised edition preface. https://jnd.org/preface-design-of-everyday-things-revised-edition/ | Affordances define what is possible; signifiers show how people discover it, and matter more to designers | **Relevant sections read** (the signifier passage) |

For the site: a border is a **signifier**. Removing it does not remove the affordance; the area still responds to a tap.

## 2. The study that isolated one property

**Lücken, Bruder & Steinicke 2015**, "Evaluation von Buttons im Kontext des Gestaltungsstils Flat Design", Mensch und Computer 2015, pp. 307-310. https://dl.gi.de/handle/20.500.12116/7879
Access: **Full text read** (German, 4 pages, figures inspected).

- 332 online participants (18-70, mean 32), mouse. 18 mock shop pages, two buttons on each; measured which was clicked and how fast (§2).
- Six styles, each with and without shadow (Fig. 1): (1) text only, (2) outline, (3) grey fill, (4) fill plus outline, (5) bevel, (6) 3D.
- **Style 1 differed from all others** on reaction time (p < .001). **No other pair differed.** Shadow: no effect (p = .362).
- Approximate values **read from Fig. 2 by me** (no table is printed):

| Style | 1 text only | 2 outline | 3 fill | 4 fill + outline | 5 bevel | 6 3D |
|---|---|---|---|---|---|---|
| Times clicked, no shadow | ~155 | ~475 | ~515 | ~625 | ~645 | ~565 |
| Times clicked, shadow | ~120 | ~415 | ~615 | ~630 | ~605 | ~610 |
| Reaction time, s | ~6.5-6.8 | ~2.6-2.8 | ~2.3-2.7 | ~2.2-2.4 | ~2.4 | ~2.3-2.4 |

- Age: 40 and over were slower (3.43 s against 2.33 s), with a similar pattern; button-by-age interaction significant.
- **Authors' conclusion:** an outline around the area can be enough for a button.
- My reading of limits:
  - Grey fill **without** an outline did as well, so the property is "a visible area", not "a line".
  - Outline buttons were clicked less often than filled ones in the counts; no test is reported for counts.
  - Text with only a shadowed white box (style 1 with shadow) still did badly.
  - Reaction time is recorded for whichever button was chosen, so it is not a clean comparison.
  - Short paper, placeholder labels, no replication found.

## 3. Flat against traditional or 3D (bundled changes)

**Burmistrov, Zlokazova, Izmalkova & Leonova 2015**, INTERACT, LNCS 9297: 106-114. https://flatisbad.com/publications/Burmistrov-INTERACT15.pdf (on flatisbad.com, which appears to be the first author's own bibliography site)
Access: **Full text read.**
- 20 students (19 women), eye tracker, desktop. Click everything that looks clickable on screenshots (Table 4):

| | Traditional | Flat |
|---|---|---|
| Missed clickable items | 26.0% | 35.8% |
| False alarms | 16.6% | 28.0% |
| Time per screen area | 1.45 s | 1.65 s |

- Icon search 8.0 s against 15.4 s. Text search: no time difference (46.0 against 42.7 s).
- Limits: different pages in each set (174 against 132 areas), total page time was **lower** for flat, many properties differ.

**Moran (NN/g) 2017**, "Flat UI elements attract less attention and cause uncertainty". https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
Access: **Full text read.**
- **N = 71**, desktop eye tracking, 9 real web pages each made in a strong and weak version; each person saw one version of each. Task: say when you find where to click.
- Weak signifiers: **22% more time**, 25% more fixations (p < .05, paired t-test with **pages** as the random factor, so n = 9).
- Gaze patterns differed on **6 of 9** pages and looked nearly identical on 3 (low density, conventional layout, high-contrast target with space).
- One page: with the link styled as plain text, 9 of 24 stopped at the subheading; 25/29 against 12/24 went from heading to link.
- Caveats: not peer reviewed; "weak" bundles ghost buttons, static-looking links, contrast and depth; no absolute times or wrong clicks reported.
- Response to critics, https://www.nngroup.com/articles/response-criticisms-flat-design/ (**Relevant sections read**: first criticisms): the author concedes the headline was too broad and says the fault is weak signifiers, not flatness.

**Urbano, Guerreiro & Nicolau 2020**, Behaviour & Information Technology. https://doi.org/10.1080/0144929X.2020.1814867 (author copy: http://web.tecnico.ulisboa.pt/hugo.nicolau/publications/2020/Urbano-BIT-2020.pdf)
Access: **Full text read.**
- 20 younger (20-40) and 20 older (65-77), laptop and mouse; skeuomorphic, "skeuominimalist" and flat.
- "Click everything clickable", error rate, skeuomorphic to flat: younger 6% to 11%, older 10% to 25% (design effect significant). No design effect on time.
- Multi-page task errors: older 13% to 35% (significant); younger 9% to 6% (no effect).
- Icon search time, older: 11.3 s to 22.3 s.
- The in-between style was not clearly better than flat. Styles bundle many properties.

**Schneidermeier, Hertlein & Wolff 2014**, DUXU, LNCS 8517: 371-382. https://doi.org/10.1007/978-3-319-07668-3_36
Access: **Secondary account only.** Windows 7 against Windows 8, three experience groups; reported as favouring Windows 7. Two operating systems differ in far more than flatness. Sample sizes not verified.

**Spiliotopoulos, Rigou & Sirmakessis 2018**, MTI 2(2): 31. https://doi.org/10.3390/mti2020031
Access: **Abstract only** (the host returned 403). **A null result:** no effect of style on icon recognisability, task time or errors; most website hypotheses rejected; users rated flat as more usable.

**Xi & Wu 2018** (icon styles, visual search). https://doi.org/10.1007/978-3-319-60582-1_47
Access: **Secondary account only.** About icon search, not tappability; reported as not favouring skeuomorphic icons for speed. Do not cite it on clickability.

**Chen, Huang & Zhou 2020**, Applied Ergonomics 85: 103073. https://pubmed.ncbi.nlm.nih.gov/32174361/
Access: **Abstract only.** 24 older, 24 younger. Skeuomorphic icons searched faster; younger people still preferred flat ones. Icon search, not tappability.

**Creager & Gillan 2016** (shading gradients), https://doi.org/10.1177/1541931213601077 : **Secondary account only**; concerns finding shaded shapes, reported to favour medium or high contrast convex shading.

## 4. Crowd-labelling and models

**Swearngin & Li 2019**, CHI. https://arxiv.org/pdf/1902.11247
Access: **Full text read** (text; figures not inspected).
- **20,174 elements, 3,470 Android screens, 743 workers**, each element labelled tappable or not from a screenshot.
- People called 39% of non-clickable elements tappable and 10% of clickable ones not tappable.
- Model: mean precision 90.2%, recall 87.0%. On a balanced set about 82%/84%.
- Agreement: of 2,000 elements with 5 raters, 58% unanimous; Fleiss' kappa 0.52.
- Cues associated with "tappable": bright colours such as blue and red (against grey and white), fewer words (1.42 against 2.62 mean, log-transformed count), location, element type. Size differed little on average.
- **Observational.** Colour and placement were not manipulated.

**Schoop et al. 2022**, CHI. https://arxiv.org/pdf/2204.02448
Access: **Relevant sections read** (abstract, §2.2-4, part of §7-8).
- 18,667 elements, 3,218 screens, 5 raters each; only 44.4% unanimous.
- Pixel-only model: AUC 0.903, precision 91.5%, recall 80.2%.
- Attribution maps suggest text, and icons next to text, act as cues. The authors' saliency method explains correlations, not causes.

Both measure what people **think** is tappable, not what they do in use.

## 5. Links: underline and colour

**Obendorf & Weinreich 2003**, WWW. https://archives.iw3c2.org/www2003/cdrom/papers/refereed/p391/p391-obendorf.html
Access: **Full text read** (HTML).
- Study 1, **reading**: 12 people, 35 s per page. Correct and confident answers out of 20: plain text 11.58, translucent overlay 11.25, **blue underlined 9.08** (ANOVA p = .045; pairwise weak under Scheffé, p = .08). Colour and underline were not separated.
- Study 2, **finding**: 16 people. Links shown only while holding a key against always-visible blue underlines: time to first link 23.8 s against 18.1 s, wrong 5/48 against 0/48. But fewer wrong clicks when the answer was in the text (6 against 13 errors).
- Small pilot-style studies; the authors ask for replication.

**Tullis & Siegel 2010**, "Does underlining links help or hurt?", CHI EA, pp. 4069-4074. https://doi.org/10.1145/1753846.1754104
Access: **Secondary account only** (search summaries).
- Online, over 1,000 people, underlined or not on three pages. One hard find-the-link task favoured underlines; ratings did not differ; underlining slightly hurt when the answer was on the page. Advice reported: underline on navigation pages. Numbers not verified.

**Halverson & Hornof 2004**, "Link colors guide a search", CHI EA, pp. 1367-1370. https://hci.rwth-aachen.de/materials/conferences/CHI2004/2p1367.pdf
Access: **Full text read.** The copy is in a conference-materials folder on an RWTH Aachen server; I could not confirm it is an authorised copy, so replace or check it before citing the URL. 24 people searching 30 words in columns for a blue target; removing or distinguishing the red "visited" words sped search. About **visited against unvisited** colour, not link against text.

**WCAG** (rules, not experiments)
- 1.4.1 Use of Color (A), https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (**Full text read**): colour must not be the only way to mark a link. A link styled exactly like text does not fail this criterion, though the page notes it is likely poor usability.
- Technique G183, https://www.w3.org/WAI/WCAG22/Techniques/general/G183 (**Full text read**): a colour-only inline link needs 3:1 contrast with surrounding text.
- 1.4.11 Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (**Relevant sections read**: boundaries, examples): **a visible boundary is not required** when text, icon, position or context already identifies a control; it is still encouraged.

This is a real tension: WCAG permits a borderless text button; Lücken's borderless text did badly. A conventional toolbar is different from a lone label among shop-page content.

**Ghost buttons:** evidence is Lücken style 2 (clicked less than filled; times similar) and NN/g's bundle. I found no controlled study isolating ghost against filled with proper statistics.

**Age:** larger costs for older adults (Urbano; Chen on icons; Lücken slower overall past 40). Urbano's older group also had less technology experience, so age and experience are mixed.

## 6. What contradicts the popular telling

| Claim | What the sources say |
|---|---|
| "Flat design is 22% slower" | One consultancy study, 9 page pairs, weak signifiers of several kinds, time to find a target |
| "Buttons need shadows / 3D" | Shadow had no effect; outline or flat fill matched 3D on time (Lücken) |
| "Ghost buttons don't work" | Similar times; fewer clicks in one chart, untested |
| "Links must be underlined" | Helped one hard finding task, hurt reading in a small study; WCAG allows 3:1 colour |
| "Flat icons are unreadable" | Studies disagree, including a null |

## 7. What one slider can honestly move

**Cause: what surrounds one button label.** A discrete control, three positions: **Nothing**, **Outline**, **Fill**. These are Lücken styles 1, 2 and 3 without shadow (3 of the 12 tested variants).

- **App:** a fictional detail screen with several short text lines and one action label, same words and colour as the text.
- **Trace (a property of the screen, not of a person):** "Things that look the same as this button: 4 / 0 / 0".
- **Note must say:** "In one online study with 332 people, a label with no border or fill was clicked least and slowest. Outline and fill did not differ in speed. This screen shows the difference in looks, not your result."
- **Do not** make a continuous "flatness" or border-contrast slider: no intermediate values were tested.
- **Invented:** the screen, the lines of text, the count. Phone taps (the study used a mouse on web pages).
- **Never show:** a finger hunting, hesitating or tapping the wrong thing.
- **No playback needed** (same case as proximity and defaults).

**Check question:** "With colour removed, can you point to every control without trying it?" (Design heuristic, not a tested test.)

## 8. Help or manipulation

- **Help:** make every action look like one, and make things that do nothing not look like one.
- **Manipulation:** giving "Accept" a solid button and "Decline" bare text so it reads as not being a choice; adverts drawn as system buttons; hiding the cancel link as ordinary text.

## 9. This site's home list (bold titles, no underline)

- **No study read tested it**: a list where every line is a link, in a standard position, with space around it.
- Closest results cut both ways: borderless text did worst among buttons (Lücken); NN/g saw no gaze difference on sparse, conventional pages; WCAG does not require a boundary or, for this case, an underline.
- My judgment: an underline, or an arrow, is a cheap addition that removes the doubt, and would let the site follow its own advice. It is not required by the evidence.

## 10. Could not open or did not verify

Gibson 1979 and Norman's books (not opened); Spiliotopoulos full text (403); Schneidermeier, Xi & Wu, Creager & Gillan, Tullis & Siegel full texts (no authorised open copy found; flatisbad.com hosts copies of some of these, and those third-party copies were not used). No study found that isolates **placement** experimentally, or colour alone for tappability of buttons. Searches were not systematic.
