# Decisions for the six remaining entries (2026-12-22)

**Keep all six.** Drop none and merge none.

- "They quit partway" gets a new cause: goal gradient becomes early progress feedback.
- "They can't see what belongs together" gets a new title.
- Four planned animations change because they drew invented behaviour: scattered dots, missed changes, dropped items and people switching sides.
- The choice demo keeps its design and gets text changes only.

| Page title | Principle | Rating | Slider |
|---|---|---|---|
| They miss the control | Touch accuracy | Strong. Tested in interfaces. | Button height |
| It isn't clear what belongs together | Proximity | Strong. Extended to interfaces. | Label's gap to its own date |
| They didn't notice the change | Change blindness | Strong. Tested in interfaces. | Blank before the new screen |
| They forget between screens | Working memory | Strong. Extended to interfaces. | Details to carry over |
| They accept what's preset | Defaults | Conditional. Tested in interfaces. | Preset answer |
| They quit partway | Progress feedback | Conditional. Tested in interfaces. | What the bar shows at halfway |

**Rule used:** the rating covers the claim attached to the slider's cause, as in the choice entry.

---

## 1. They miss the control

- **Claim:** On a touchscreen, the smaller a control is, the more taps land outside it.
- **Name:** Drop Fitts's law as the principle. It predicts time at a roughly fixed miss rate.
- **Time claim:** None in the summary, demo or advice. Fitts appears only under "Common misquote".
- **Slider:** "Button height", 2, 4, 6, 8 and 10 mm, initial 4. All five heights were tested in Yamanaka & Usuba 2020, Experiment 1.
- **App:** A full-width Reserve button shrinks in height, drawn enlarged. Full width matters because the study used horizontal bars.
- **Trace:** No dots. Draw one sideways bell curve beside the button, on the same vertical mm scale.
  - Use σ² = 0.0154H² + 1.0123, where H is the height in mm.
  - Fill the area beyond the button's edges with ink. That area is the model's share of misses.
  - Don't draw a "95% band". It appears to become safe at about 4.5 mm, and that number comes only from choosing 95%.
- **Check on the model:** I recomputed its hit rates and they match the paper's.

| Height | 2 mm | 4 mm | 6 mm | 8 mm | 10 mm |
|---|---|---|---|---|---|
| Model hits | 67% | 93% | 98% | 99.5% | 99.8% |
| Observed hits | 72% | 93% | 97% | 98% | 99.8% |

- **Exception to approve:** This is the only demo that draws human behaviour. It is a named, fitted curve at tested sizes, so I read it as allowed under "no invented measurements".
- **Invented:** The app, taps centred on the button, a perfectly normal shape, and heights between the tested ones during playback.
- **Note must say:** 12 seated students used an index finger. In a 2006 study of standing thumb use, errors stopped falling reliably only from about 9.6 mm.
- **Why motion:** The button shrinks a lot while the curve barely narrows. That difference in rate is the lesson.
- **Playback:** Start from the far end of the range, so no position is static.
- **Fix:** Make the tappable area at least 44 pt or 48 dp high, even if the visible label is smaller. Present these as platform guidance, not research thresholds.
- **Build risk:** Low. A rough render was legible at every size.

## 2. It isn't clear what belongs together

- **Claim:** People tend to see closer things as a group, so a label should sit clearly nearer its own value than any other.
- **Is "Strong, Extended" fair?** Yes, if the claim stays about perception.
  - "Strong" covers grouping by relative distance. "Extended" covers forms.
  - The page must say: "We found no study that counted wrong pairings in forms. In one small eye-tracking article, people paired labels correctly even across large gaps, but took longer."
- **Why rename:** "They can't see" states a failure that the only form evidence contradicts.
- **Slider:** "Label's gap to its own date", 5 to 19 units, step 1, initial 5. The two gaps always add up to 24, so equal is 12. Show both, for example "5 below, 19 above".
- **App:** The pickup form, scrolled so the list is cut off at both ends. Otherwise the first and last rows give the pairing away.
  - Use plain text with no boxes, lines or colour differences.
  - Choose labels and dates that make sense in either pairing.
  - Only the labels move.
