# Decisions for the second batch of six entries (2026-12-22)

**Build two, hold two, drop two.**

- **Build:** warning habituation and clickability.
- **Hold:** position bias and suggested amounts (the anchoring candidate).
- **Drop:** banner blindness and peak-end.
- **After these two, stop adding entries.** Finish the unread originals, then build `/check` and publish.

| Candidate | Decision | Page title | Principle | Rating | Slider |
|---|---|---|---|---|---|
| Warning habituation | **Build** | They click through the warning | Habituation | Conditional. Tested in interfaces. | Same-looking dialogs before this one |
| Clickability | **Build** | It isn't clear what's tappable | Signifiers | Thin. Tested in interfaces. | Edge around the control |
| Position bias | **Hold** | They pick what's near the top | Position bias | Conditional if revived | Place in the list |
| Anchoring | **Hold** | Not as "anchoring" | Suggested amounts | Conditional if revived | Suggested amounts |
| Peak-end | **Drop** | | | | |
| Banner blindness | **Drop** | | | | |

**Rule used:** the rating covers only the claim attached to the slider's cause, as in the first batch.

---

## 1. They click through the warning: build

- **Claim:** The more same-looking dialogs people have just dismissed, the fewer act on what is different in the next one.
- **Why rename:** "Without reading" isn't what the studies measured. They measured whether people acted on the changed text or proceeded.
- **Slider:** "Same-looking dialogs before this one", three positions: 1, 3 and 20. Initial 20. All three were tested in Bravo-Lillo 2014, which had no zero condition.
- **App:** A volunteer checks returned tools back in.
  - Every routine dialog is identical and says "Repair needed: No".
  - The last one looks the same but says "Repair needed: Yes".
  - No finger, button press or outcome is shown.
- **Trace:** One small tile per dialog, in order, with the changed line marked on the last tile.
  - Show two facts: "Same-looking dialogs before: 20" and "Lines that differ in the last one: 1".
  - The second fact never changes. The news is the same size, and only the run before it grows.
- **Playback:** Yes. Side by side, the changed line is obvious. The problem exists only when dialogs arrive one after another in the same place.
  - At 20, the trace starts with 17 tiles already filled, and only the last three routine dialogs play, then the changed one.
  - Keep one pace at every position. Never speed up the run to fit 20. That would add a second cause and could flicker.
  - Keep the gap between dialogs the same at every position, because a blank is the cause in the change blindness entry.
- **Fallback:** If playback adds nothing when you try it, keep the slider only.
- **Invented:** The app, the wording, the pace and the fixed place on screen. In the study, dialogs appeared at random places and their status line alternated between two routine texts.
- **Fix:** Remove the dialog that never has news, so the one that matters isn't the 21st. Offering undo instead is design guidance. We found no controlled comparison.
- **Evidence must include:**

| Dialogs before | 1 | 3 | 20 |
|---|---|---|---|
| Acted on the new text the first time | 50 of 106 (47%) | 43 of 107 (40%) | 24 of 114 (21%) |

  - Only the drop to 20 is clear. By my calculation, 1 and 3 don't differ reliably (p = .33), while 3 and 20 do (p = .002).
  - After a single dialog, about half already missed or ignored the new text. Repetition isn't the whole problem.
  - It was an artificial online task, not a security decision.
  - Design matters too. A redesigned Chrome warning raised adherence from 30.9% to 58.3%.
  - "Nobody reads warnings" is wrong. Most people heeded Firefox's malware and phishing warnings.
- **Before publishing:** The 87/55/76 field result comes from a workshop draft. Read the 2018 MIS Quarterly article, cite the draft as a draft, or leave it out.
- **Build risk:** Medium. The risks are pacing, flicker and fitting 21 tiles at 360 px.

## 2. It isn't clear what's tappable: build

- **Claim:** A control with no outline or fill can look like plain text. In one online study, buttons like that were chosen least and took longest.
- **Why Thin, not Conditional:** The slider moves one property, and one study isolated it (Lücken 2015, 332 people). The other studies change several properties at once, so they support the direction but not this cause.
- **Why build a Thin entry:** The cause is visible at once, the fix is cheap and it applies to every app. The page also shows that the site will say when evidence is thin.
- **Why rename:** "They can't tell" states a failure the study didn't measure. The proximity entry was renamed for the same reason.
- **Slider:** "Edge around the control", three positions: None, Outline and Fill. Initial None. All three were tested. Don't add shadow or a "flatness" scale.
- **App:** A loan detail screen with five short lines in one text style. One of them is the control.
  - Only its edge changes. Its words, size and text colour stay the same.
  - Use nouns for every line, such as "Renewal" and "Late fees". A verb would be a second cue.
- **Trace:** "Plain lines that look the same as the control": 4, 0, 0. It names the control at every position. This describes the screen, not a person.
- **Playback:** Slider only. Nothing happens over time, as with proximity and defaults.
- **Invented:** The screen, its lines and the count. The study used a mouse on mock shop pages, not taps on a phone.
- **Fix:** Give each control something that no plain text on that screen has. An outline or a light fill is enough.
- **Evidence must include:**
  - Each page showed two buttons, so "chosen least" means against another button. Times cover only the button people chose.
  - Outline, fill and 3D styles did not differ reliably in time, and shadow made no reliable difference.
  - Don't print click counts. They were read off a chart.
  - WCAG does not require a visible boundary when text or position already identifies the control.
- **Overlap:** Small. "They miss the control" is about hitting a control people already recognise.
- **Build risk:** Low.

### Does the site's own home list break this rule?

**Not by the page's own test, though it is a fair question. Leave the list as it is.**

