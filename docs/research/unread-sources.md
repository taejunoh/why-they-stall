# Sources still marked as unread: what to keep, rewrite or cut

Checked 2026-12-23. No page was edited. Only publisher open access, repositories, author pages and official APIs were tried. A 403, bot check or certificate error ended the attempt for that host.

Texts saved in a temporary folder, not kept (`nielsen.txt`, `ricker.txt`, `keshvari.txt`, `conrad.txt`, `abstracts.txt`, `proctor_earlier_session.txt`). This directory is temporary.

## Summary

| Source | Page | Read now | Recommendation |
|---|---|---|---|
| Nielsen | it-feels-slow | Full text read | KEEP, upgrade |
| Shanks et al. 1989 | it-feels-slow | Secondary account only | CUT |
| Buehner & May 2004 | it-feels-slow | Abstract only | REWRITE |
| Dabrowski & Munson 2011 | it-feels-slow | Abstract only | CUT |
| Palmer 1992 | belongs-together | Abstract only | REWRITE, upgrade |
| Spiliotopoulos et al. 2018 | whats-tappable | Abstract only | KEEP |
| Brown & Krishna 2004 | whats-preset | Abstract only | CUT |
| Vance et al. 2018 | warning | Abstract only | KEEP |
| Böhme & Köpsell 2010 | warning | Abstract only | KEEP |
| Davies & Beeharee 2012 | change | Secondary account only | CUT |
| Ricker et al. 2016 | forget | Relevant sections read | KEEP, upgrade |
| Morgan et al. 2009 | forget | Abstract only | KEEP |
| Lewandowsky et al. 2009 | forget | Abstract only | CUT source line only |
| Keshvari et al. 2013 | forget | Relevant sections read | KEEP, upgrade |
| Usuba et al. 2023 | miss-the-control | Abstract only | REWRITE |
| Nunes & Drèze 2006 | quit-partway | Abstract only | KEEP |
| Crawford et al. 2001 | quit-partway | Secondary account only | CUT |
| Hick 1952 | stall-at-a-choice | Abstract only | CUT source line only |

The strict rule used for anything not opened in full: keep it only if the page's point needs it and the sentence says how we know it. REWRITE is used where the point needs it but the sentence does not yet say so. To be stricter still, cut those two sentences (Buehner, Usuba).

## it-feels-slow

### Nielsen, Response Times: The 3 Important Limits
- **Read:** https://www.nngroup.com/articles/response-times-3-important-limits/ (the whole article text, including the 2014 update and references; the embedded videos were not watched).
- **Finding:** Dated 1 January 1993, excerpted from chapter 5 of *Usability Engineering*. It gives 0.1, 1 and 10 seconds. It credits the advice to Miller 1968 and Card et al. 1991 and reports no new test. The 2014 answer gives the same three limits.
- **Page sentence:** "The popular 0.1, 1 and 10 second limits are useful guidance, not new test results." Supported. "Useful guidance" is our judgment.
- **Access:** Full text read.
- **Recommendation:** KEEP. Change `access: Page summary read` to `access: Full text read`.

