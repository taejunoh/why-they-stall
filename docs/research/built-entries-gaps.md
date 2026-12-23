# Evidence gaps in the two built entries (checked 2026-12-22)

Downloads and text extracts: a temporary folder, not kept

**Internet Archive copies.** Three items were read from web.archive.org because the live host refused or redirected: Greifeneder (University of Basel redirected to a holiday access notice), the corrigendum (Wiley returned 403), and Miller (ACM returned 403). Each had been openly served by the original host. No login or bot check was passed. If you count this as getting around a 403, drop the corrigendum and Miller items to what their abstracts or records show.

## Changes the pages need

| Page | What is wrong now |
|---|---|
| Stall | The "closest test" paragraph leaves out that with 6 options, more differences did not lower satisfaction. The demo has 6 options. |
| Stall | The German jam study can now be described from the thesis itself. |
| Slow | "Full text read" is not justified for White 2025. |
| Slow | Shanks 1989 is marked "Abstract only", but I could not open the full abstract. |
| Slow | "These were uncontrolled comparisons" is not supported by the 1982 IBM paper. |
| Slow | "Gradual decline, not a sudden limit" is only partly right. |
| Slow | "One study" about conversation-like tasks is a review. "Value them less" should be "rate the service lower". |

---

# They stall at a choice

## 1. Corrigendum to Chernev, Böckenholt & Goodman 2015

- **Finding:** It fixes how three statistics were printed in "The mean effect of assortment size on choice overload". Values that are regression coefficients were printed as t values:
  - t(39) = .17, p < .001 becomes b = .17, t(39) = 4.5, p < .001
  - t(39) = .04, p = .41 becomes b = .04, t(39) = .9, p > .4
  - t(39) = .41, p < .001 becomes b = .41, t(39) = 5.3, p < .001
- **Effect on our page:** none. No estimate or conclusion changes. "No overall effect until it took conditions into account" rests on the simple model (p. 346), which is not among the corrected items. The copy of the paper on chernev.com already prints the corrected values (p. 348), with p = .39 for the second one.
- **Location:** J Consum Psychol 26(2):312. Its title misprints the original volume as 22; it is 25.
- **URL:** https://doi.org/10.1016/j.jcps.2015.07.001 (read at https://web.archive.org/web/20240621215833/https://myscp.onlinelibrary.wiley.com/doi/10.1016/j.jcps.2015.07.001)
- **Access:** Full text read (one paragraph).
- **Page change:** none. Optional source entry: `"Chernev, Böckenholt & Goodman 2016, corrigendum"`, `access: Full text read`.

## 2. Greifeneder, Scheibehenne & Kleber 2010

- **URL:** https://edoc.unibas.ch/48793/3/20171222144605_5a3d0c9d5174d.pdf (accepted manuscript; read at https://web.archive.org/web/20231129113430/https://edoc.unibas.ch/48793/3/20171222144605_5a3d0c9d5174d.pdf)
- **Access:** Full text read (25 manuscript pages, including tables and figures). Page numbers below are manuscript pages, not journal pages (Acta Psychologica 133:45-50).

| | Experiment 1 (pp. 6-10) | Experiment 2 (pp. 10-13) |
|---|---|---|
| People | 121 University of Mannheim students, paid | 108, minus 3 excluded, so 105 |
| Design, between people | 3 options (6, 15, 30) x 2 attributes (1, 6) | 2 options (6, 30) x 2 attributes (4, 9) |
| Product | Coloured pens on a paper chart, hypothetical | MP3 players, with a chance to win the one chosen or a very similar one |
| Task | Everyone had to pick one | Same |
| Measures | Complexity (two 9-point items), attractiveness of the display, satisfaction (two 9-point items) | Complexity and satisfaction, same scales |
| Satisfaction interaction | F(2,115) = 2.90, p < .06 (marginal) | F(1,101) = 4.29, p < .05 |
| Many attributes, 6 vs 30 | Lower with 30: t(115) = 2.51, p < .02 | Lower with 30: t(101) = 1.95, p < .06 (marginal) |
| Few attributes | No difference (all p > .14) | No difference (t = 1.02) |

Experiment 1 satisfaction means (Table 1, p. 22):

