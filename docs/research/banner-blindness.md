# Banner blindness ("They skip it as an ad"): source-checked fact sheet (compiled 2026-12-22)

Access levels: **Full text read** / **Relevant sections read** / **Page summary read** / **Abstract only** / **Secondary account only**.
Figures and images were not inspected; numbers come from text and tables. "My calculation" and "my reading" are not the authors' claims.
Downloads and extracted text: a temporary folder, not kept (scratch space, may be cleared).

## 0. Recommended rating (my judgment)

| Claim | Rating | Label |
|---|---|---|
| People searching for something give little attention to ads | **Conditional** | Tested in interfaces |
| An item set apart from the list being searched is easier to miss than one inside it | **Thin** | Tested in interfaces |
| Looking like an ad is what makes real content get skipped | **Thin** | Tested in interfaces |

**The only slider I can support is the second claim, so rate the page Thin.** Reasons:

- The effect of looking like an ad was not separated well. The one controlled comparison of looks found no reliable difference (Benway, Experiment 2).
- The placement result rests on small, old experiments (6 people in the key one).
- The stronger evidence (task and location effects) is mostly about real ads, not genuine content mistaken for ads.

If the page cannot accept Thin, hold the entry. Do not borrow the fame of "banner blindness" to rate it higher.

## 1. The original studies

### Benway & Lane 1998, "Banner blindness: Web searchers often miss 'obvious' links", Internetworking 1.3
https://web.archive.org/web/2004id_/http://www.internettg.org/newsletter/dec98/banner_blindness.html (archived copy; the original domain is now an unrelated page). **Full text read** (figures not seen).

- Exp. 1: **6** web-experienced adults, 24 searches, 4 reported here as banner tasks. Red banners found **58%** vs **94%** for text-menu controls, t(5) = 2.80, p = .03.
- Exp. 2: **72** students. Helpful "banners" were large text, small blue link-style text, or graphical; grouped with the menu or the title by a shared grey background.
  - Time: 5.51 s with a helpful banner vs 6.02 s with an irrelevant one, p = .38. No advantage for any format or grouping.
  - **17 of 71** recalled seeing any helpful banner. By cell: small text 2/12 and 4/11, large text 4/12 and 4/12, graphical 3/12 and 0/12 (menu vs title grouping).
  - Irrelevant ads: 20% recalled seeing any ad. Animation and grouping had no effect on recognition.
- The authors' own preliminary note: a yellow-highlighted item **inside** the menu was not missed and seemed to be chosen more.

### Benway 1999, PhD thesis, Rice University (the full version)
https://repository.rice.edu/items/a36b4ff2-3e0c-404c-b797-c223443e7a4a. **Relevant sections read** (abstract; method, results and discussion of Exp. 1–3; Exp. 4 results and discussion; general discussion). Scanned; I ran OCR.

- Exp. 1, Table 1 (p. 11), 6 subjects, share of banner targets found (controls 93.8%):

| Placement | Category pages | Item pages | Mean |
|---|---|---|---|
| Red banner at the very top (high) | 33.3% | 66.7% | **50.0%** |
| Red banner just above the menu (low) | 50.0% | 83.3% | **66.7%** |
| Graphic to the left of the menu | 50.0% | 100% | **75.0%** |

  - The abstract states that higher banners were missed more. The overall banner-vs-control test is reported (t(5) = 2.64, p = .046); **I found no test of high vs low** (pp. 10–13). My calculation: one trial per person per cell, so 50.0% vs 66.7% is 6 vs 8 finds out of 12.
  - The newsletter's 58% matches the mean of the two red-banner rows; the thesis mean for all six cells is 63.9% (my reading).
- Exp. 3 (pp. 51–59), 33 students: two identical links in one result list. A yellow background on the top one: chosen by **100%** vs 85% with no emphasis. Very large text did not raise selection and slowed choice.
- Exp. 4 (pp. 61–70), 93 students: yellow on the top item of the list, 32 of 60 chose it (53%, chance 33%); in the middle, 26 of 60 (43%, not significant).
- Author's reading (p. 71): features of the object probably are not the cause; its relation to the rest of the page is.

### Benway 1998, HFES Proceedings 42(5): 463–467
https://doi.org/10.1177/154193129804200504. **Abstract only.** Same claims as the thesis abstract.

**Against the popular telling**
- The original items were **not ads**. They were helpful links the designer had made stand out.
- "Banners were missed" means people did not use or recall them. No eye tracking.

## 2. Later studies

### Task and goal