- **Trace:** Two lines, "to its own date" and "to the date above", crossing where the gaps are equal.
- **Invented:** The form and gap sizes. Show no wrong entry, percentage or "clear enough" line.
- **Why motion:** The dates stay still while the same label moves from one to the other.
- **Playback:** Pause at the start, at equal and at the end. Labels moving together can group with each other, so the reader should judge while they are still.
- **Fix:** Make the gap above a label clearly larger than the gap below it.
- **Build risk:** Low to build, medium on motion value. Static frames already explain much of it. If playback adds nothing, keep the slider and remove the playback.

## 3. They didn't notice the change

- **Claim:** A change is easy to miss when the screen goes blank at the same moment.
- **Decision:** Use disruption, not distance from gaze. Distance would need an invented gaze point and fall-off, and we found no interface study that measured it.
- **Slider:** "Blank before the new screen", three positions: none, 0.1 s and 0.5 s. Initial 0.5.
  - None and 0.5 s match Head 2015, where 75.22% and 16.89% clicked the right element.
  - 0.1 s is close to Rensink's 80 ms, but that was repeated flicker with photos.
- **Leave out "page reload" as a position.** Head found 69.96%, not reliably different from an instant change. Put it in the text as a correction to the popular claim.
- **App:** A pickup details screen with six rows. Only the pickup time changes, from 5 pm to 3 pm, once.
- **Trace:** Six lanes over time, one per row, with a mark whenever that row disappears or changes. In place gives "1 of 6". Either blank gives "6 of 6". This describes the drawing, not the viewer.
- **No quiz:** Don't ask "Did you see it?" The description names the change from the start. The note says: "You may see it easily, because we told you where to look."
- **Slider disruption:** While dragging, show t = 5000, where the app looks the same at every value. Then play from 0, with at least 1.5 s of stillness before the change.
- **Flash safety:**
  - The blank is the app's own white with the content removed. It is never grey or black.
  - Allow no large dark or red fills. Only the text pixels change, so the area should stay far below 21,824 px², even when scrubbing.
  - Add a test for the fills. No loop.
- **Invented:** The screen and the change. No detection rate goes in the demo.
- **Why motion:** The cause is what happens at one instant. Stills show before and after side by side, which removes the problem.
- **Fix:** Update the value in place and keep everything else still. If the screen must reload, state the change in words: "Pickup moved from 5 pm to 3 pm."
- **Don't promise** that animation or a highlight fixes it. We found no controlled study showing that.
- **Evidence note:** Head is a master's paper without peer review, and Davies & Beeharee is known only second hand. Say both.
- **Build risk:** Medium, because of timing, flash safety and wording.

## 4. They forget between screens

- **Claim:** The more unrelated details people must carry to the next screen, the less accurately they recall them.
- **Slider:** "Details to carry over", 1 to 6, initial 5. That avoids starting on 4 or ending on 7.
- **App:** Screen A shows unrelated details, such as shelf, locker, gate code, deposit, closing time and tool tag. It is then replaced by screen B, with one blank field per detail.
- **Trace:** One line per detail for the time when no screen shows it, plus the count "Held only in memory: 5".
  - Use names only, never values. Values would let the reader look back.
  - Lines don't fade, and each has the same length.
- **How to show loss:** Don't. Show the load. The fields stay blank, and the note says: "We leave them blank because we can't say which details someone would lose, or when."
- **Invented:** The details, the screens and the switch time. Say that screen A can't be reopened.
- **Why motion:** The details are gone when they are needed. Stills put both screens side by side, which is the fix.
- **Fix:** Show or fill in the details on the screen that needs them.
- **Text must include:** 7±2 is not a menu limit, and neither 4 nor 7 is an interface limit.
- **Build risk:** Low to medium. The main risk is fitting six rows at 360 px.

## 5. They accept what's preset

- **Claim:** A preset can change what gets recorded, but by how much varies widely, and recorded is not the same as done.
- **Slider:** "Preset answer", three positions: "Don't remind me", "Neither" and "Remind me". Initial is "Remind me".
- **App:** The reminder setting, with two radio options and Save. A toggle can't show "not set". The same fingertip path taps Save every time and never touches an option.
- **Result:** "Reminder off", "Choose one to save" or "Reminder on".
- **Trace:** Three facts appear in order: option tapped (no), Save tapped (yes), and what was recorded.
- **No people switching sides.** The studies compared different groups, so that picture would be invented.
- **No numbers in the demo.** The size is the unsettled part, and organ donation figures don't transfer to a reminder. Put both sets in Evidence:

| Agreed to donate | Opt-in | Must choose | Opt-out |
|---|---|---|---|
| Johnson & Goldstein 2003 | 42% | 79% | 82% |
| 2023 replication | 62.5% | 69.7% | 73.5% |

- **Invented:** The screen and the person who skips the options. The note says: "This shows what happens if someone taps Save without choosing. It does not show how many people do."
- **Why motion:** Identical actions end in three different records. This is the weakest motion case of the six.
- **Fix:** Preset what most people would pick if asked. If you don't know, or it costs money or shares data, preset nothing and ask.
- **Build risk:** Low to build, highest chance of falling back to a slider without playback.

## 6. They quit partway

- **Claim:** In long web surveys, more people quit when the progress bar moved slowly at first.
- **Decision:** Move to early progress. The goal-gradient studies mostly measure pace among people who finished. In Kivetz's café study, 73 unfinished cards showed no linear speed-up.
- **Screen change:** Replace the stamp card with the borrower card sign-up form.
- **Slider:** "What the bar shows at halfway", 10% to 50%, step 10, initial 20.
- **Guard against faking:** The range stops at 50%, where the bar matches the work. No position runs ahead.
- **App:** Ten equal questions pass at a steady pace. Only the bar changes: shown = work^k, where k = ln(value) / ln(0.5).
- **Trace:** Shown progress against work done, with the gap shaded. At 50% the lines meet.
- **Invented:** The form, the curve and the middle positions. Nobody is shown quitting.
- **Why motion:** The bar crawls while questions go by, then rushes at the end. This is the strongest motion case of the six.
- **Fix:** Make the bar count the work, not the pages.
- **Text must include:**
  - Quit rates in Conrad's first experiment were 21.8% (slow start), 14.4% (steady), 12.7% (no bar) and 11.3% (fast start).
  - Neither the steady nor the fast-start bar differed reliably from no bar, so adding a bar is not a proven way to keep people.
  - A bar that runs ahead misleads people. The 2013 review's authors also question its ethics.
  - The evidence is long surveys, not sign-up or checkout.
- **Don't publish** the car wash figures (19% and 34%) until the original is read.
- **Build risk:** Low.

---

## The choice demo and Greifeneder 2010

**Text changes only. Don't add drills.**

- **The cause survives.** The demo shows that more differences stop the list giving one answer. That is arithmetic and holds for six drills.
- **"Harder" keeps some support.** With six options, average complexity rose from 2.75 to 3.65 out of 9 when attributes went from 1 to 6. The paper reports the overall effect of attributes, not that specific comparison.
- **What fails is any hint of lower satisfaction at this size.** Average satisfaction there was 6.88 and 7.68, so not lower.
- **More drills would make it worse.** Matching the study needs about 30, which won't fit at 360 px. It would also bring back the popular "too many options" story.

**Do this:**
1. Use the replacement text and source entries in `built-entries-gaps.md`.
2. Add to the demo note: "In the closest study we found, people choosing from six options were not less satisfied when there were more differences."
3. Keep "Mixed. Extended to interfaces."

## Build order

1. **Text corrections to both built pages.** They contain known errors.
2. **They miss the control.** It has solid evidence, clear motion and low risk.
3. **They quit partway.** It has the strongest motion.
4. **They forget between screens.** It sets up the two-screen switch and the lanes-over-time trace.
5. **They didn't notice the change.** It reuses those lanes and needs the most care.
6. **It isn't clear what belongs together.**
7. **They accept what's preset.**

The last two have the weakest case for playback. By then you will have four more entries to judge them against.

No player or `Demo` interface change is needed. `format` and `speak` can turn positions 0, 1 and 2 into names.

## Edits needed in DESIGN.md

- Replace the six rows in section 5 with the causes and ratings above.
- Change blindness row: replace "no flicker" with "content disappears once on the same white background".
- Update the screen list in `docs/it-feels-slow.md`: the progress entry uses the sign-up form, not the stamp card.
- Record two decisions: no demo draws loss, quitting or switching sides, and the touch curve is the one sourced exception.

## Checked and not checked

- **Checked against the paper text:** the touch model and observed rates, Head's method and results, Conrad's rates and bar design, Villar's slow-start result, Penzo's pairing result, and Greifeneder's six-option averages.
- **Rendered roughly:** entries 1 and 2 only. The other four layouts are untested.
- **Conflict inside Head 2015:** the results section says reload and instant did not differ reliably in accuracy, but the discussion calls them different. Use the results section.