| Attributes | 6 options | 15 options | 30 options |
|---|---|---|---|
| 1 | 6.88 | 7.55 | 7.07 |
| 6 | 7.68 | 7.00 | 6.53 |

- Complexity ratings rose with more attributes in both experiments (main effects, p < .01; pp. 9 and 13).
- **With 6 options, satisfaction was not lower with more attributes** in either experiment (Table 1; Figure 2, p. 25, about 8.0 with 4 attributes and 8.1 with 9). No contrast for this was tested.
- **Does the page describe it correctly?** The direction is right. It is incomplete in three ways: the effect is about going from 6 to 30 options, the evidence is partly marginal, and our 6-drill demo matches the condition where no drop appeared. "Few" also meant 4 attributes in Experiment 2, which is the top of our demo's range.

**Replacement text** for the paragraph beginning "The closest test of this demo's cause":

> The closest test we found asked students to pick among pens, then MP3 players. Going from 6 options to 30 lowered satisfaction when the options differed in many ways (6 or 9), but not when they differed in few (1 or 4). Some of these results narrowly missed the usual cut-off. People also rated the choice as more complex when there were more differences. But with 6 options, as in this demo, more differences did not come with lower satisfaction. The study did not measure stalling.

**Frontmatter:**

```yaml
  - citation: "Greifeneder, Scheibehenne & Kleber 2010"
    url: "https://edoc.unibas.ch/48793/3/20171222144605_5a3d0c9d5174d.pdf"
    access: Full text read
```

## 3. Scheibehenne 2008 thesis, the German jam study

- **Setting:** an upscale grocery store in central Berlin known for a very large range (about 280 jams). Two Saturdays, 8 hours each. A table at the entrance showed 6 or 24 Lafayette Confiture jams, switched hourly. All 24 flavours were also on the store shelf (pp. 42, 46-47).
- **Measure:** redeemed coupons, valid one week. The coupon was worth 1.00 euro the first Saturday and 0.50 the second. Regular price 3.90 euros (p. 42).
- **N:** 504 (193 and 311). 239 saw 24 jams; 265 saw one of two 6-jam sets (p. 43).
- **Result:** 32% redeemed after 24 jams and 33% after 6 (t = 0.19, p = .853, d = 0.03). No interaction with coupon value or gender. People tasted 1.6 vs 1.4 jams (p. 44).
- **Limits the author gives:** many tourists in that store, and a tidier table than the original (pp. 46-47).
- **Small oddity:** the flavour-match counts on pp. 44-45 cover 80 small-set buyers, fewer than 33% of 265. The headline rates match Table 2 (p. 90). The 2010 review gives d = 0.02.
- **URL:** https://doi.org/10.18452/15740 (PDF: https://edoc.hu-berlin.de/bitstreams/2c0cf8d7-f008-46fd-86c0-8666c5aa335d/download)
- **Access:** Relevant sections read (Chapter II, jam study, pp. 41-47; Table 2, p. 90).

**Replacement text** for "A later attempt in a German supermarket found no overload. We know that one only through the 2010 review.":

> A later attempt in an upscale Berlin grocery store, with 504 shoppers, found no overload. About 32% used a coupon after seeing 24 jams, and 33% after seeing 6.

**Frontmatter:**

```yaml
  - citation: "Scheibehenne 2008, The effect of having too much choice (doctoral thesis, Humboldt-Universität zu Berlin)"
    url: "https://doi.org/10.18452/15740"
    access: Relevant sections read
    sections: "Chapter II jam study, pages 41 to 47; Table 2, page 90"
```

## 4. Hick 1952

- **Finding:** I found no legal open copy. OpenAlex lists it as closed. A copy linked from Wikipedia (University of Iowa course page) and one on typeset.io appear to be library-licensed downloads, so I did not open them. A CiteSeerX entry exists; I did not open it because its rights are unclear.
- **What I read:** the abstract (via OpenAlex). It supports "Abstract only".
- **URL:** https://doi.org/10.1080/17470215208416600
- **Page change:** none.

---

# It feels slow

## 5. Sources marked "Full text read"

### Doherty & Thadhani 1982

