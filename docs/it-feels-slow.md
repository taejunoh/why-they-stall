# "It feels slow": build spec

**Decision:** the slider changes one thing, the time from tap to first visible change. In this demo, that change is the result itself. There is no acknowledgement toggle, because that would be a second cause. Acknowledgement appears only in the before/after.

## 1. App and action

**Tool Library** is a neighborhood tool-lending app. The name is a generic category; always label it "Fictional app".

| Entry | Screen |
|---|---|
| Target size | Reserve button |
| Grouping | Pickup form |
| Unnoticed change | Pickup time |
| Memory | Shelf code |
| Choices | Drill list |
| Defaults | Reminder setting |
| Progress | Borrower card sign-up form |

This entry uses the "Cordless drill" page. Tapping **Reserve** changes the button to **Reserved** and adds "Pick up Thursday, 5 pm" below it.

## 2. Demo

`cause = { label: "Time until the screen responds", min: 0, max: 3, step: 0.1, initial: 2, unit: "s" }`, `durationMs = 4500`

Let `d = Math.round(value * 1000)`, with `t` in ms.

| Time | App | Trace |
|---|---|---|
| 0–600 | Idle | Axis, 0–3 s after the tap |
| 600–1000 | Fingertip moves to the button | Same |
| 1000 | Contact ring until 1120; **no pressed state** | "Tap" mark at 0 |
| 1000 to 1000+d | Unchanged; fingertip rests beside the button | Line grows to `t-1000`, labeled "No visible response" |
| ≥ 1000+d | Result swaps in, with no transition | Line stops at `d`; "Result" mark |

- **No cliff:** only line length varies with `d`. Color, thickness and opacity stay constant. Ticks sit at 0, 1, 2 and 3 s only.
- **No second tap:** drawing one would invent a moment when people give up. The note covers it.
- **Note under the demo:** "Illustration, not evidence. The line shows time, not how people feel. Some people may tap again while they wait; we don't show when, because that would be a guess. The 3-second maximum only keeps the demo short."
- **Playback:** play once when at least 95% of the drawing is visible, because the trace is at the bottom. While the slider moves, seek to 4500. After 400 ms without input, play once from 800. Pause when the tab is hidden.
- **Reduced motion:** show the stills and play only on request. Slider changes only seek.

Split the module so stills can render at build time without a DOM; `mount().seek` uses both functions:

```ts
frame(t: number, value: number): FrameState   // pure
renderSvg(state: FrameState): string          // pure
```

## 3. Stills and `describe`

| t | value | Caption |
|---|---|---|
| 1300 | 0.1 | The result appears 0.1 seconds after the tap. |
| 2300 | 2.0 | Same tap, longer delay. After 1.3 seconds, the screen still looks the same. |
| 4500 | 2.0 | The result appears 2.0 seconds after the tap. Only the delay changed. |

- **Above 0:** "The reservation appears {v} seconds after the tap. Until then, the screen looks the same as before."
- **At 0:** "The reservation appears at the moment of the tap."
- Use one decimal. Never use "fast", "slow", "instant", thresholds or predicted behavior.

## 4. Page copy (draft)

**It feels slow**
Response time

When the screen stays the same after a tap, nothing tells people the tap worked, and a longer gap can make the result feel less connected to what they did.

**Why it happens**
We use timing to connect an action with its result. Later researchers report that in a 1989 lab study, people could not tell that their action caused a result when it came more than 2 seconds later. Timing is not everything: when people expect a delay, this effect can disappear.

**What to do**
1. Change something at the point of the tap right away, such as the button label.
2. Show the result in the same place.
3. If the work takes longer, say what is really happening. Show progress only if you can measure it.
4. Make a second tap harmless. It should not create a second reservation.
5. Measure from the tap to the visible change, on a slow phone and network. Then shorten it.

**Example (fictional app)**
*Before:* You tap Reserve. The button stays the same until the reservation is confirmed.
*After:* The button changes to "Reserving…" right away, then to "Reserved" once it is confirmed. If it fails, it says "Not reserved. Try again."
The confirmation takes the same time in both. This is an example, not a measured result.

**Evidence: Conditional. Extended to interfaces.**
The link between delay and cause comes from lab studies, not everyday apps. Studies of collision animations, with delays under half a second, found no single cut-off. Ratings of cause fell as the delay grew. In one 2025 study they stopped falling after about 0.07 seconds and stayed moderate. Small lab studies also found that the way a progress bar moves or looks can change how long a wait seems.

*Common misquote:* "Responses must take less than 400 ms." This is often credited to a 1982 IBM paper, but we did not find that limit in it. The paper reports that programmers did 180 transactions per hour at 3 seconds and 371 at 0.3 seconds. It takes these numbers from an earlier IBM study and does not say how that study was run. IBM sold computers. The popular 0.1, 1 and 10 second limits are useful guidance, not new test results.

**When not to use this**
Faster is not always better. One 2011 review suggests that conversation-like tasks may need some delay. In a lab study of mock travel sites, 62–63% preferred a 30- or 60-second wait that showed the work over instant results. With only a progress bar, 42% and 23% did. The work shown was simulated. In a mock dating site, when the result was poor, showing the work made people rate the service lower.

Showing real work is honest. Fake steps, added delay, or progress that does not match the work is manipulation. Never say something is done before it is.

**Check your app**
After every tap, does the screen show right away, and truthfully, that the tap was received?

## 5. Edge cases and tests

- **Purity:** visit `(t, value)` pairs in shuffled order; the SVG strings must match.
- **Boundary:** at d = 0, 100, 2000 and 3000, the result is absent at `999+d` and present at `1000+d`.
- **Silence:** from 1000 to `999+d`, the app group's markup, excluding the fingertip overlay, equals idle.
- **No cliff:** across all 31 values at t = 4500, only line length, result position and value text differ.
- **d = 0:** Tap sits above the axis and Result below, so they never overlap.
- **Floats:** 0.1 steps give whole multiples of 100 ms.
- **Browser:** no autoplay with reduced motion; full keyboard use; no overflow at 360 px; targets at least 44 px; stills and copy remain without JavaScript.
- **Screen reader:** `aria-valuetext` reads "2.0 seconds"; announce `describe` on `change`, not on every `input`.

**Before publishing (doesn't block the prototype):** read the originals known only from abstracts or secondary sources (Shanks, Buehner & May, Dabrowski & Munson) and Miller 1968. Check the spelling "Thadani" or "Thadhani" on the IBM paper; DESIGN.md and your brief differ. Add sources and check dates.