- **Against it:** With the underline gone, only bold type, dividers and position suggest that a row is a link. Links elsewhere on the site are still underlined.
- **For it:** Every row is a link, and no plain text in the list shares the titles' look. The demo's count would be 0.
- **Evidence:** No study we read tested a list like this. The nearest hint is that NN/g found similar gaze patterns on 3 of 9 pages, which were sparse and conventional.
- **Do this:** Word the fix as above, not as "outline every control". Add one line to the page's limits: "A list where every row is a link, like this site's home page, may not need an outline. We found no study that tested one."

---

## 3. Position bias: hold

- **The evidence is good.** In Joachims 2007, people often clicked the first result even when the second was the better match (with the top two results swapped, 10 clicks to 7 for the first; in normal order, 5 to 2).
- **The entry doesn't add enough:**
  - **The slider and the trace say the same thing.** The item moves to 5th, and the trace says four are above it.
  - **The fix is already published.** The choice page says: "If one option fits best, put it first and say why."
  - **It would look like the choice demo,** which already reorders a list of drills and charts their places.
- **Overlap with defaults is small.** A preset is recorded without a choice, while a top item still has to be picked.
- **Use the evidence now:** Add the Joachims result to the choice page as support for that step.
- **Rating if revived:** Conditional, not Strong. It holds for ranked results. In one menu study both ends did better than the middle, with no advantage for the top. In the Expedia experiment, position changed clicks but not purchases once people had clicked.
- **What would change it:** You find a list in your own apps whose order you never chose, and the Craswell and Ursu papers are read in full. Then show a list where the best match stays the same while the top place goes to a worse one.

## 4. Anchoring through tip buttons: hold

- **It would be honest only under another name.** Buttons also work as a menu and a hint about what is normal. Calling the result "anchoring" claims a mechanism the study doesn't isolate.
- **"Under one point" hides the larger effect.** From the online appendix, with 20/25/30% buttons instead of 15/20/25%:
  - The average tip rose 0.56 to 0.59 points.
  - Riders leaving no card tip rose 2.8 to 3.1 points, from a base of 4.7%. That is over half as many again.
  - Use of any suggested button fell 9 to 10 points, from 62%.
- **The vendor comparison isn't randomised, and it isn't the paper's only design.** The appendix also describes a comparison within one vendor, at the $15 fare where its buttons switch from $2/$3/$4 to percentages. The article may be stronger than our notes suggest.
- **The demo is weak.** It could only draw arithmetic: the same bill with different button amounts.
- **No better cause was found.** Unrelated numbers failed to replicate. Price order rests on thin evidence. Crossed-out prices would need invented values.
- **What would change it:** Both of these:
  1. The full Haggag & Paci article and the randomised laundry-app study (Alexander et al. 2021) are read.
  2. One of your apps suggests an amount. Without that, there is no fix for you to take.

## 5. Peak-end: drop

- **It fails the publishing rule.** The one close interface study (Cockburn 2015) has been read only as an abstract.
- **Reading it probably won't rescue the entry:**
  - **It breaks "one slider, one cause".** Changing the end alone did nothing reliable, and neither did the peak alone. Only both together did.
  - **The famous version is weak.** The average predicts memory about as well as peak and end.
  - **The fix conflicts with another page.** Ending easy with the same total work means putting hard steps earlier. "They quit partway" warns about a survey that did that and showed slow early progress.
- **What would change it:** An interface study in which changing only the ending changed what people did later.
- **Don't publish** r = 0.581. It hasn't been checked against the paper, and we haven't seen what the paper's correction changes.

## 6. Banner blindness: drop

- **The slider would join separate studies into one scale.** Two positions come from a test with 6 people. The third comes from other experiments with other tasks.
- **Even the two tested positions don't separate.** Items were found in 6 of 12 tries at the very top and 8 of 12 just above the menu. The thesis passage reporting this gives no test between them.
- **The popular cause isn't shown.** The one controlled comparison of looks found no reliable difference.
- **Why Thin is acceptable for clickability but not here:** Clickability has one study that varied the slider's cause directly, with 332 people. Here, no study moved the same useful item from outside a list to inside it.
- **What would change it:** A controlled study that does exactly that, with far more than 6 people.

---

## Replacement candidates (from memory, nothing checked)

Research these only if you want more entries after publishing.

1. **"The error comes at the wrong time".** Slider: when the error appears (while typing, on leaving the field, or on submit). It is an interface property, it happens over time, and most apps have a form.
2. **"The prompt breaks their task".** Slider: where in a task a prompt arrives (mid-step or between steps). The likely fix is to move rating and permission prompts to a natural break.

## Build order

1. **They click through the warning.** It has the better evidence and the only open design question, which is whether playback earns its place.
2. **It isn't clear what's tappable.** It is static, low risk and close to the defaults demo.
3. **Add the Joachims result to the choice page.**
4. **Unread originals, `/check`, then publish.**

No player or `Demo` interface change should be needed. Named positions and `durationMs: 0` already work in the defaults demo.

## Edits needed in DESIGN.md

- Add the two new rows to section 5 and update the count from 8 to 10.
- Record the holds and drops with their reasons, so they aren't reopened without new evidence.
- Record that a Thin entry is allowed only when at least one study varied the slider's cause directly.

## Checked and not checked

- **Checked against the paper text:** Bravo-Lillo's method and counts, Lücken in full, Joachims Table III, the Haggag & Paci appendix, Benway's Table 1, the Vance draft's 87/55/76 and the Chrome 30.9% and 58.3%.
- **My calculations:** The p-values for 1, 3 and 20 dialogs (Fisher's exact test), the banner counts of 6 and 8, and "over half as many again".
- **Taken from the research sheets:** Everything else, including the Firefox, NN/g, WCAG, Expedia, menu-study and peak-end statements.
- **Not rendered:** Neither layout has been drawn. The 21 tiles at 360 px are the first thing to test.