- **URL:** https://archive.computerhistory.org/resources/access/text/2024/03/102751398-05-01-acc.pdf
- **Access:** **"Full text read" is justified** (all 16 PDF pages, by text and page images; blank and cover pages included).
- **Spelling:** "Thadhani" (photo caption, PDF p. 3, and throughout). The frontmatter is right.
- **Year and number:** back cover reads GE20-0752-0 (11-82). Correct.
- **180 and 371:** confirmed (PDF p. 4; table PDF p. 12). Programmers, at 3 and 0.3 seconds. The brief takes them from Thadhani's earlier article and does not say how that study was run.
- **400 ms:** not in this document. I did not read IBM's 1997 web reprint (certificate error on the live site, page images in the archive).
- **"Uncontrolled":** not supported for these two numbers. The brief also reports card-wiring tests and a half-day experiment (PDF pp. 8, 10).

**Replacement text** for "The paper reports ... a company that sold computers.":

> The paper reports that programmers did 180 transactions per hour at 3 seconds and 371 at 0.3 seconds. It takes these numbers from an earlier IBM study and does not say how that study was run. IBM sold computers.

### White 2025

- **URL:** https://doi.org/10.1098/rsos.250244 (read through NCBI efetch for PMC12434928, CC BY)
- **Access:** **not justified. Use "Relevant sections read".** The XML has no page numbers; section numbers are given.
- **Finding (section 10, Table 10):** 13 delays from 0 to 200 ms, 50 participants. Mean "launching" ratings fell from 8.54 at 0 ms to 6.22 at 66.7 ms, then showed no further significant fall (4.70 at 200 ms). Ratings were already lower at 33.3 ms. Section 23 calls this a plateau.
- **Page claim:** "no sudden limit" holds. "Gradual decline" is only true for the first few hundredths of a second in this study.

```yaml
  - citation: "White 2025, Royal Society Open Science 12:250244"
    url: "https://doi.org/10.1098/rsos.250244"
    access: Relevant sections read
    sections: "Abstract, procedure, Experiment 4, and the delay part of the general discussion"
```

### Guski & Troje 2003

- **URL:** https://www.biomotionlab.ca/Text/PP_Guski.pdf
- **Access:** **"Full text read" is justified** (pp. 789-800).
- **Finding:** ratings of cause fell continuously as the delay grew from 0 to 400 ms, and the authors report no clear-cut time limit (pp. 792-795; Figures 2 and 3). Added sounds or blinks raised the ratings. The delays are milliseconds, while our slider runs to 3 seconds.
- **Frontmatter:** no change.

**Replacement text** (covers White and Guski) for "Related studies of collision animations found a gradual decline, not a sudden limit.":

> Studies of collision animations, with delays under half a second, found no single cut-off. Ratings of cause fell as the delay grew. In one 2025 study they stopped falling after about 0.07 seconds and stayed moderate.

### Buell & Norton 2011

- **URL:** https://www.hbs.edu/ris/Publication%20Files/Norton_Michael_The%20labor%20illusion%20How%20operational_f4269b70-3732-4fc4-8113-72d0c47533e0.pdf
- **Access:** **"Full text read" is justified** (pp. 1564-1579).
- **62-63% and 42%, 23%:** confirmed (pp. 1567-1568, Figure 3). Experiment 2: 118 people in a lab, two mock travel sites with identical results, each person choosing between an instant site and one that made them wait 30 or 60 seconds. 62% and 63% chose the wait when it showed the work; 42% and 23% when it showed only a progress bar.
- **The shown work was simulated** (p. 1566). That is why the paper calls it an illusion.
- **Poor results:** Experiment 5, a mock dating site, 280 people, 15 or 30 second waits (pp. 1573-1575, Figure 8). With an unfavorable result, showing the work lowered the rated value of the **service**, not of the results.

**Replacement text** for the `limits` sentences from "In another" to the end:

> In a lab study of mock travel sites, 62–63% preferred a 30- or 60-second wait that showed the work over instant results. With only a progress bar, 42% and 23% did. The work shown was simulated. In a mock dating site, when the result was poor, showing the work made people rate the service lower.

### Harrison et al. 2007

- **URL:** https://chrisharrison.net/projects/progressbars/ProgBarHarrison.pdf
- **Access:** **"Full text read" is justified** (pp. 115-118).
- **Finding:** 22 people compared pairs of 5.5-second bars. Pauses made a bar seem slower; speeding up toward the end made it seem faster (pp. 116-117).

### Harrison et al. 2010