| Study | Setting | Result | Access |
|---|---|---|---|
| Pagendarm & Schaumburg 2001, J. Digital Information 2(1), https://jodi-ojs-tdl.tdl.org/jodi/article/view/jodi-37/38 | 32 students, 16 animated banners; searching vs browsing | Recognition confidence (0–4) 0.75 searching vs 1.52 browsing, p < .01; products recalled 0.06 vs 1.00. Authors: searchers may have looked at the paper task sheet more, so exposure differed; no distractor ads | Relevant sections read (abstract, method, results, discussion, limitations) |
| Resnick & Albert 2014, IJHCI 30(3): 206–219, https://doi.org/10.1080/10447318.2013.847762 | E-commerce home pages, banner on the right or above the navigation; goal vs free viewing; eye tracking | Blindness strongest for **right-side** banners and **goal-directed** tasks; not explained by appeal or familiarity | Abstract only |
| Simonetti & Bigné 2023, Spanish J. Marketing 28(1): 3–20, https://doi.org/10.1108/SJME-11-2022-0236 | 100 people, three banners inside page content; reading vs finding where to click | Banners disregarded during focused reading; recognized without full attention | Abstract only (publisher returned 403) |

### Do people look, and what does it cost?

**Burke, Hornof, Nilsen & Gorman 2005, TOCHI 12(4): 423–445**
https://thoughtcrumbs.com/publications/ToCHI04.pdf is the **September 2004 submission draft**, marked "do not cite or distribute". Check any printed number against the published version (https://doi.org/10.1145/1121112.1121116, **Abstract only**). Draft: **Relevant sections read** (§1–4 and most of §5).

- Exp. 1 (12 adults, word search): banners caused no significant overall slowing. A target **sandwiched between two flashing-text banners** took **75% (4.3 s) longer**, F(1, 298) = 7.0, p < .01; not seen with other banner types or one adjacent banner.
- Exp. 2 (24 students, news headline search), search time with grey / static ad / animated ad:
  - Exact match: **2,040 / 2,169 / 2,193 ms**, F(2,46) = 5.5, p < .007. Static equals animated.
  - Semantic match: 6,065 / 6,210 / 6,110 ms, not significant.
  - Banners fixated in **11.7%** of trials; grey blocks about as often (8.8%) as ads (13%).
  - A banner placed **inside the headline rows was fixated more** than one in the fixed top slot, F(1,16) = 6.73, p = .02 (exact search: 58 vs 10 trials).
  - Memory: hits 20.1%, false alarms 20.2%. Static ads were remembered better than animated ones.

So "nobody sees ads" and "ads cost nothing" are both wrong.

**Other work**

| Study | Result | Access |
|---|---|---|
| Drèze & Hussherr 2003, J. Interactive Marketing 17(4): 8–23, https://doi.org/10.1002/dir.10063 | Eye tracking plus survey: people avoid looking at banners; banners still affect recall and awareness | Abstract only |
| Hervet, Guérard, Tremblay & Chtourou 2011, Applied Cognitive Psychology 25(5): 708–716, https://doi.org/10.1002/acp.1742 | Text ads on a non-search site: **most participants fixated the ads at least once**; ads matching the content were remembered better | Abstract only |
| Simola et al. 2011, J. Exp. Psych: Applied 17(2): 174–190, https://doi.org/10.1037/a0024042 | Salient ads **did draw gaze and disrupt reading**, more in free browsing; an ad to the right drew attention on onset | Abstract only |

### Text ads and location

Owens, Chaparro & Palmer 2011, J. Usability Studies 6(3): 172–197, record https://soar.wichita.edu/items/7963d6cc-ef2a-4601-8f88-a57843c9563c. **Abstract only** (the publisher's PDF link returns 404).

- Information in text ads on the **right** was missed more often than in text ads at the **top**. Search type (exact or semantic) also mattered.

### NN/g eye tracking (practitioner research, not peer reviewed)

- Pernice 2018, https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/. **Full text read** (images and videos not seen). Names three triggers, including for genuine content: **ad positions** (top, right rail), **ad-like treatment**, **closeness to ads**; adds that on phones, inline ads are hard to avoid and large standout blocks can be taken for ads. One example: 26 people on one page barely looked at top and right ads; on another page 1 of 148 fixations landed in the right rail. No controlled comparison, so none of the three triggers is isolated.
- Nielsen 2007, https://www.nngroup.com/articles/banner-blindness-original-eyetracking/. **Relevant sections read** (banner blindness and ad-fixation sections). Text ads on search result pages **do** get a fair number of fixations; ads that look like native content get more.

### Native ads (the reverse case: an ad taken for content)