### Shanks, Pearson & Dickinson 1989
- **Tried:** UCL Discovery search (403). Europe PMC and Crossref title searches found no record or abstract for the 1989 paper. No open copy found.
- **Finding:** Known only from the abstracts of Buehner & May 2003 (https://doi.org/10.1080/02724980244000675) and 2004, which say people failed to identify causal relations with delays over two seconds. The 2003 abstract also says the earlier free-operant method mixes up delay with weaker evidence.
- **Access:** Secondary account only.
- **Recommendation:** CUT. The point (delay weakens the sense of cause) does not need the 2 second figure, which can also read as a threshold next to "no single cut-off".
- **Cut:** "Later researchers report that in a 1989 lab study, people could not tell that their action caused a result when it came more than 2 seconds later." Delete the Shanks source entry. The next sentence then has nothing to refer to, so replace the whole paragraph as below.

### Buehner & May 2004
- **Tried:** SAGE (403), Plymouth research portal (403), Cardiff ORCA record (search result says it holds no full text). No open copy found.
- **Read:** abstract at https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:15204115%20AND%20SRC:MED&format=json&resultType=core
- **Finding:** The abstract says the effect of delay depends on what people know about the timeframe, and that a subtle change to the instructions abolished it completely. No numbers, sample size or method are given.
- **Access:** Abstract only.
- **Recommendation:** REWRITE (and keep the source line as it is). The limit on the delay claim is needed.
- **Replace the first paragraph of "Why it happens" with:**

> We use timing to connect an action with its result, and a longer gap can make the two seem less connected. How much a delay matters depends on when people expect the result. A 2004 study reports that a small change to its instructions removed the effect of delay completely. We have read only its abstract.

The first sentence then rests on the collision studies the page already cites under Evidence.

### Dabrowski & Munson 2011
- **Tried:** no open copy listed by OpenAlex or found by search. The publisher page offers the abstract.
- **Read:** abstract at https://api.openalex.org/works/doi:10.1016/j.intcom.2011.05.008
- **Finding:** A review of about 40 years of work. It proposes that control tasks need immediate responses and that conversational tasks may need some delay. The page reports this correctly.
- **Access:** Abstract only.
- **Recommendation:** CUT. The sentence does not say we read only the abstract, and "Faster is not always better" already rests on Buell & Norton.
- **Cut:** "One 2011 review suggests that conversation-like tasks may need some delay." Delete the Dabrowski source entry.

## it-isnt-clear-what-belongs-together

### Palmer 1992, common region
- **Tried:** no open copy found (Elsevier, closed; nothing on the Palmer lab site in search results).
- **Read:** abstract at https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:1516361%20AND%20SRC:MED&format=json&resultType=core
- **Finding:** Proposes grouping by a shared region. Its evidence is demonstrations, which show it can overcome proximity and similarity. It also depends on perceived depth.
- **Page sentences:** "Later work added shared boxes and joining lines" and "Boxes and lines can override spacing" agree with the abstract as far as boxes go. "We know the original study of shared boxes only through a 2012 review" is now out of date.
- **Access:** Abstract only.
- **Recommendation:** REWRITE, and change `access` to `Abstract only`.
- **Replace** "We know the original study of shared boxes only through a 2012 review." **with:**

> We have read only the abstract of the 1992 study of shared boxes. It reports demonstrations in which a shared area beat closeness.

## it-isnt-clear-whats-tappable

### Spiliotopoulos, Rigou & Sirmakessis 2018
- **Tried:** https://www.mdpi.com/2414-4088/2/2/31 (403). Stopped there. The paper is listed as gold open access, with only MDPI and DOAJ locations. A third-party copy turned up in search and was not used.
- **Read:** abstract at https://api.openalex.org/works/doi:10.3390/mti2020031
- **Finding:** Every tested hypothesis about an effect of design style on icon recognizability, task time or errors was rejected. Users rated flat design as more usable. Website results were mixed, with some link between skeuomorphic design and higher experienced difficulty. No sample size in the abstract.
- **Page sentences:** "A 2018 study reported no effect of flat design on recognizing icons, or on time or errors with them. We have read only its abstract." Supported.
- **Access:** Abstract only.
- **Recommendation:** KEEP unchanged. It is the counter-evidence on a Thin page and it states how it is known. A person can probably open the MDPI page in a normal browser; that would allow an upgrade.

## they-accept-whats-preset

### Brown & Krishna 2004
- **Tried:** SSRN record 2552234 (403). No other open copy found.
- **Read:** abstract at https://api.openalex.org/works/doi:10.1086/425087
- **Finding:** Two experiments. The size and direction of the default effect depend on whether shoppers' knowledge of how marketers behave is brought to mind and how it changes their reading of the default.
- **Page sentence:** "the effect could shrink or reverse when people thought about the seller's motive." The abstract supports a possible backfire but does not use "seller's motive", and the sentence does not say we read only the abstract.
- **Access:** Abstract only.
- **Recommendation:** CUT. "It can do little, or backfire" already rests on the 2019 review (10 comparisons with no clear effect, 2 clear decreases).
- **Cut:** "In two experiments published in 2004, the effect could shrink or reverse when people thought about the seller's motive." Delete the Brown & Krishna source entry.

## they-click-through-the-warning

### Vance, Jenkins, Anderson, Bjornn & Kirwan 2018, MIS Quarterly
- **Tried:** BYU ScholarsArchive PDF (403), stopped there. A search for an NSF PAR copy showed none (the PAR link that turns up is the 2019 SOUPS paper). The authors' lab host did not resolve. A search also listed a PDF on the MISQ publisher host; it was not requested because the publisher had refused before.
- **Read:** abstract on the repository record, https://scholarsarchive.byu.edu/facpub/6495
- **Finding:** A five-day fMRI and eye-tracking study and a three-week field study of permission warnings on mobile devices. Adherence fell over three weeks. With changing-look warnings it fell much more slowly and stayed high. The abstract gives no numbers.
- **Page sentences:** both the limit ("do not count on a new look alone", "slower, not gone") and the Evidence paragraph are supported. The abstract says "mobile devices", not phones. That is a small gap; "people's own devices" would be exact.
- **Access:** Abstract only.
- **Recommendation:** KEEP. The point needs it and the paragraph says we read only the abstract. The limit repeats it without saying so, but the Evidence section does.

### Böhme & Köpsell 2010
- **Tried:** TU Dresden research portal (503, closed to outside users until 4 January 2027). Earlier: author address 404. No open copy found.
- **Read:** abstract at https://api.openalex.org/works/doi:10.1145/1753326.1753689
- **Finding:** 80,000 users of an online privacy tool, 2 x 2 x 3 variations of a consent dialog. People accepted terms more readily the more the dialog resembled a license agreement. Polite wording and voluntary-sounding buttons lowered consent.
- **Page sentences:** supported. "We have read only its abstract" is already there.
- **Access:** Abstract only.
- **Recommendation:** KEEP unchanged. The portal is worth one retry after 4 January.

## they-didnt-notice-the-change

### Davies & Beeharee 2012
- **Tried:** UCL Discovery search (403). Earlier: ACM and CORE refused. No open copy found, and no abstract read.
- **Finding:** The 93% and 21% figures come only from Head 2015 and Brock et al. 2018.
- **Access:** Secondary account only.
- **Recommendation:** CUT. The page's point (a blank hides a change) does not need it. The 21% is for an orientation change, not a blank.
- **Cut:** "For phones, we know one 2012 study only through two later papers. It reports that people caught 93% of icon changes with no disruption, but 21% when the screen changed orientation." Delete the Davies & Beeharee source entry. The page then has no phone study; its tablet and web studies stay.

## they-forget-between-screens

### Ricker, Vergauwe & Cowan 2016
- **Read:** https://pmc.ncbi.nlm.nih.gov/api/oai/v1/mh/?verb=GetRecord&identifier=oai:pubmedcentral.nih.gov:4241183&metadataPrefix=pmc (official PMC service, author manuscript).
- **Finding:** Sections "Continuing Importance of Brown (1958)", "The Status of Decay Theory", "The Future of Decay" and "Concluding Remarks". The authors argue decay most likely exists, say memory researchers have largely viewed it skeptically over the past decade, and name Lewandowsky, Oberauer & Brown 2009 as holding that the data do not justify relying on it.
- **Page sentence:** "They also disagree about whether time alone makes memories fade, so the lines in the demo do not fade." Supported.
- **Access:** Relevant sections read.
- **Recommendation:** KEEP. Change `access`, and add `sections: "Continuing importance, status of decay theory, future of decay, and concluding remarks"`.

### Morgan et al. 2009
- **Tried:** UWE repository (403), University of South Wales portal (403), Cardiff ORCA (403 in the earlier pass). A third-party literature site has a copy; not used.
- **Read:** abstract at https://api.openalex.org/works/doi:10.1037/a0018008
- **Finding:** Three experiments with a copying task and three levels of access cost. Higher cost improved recall, helped people resume after interruption and improved prospective memory. The main cost was slower completion.
- **Page sentences:** "Harder access is not always worse. One 2009 study found that it improved recall after an interruption, at the cost of speed. We read only its abstract." Supported.
- **Access:** Abstract only.
- **Recommendation:** KEEP unchanged. It is the counter-finding to the page's advice.

### Lewandowsky, Oberauer & Brown 2009
- **Tried:** Zurich ZORA (bot check), Bristol and UWA portals (403), Warwick WRAP record (says the text is not available there). No open copy found.
- **Read:** abstract at https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:19223224%20AND%20SRC:MED&format=json&resultType=core
- **Finding:** Argues against decay as the main form of short-term forgetting and for interference.
- **Page sentence:** the same "time alone" sentence. Supported, but Ricker now carries it and reports this side.
- **Access:** Abstract only.
- **Recommendation:** CUT the source line only. No sentence changes.

### Keshvari, van den Berg & Ma 2013
- **Read:** https://journals.plos.org/ploscompbiol/article/file?id=10.1371/journal.pcbi.1002927&type=printable
- **Finding:** Abstract (p. 1), introduction (pp. 1-2) and Discussion (from p. 6). Two change detection experiments (orientation and color), five models. They found no evidence of an item limit and say working memory resource is continuous and variable.
- **Page sentence:** "Researchers still disagree about whether there is a fixed number at all." Supported.
- **Access:** Relevant sections read.
- **Recommendation:** KEEP. Change `access`, and add `sections: "Abstract, author summary, introduction, and discussion"`.

## they-miss-the-control

### Usuba, Yamanaka & Sato 2023
- **Tried:** https://dl.acm.org/doi/pdf/10.1145/3626469 (403), stopped there. The LY Corporation page gives only the abstract and an outside link. No preprint found. OpenAlex lists the ACM copy as free to read, so a person can probably open it in a browser.
- **Read:** abstract at https://api.openalex.org/works/doi:10.1145/3626469
- **Finding:** Crowdsourced experiments. A bigger gap between target and screen edge lowered both movement time and error rate. No numbers in the abstract.
- **Page sentence:** "One found fewer errors with a gap at the edge". Supported, but it does not say we read only the abstract.
- **Access:** Abstract only.
- **Recommendation:** REWRITE. Without it the "studies disagree" point has one side.
- **Replace** "On touchscreens, studies disagree. One found fewer errors with a gap at the edge, and another found more hits when the target touched it." **with:**

> On touchscreens, studies disagree. A 2023 crowdsourced study reports fewer errors with a gap at the edge, though we have read only its abstract. A 2026 preprint found more hits when the target touched it.

## they-quit-partway

### Nunes & Drèze 2006
- **Tried:** the author's USC file (certificate does not match the host; not overridden), the same path on the marshall.usc.edu host (timed out), xavierdreze.com (502).
- **Read:** abstract at https://api.openalex.org/works/doi:10.1086/500480
- **Finding:** A ten-step task with two steps already done, compared with an eight-step task, raised completion and shortened completion time. Depends on perceived completion; the reason given and the unit of progress moderate it. No numbers in the abstract.
- **Page sentence:** "Another 2006 study reports that a head start raised completion, but we have read only its abstract." Supported.
- **Access:** Abstract only.
- **Recommendation:** KEEP unchanged. It balances the doubt the paragraph raises.

### Crawford, Couper & Lamias 2001
- **Tried:** no open copy found (SAGE, closed).
- **Read:** the abstract (https://api.crossref.org/works/10.1177/089443930101900202) names a progress indicator experiment but none of the page's figures. Conrad et al. 2010 (https://pmc.ncbi.nlm.nih.gov/articles/PMC2910434/) was read again for its account.
- **Finding:** Conrad et al. say the authors *suggest* the indicator understated progress because early items took longer, with 20% shown when about 50% of the time had passed. The page states the figures as fact.
- **Access:** Secondary account only (for the claim the page uses).
- **Recommendation:** CUT. The sentence does say how it is known, but the point does not need it: the 2010 experiment and 2013 review carry it.
- **Cut:** "This can happen without anyone planning it. In a 2001 survey, the hard questions came first. When the indicator said 20%, people had already spent about half of the time they would spend in total. We know that study only through a later paper." Delete the Crawford source entry.

## they-stall-at-a-choice

### Hick 1952
- **Tried:** SAGE (403). Course and document-sharing copies turned up in search and were not used.
- **Read:** abstract at https://api.openalex.org/works/doi:10.1080/17470215208416600
- **Finding:** Choice-reaction experiments with up to ten alternatives, plus a ten-choice experiment that traded errors for speed. Information was gained at a roughly constant rate of about five bits per second.
- **Page sentence:** "Hick's law is a different idea. It describes how quickly people make the one correct response to a signal, not how they choose what they prefer." Consistent with the abstract. The page's Proctor & Schneider 2018 entry covers it; that review was checked here only through the text saved in an earlier session, by keyword, and the earlier fact sheet notes (Purdue failed a certificate check today). The contrast with preference is our inference.
- **Access:** Abstract only.
- **Recommendation:** CUT the source line only. No sentence changes. Proctor & Schneider stays.