- **URL:** https://chrisharrison.net/projects/progressbars2/ProgressBarsHarrison.pdf
- **Access:** **"Full text read" is justified** (4 pages; CHI 2010).
- **Finding:** pulsing and moving stripes changed perceived duration in small tests with 5 and 15 second bars (20, 10 and 16 people). A 5-second plain bar matched a 5.61-second striped one.
- **Page claim:** correct. This study is about how the bar looks more than how it moves.
- **Optional replacement:** "Small lab studies also found that the way a progress bar moves or looks can change how long a wait seems."

## 6. Sources known only from abstracts or second hand

### Shanks, Pearson & Dickinson 1989

- **Finding:** I could not open the article or its full abstract. UCL Discovery, Oxford's record pages and the publisher mirror all returned 403. OpenAlex shows only the first two sentences, cut off.
- **What supports the claim:** the abstracts of Buehner & May 2003 and 2004, which I read, report that participants in the 1989 study failed to pick up causal relations with delays over 2 seconds. A search engine summary of the 1989 abstract agrees with our "lower ratings" wording, but that is not reading it.
- **Caveat:** the Buehner & May 2003 abstract (https://doi.org/10.1080/02724980244000675, Abstract only) says the method used in the earlier studies mixes up delay with weaker evidence.
- **Access:** **downgrade to "Secondary account only".**

**Replacement text** for "In a 1989 lab study, people gave lower ratings of cause when the result came 2 seconds after their action.":

> Later researchers report that in a 1989 lab study, people could not tell that their action caused a result when it came more than 2 seconds later.

```yaml
  - citation: "Shanks, Pearson & Dickinson 1989, Quarterly Journal of Experimental Psychology 41B:139-159"
    access: Secondary account only
```

### Buehner & May 2004

- **Finding:** the abstract says the harm from delay was removed completely by a small change in instructions (QJEP 57B:179-191). This supports "when people expect a delay, this effect can disappear".
- **URL:** https://pubmed.ncbi.nlm.nih.gov/15204115/ (DOI https://doi.org/10.1080/02724990344000123)
- **Access:** I read the abstract, so the correct label is **"Abstract only"** (page says "Secondary account only"). No open full text found.
- **Text change:** none.

```yaml
  - citation: "Buehner & May 2004, Quarterly Journal of Experimental Psychology 57B:179-191"
    url: "https://doi.org/10.1080/02724990344000123"
    access: Abstract only
```

### Dabrowski & Munson 2011

- **Finding:** it is a review of 40 years of research, not one study (Interacting with Computers 23(5):555-564). Its abstract says conversational tasks may need some delay to keep good pacing, while control tasks need immediate response.
- **URL:** https://doi.org/10.1016/j.intcom.2011.05.008 (abstract read through OpenAlex)
- **Access:** **"Abstract only"** (unchanged). No open full text found.

**Replacement text** for "One study suggests that conversation-like tasks may benefit from some delay.":

> One 2011 review suggests that conversation-like tasks may need some delay.

### Miller 1968

- **URL:** https://doi.org/10.1145/1476589.1476628 (read at https://web.archive.org/web/20231215100948/http://dl.acm.org/doi/pdf/10.1145/1476589.1476628)
- **Access:** Full text read (Fall Joint Computer Conference, pp. 267-277).
- **Findings:** Miller calls the time limits best calculated guesses that still need testing (pp. 270-271). The paper gives different limits for different actions, including 0.1 second for a control to respond (p. 271), 2 seconds as a general guide (p. 269) and 15 seconds as the point where conversation breaks down (p. 277). Miller says two seconds is not a universal requirement (p. 267). Miller also expects sudden drops in mental efficiency at certain delays (p. 269). That is reasoning about keeping a train of thought, not a test of judged cause.
- **Page check:** the page does not cite Miller. Its line that the popular 0.1, 1 and 10 second limits are not new test results is consistent: the Nielsen page credits them to Miller 1968 and Card et al. 1991 and reports no new tests (Page summary read).
- **Page change:** none required.

---

## Still not opened

- Shanks et al. 1989 (article and full abstract).
- Buehner & May 2004 and Dabrowski & Munson 2011 (full text).
- Hick 1952 (full text).
- Thadhani's original 1981 article (not requested; it is where the method behind 180 and 371 would be).