| Study | Result | Access |
|---|---|---|
| Wojdynski & Evans 2016, J. Advertising 45(2): 157–168, https://doi.org/10.1080/00913367.2015.1115380 | Middle or bottom disclosure and the words "advertising" or "sponsored" raised recognition | Abstract only |
| Wojdynski 2017, J. Interactive Advertising 17(2): 150–161, https://doi.org/10.1080/15252019.2017.1370401 | N = 242 and 90: larger, higher-contrast, explicit labels, placed inside the story, were recognized more | Abstract only |
| Amazeen & Wojdynski 2018, Journalism, https://open.bu.edu/server/api/core/bitstreams/b31160f7-80a6-4717-a03c-0f509622edfe/content | N = 800: only **9%** recognized native advertising | Relevant sections read (abstract and one results passage) |
| Hübner, Thalmann & Henseler 2025, Frontiers in Psychology, https://doi.org/10.3389/fpsyg.2025.1636910 | 152 people, mock Instagram feeds: sponsored posts got **less** looking time than organic ones; early sight of the label often ended engagement | Abstract only |

Appearance **matters for recognizing** an ad. That is not the same as showing that ad-like appearance makes real content get skipped.

### Mobile

Schmidt & Maier 2022, "Interactive ad avoidance on mobile phones", J. Advertising 51(4): 440–449, https://doi.org/10.1080/00913367.2022.2077266. **Abstract only.**

- 43–46% of embedded mobile banners likely avoided; recall 6–7 points lower than desktop. Phone users scroll the ad to the edge of the screen, so desktop position findings do not carry over directly.

## 3. Which interface property was isolated, and how well?

| Property | Best test found | How well isolated |
|---|---|---|
| Looks like an ad | Benway Exp. 2: graphic vs large text vs small link-style text | Controlled, but outcome was recall at floor; no reliable difference. **Not shown** |
| Position: top vs right | Resnick & Albert; Owens | Controlled, two positions; read only as abstracts |
| Position: separate vs inside the searched list | Benway Exp. 1 (top vs just above); Burke Exp. 2 (top slot vs inside rows) | Weak: tiny sample, or irrelevant ads. No study moved the same **helpful** item from outside to inside the list |
| Closeness to ads | Burke Exp. 1 sandwich effect | Only flashing banners, search time only. NN/g is observation |
| Animation | Benway Exp. 2; Burke; Pagendarm (not varied) | Little or no extra avoidance or slowing in Benway and Burke; Simola found salient ads draw gaze. **No support as a cause of skipping** |

## 4. Not the same as other things

- **Inattentional blindness:** an unexpected item goes unnoticed while attention is on another task. Banner blindness concerns items in places or forms people have learned about. Resnick & Albert build on the inattention literature, but do not treat them as one finding.
- **Change blindness:** missing that something changed between views. See `change-blindness.md`.
- **Low interest:** a skipped ad may simply be irrelevant. Benway's items were what the person needed, which is why that design matters. Most later ad studies cannot separate "looks like an ad" from "not wanted". Burke's grey blocks were fixated about as rarely as real ads.

## 5. Criticism, limits, newer work

- Sites, ads and habits of 1998 differ from today's. Benway's intranet observation involved novices on an ad-free site, so learned ad avoidance cannot explain everything (thesis, pp. 15–16).
- Animation, task and position interact; Burke reports effects that are subtle and task-bound.
- I found **no meta-analysis** and **no direct replication** of Benway & Lane through 2026. Newer item: an Acta Psychologica 2026 study (https://doi.org/10.1016/j.actpsy.2026.107829, **Abstract only**) reports that hover feedback reduced banner blindness in students. This was a set of searches, not a systematic review.

## 6. Help versus manipulation

- **Help:** keep needed content inside the list or flow where people are looking; do not style it as a promotion; label ads clearly.
- **Manipulation:** dressing an ad as content so it gets looked at (Nielsen 2007 reports it works and calls it unethical), or placing a needed warning or cancel option in an ad-like slot so that it is passed over.

## 7. What one slider can honestly move

**Recommended cause:** where the needed item sits. Three positions:

1. In its own box at the very top of the page.
2. In its own box just above the list.
3. As a marked item inside the list.

- Positions 1 and 2 were compared in one experiment (Benway Exp. 1). Position 3 comes from **different experiments and tasks** (Exp. 3–4), so the three are not one tested scale. Say this in the note.
- **Draw:** a fictional screen with a search list; a static marker for "inside the list you are reading" or "outside it". **Do not draw** gaze, a heatmap, a person passing over the item, or a percentage.
- **Invented:** the screen, the list, the distances, any position between the three, and the link from "outside the list" to any individual missing it.
- **Do not** make the slider "how ad-like it looks". No study supports a graded effect.
- Suggested check question: "Is the thing people came for inside the list they are scanning, or only in a banner next to it?"

## Could not open (not bypassed)

Simonetti & Bigné PDF (Emerald, 403); Simola copy at CORE (403); author copy of the Benway & Lane article at ruf.rice.edu (certificate error, not forced); Owens 2011 PDF (404 at both publisher addresses); FTC 2017 "Blurred Lines" report (404, not used); Rice repository's extracted-text file (401; I used the repository's own PDF); paywalled full texts of Resnick & Albert, Drèze & Hussherr, Hervet, Wojdynski.
