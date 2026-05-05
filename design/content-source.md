# Soris — Content Provenance

Where every block of copy on the site came from, and where it's expected to evolve.

The brief is *Soris Website Evolution Overview, Draft 2 (March 2026)* — referenced below as **the brief**. The site's copy is meant to track that document. Most of it does, verbatim. A few sections diverge slightly for editorial flow; those are flagged below.

---

## `pages/index.html` (Home)

| Block | Source | Status |
|---|---|---|
| Hero eyebrow ("Infrastructure for regulated industries") | Brief subtitle | Verbatim |
| Hero H1 ("Foundational products and services for human wellbeing.") | Brief — Page 1 Hero Headline | Verbatim |
| Hero sub | Brief — Page 1 Hero Sub headline | Verbatim |
| CTAs ("See how we think" / "Join our team") | Brief — Page 1 CTAs | Verbatim |
| Mission section ("AI for the betterment of humanity.") | Brief — Page 1 Our Mission | Verbatim |
| What We Believe (3 first principles) | Brief — Page 1 What We Believe | Verbatim |
| Careers callout ("We're assembling the team that will reimagine AI for good.") | Brief — Page 1 Careers Callout | Verbatim |

**Open decisions:**
- Hero sub could include the brief's specific enumeration "the models, the operations layer, and the member experience" — proposed in `copy-review.html` but not applied. Confirm before shipping.

---

## `pages/approach.html` (Approach — V2 Manifesto)

| Block | Source | Status |
|---|---|---|
| Hero ("Why the model matters.") | Brief — Page 2 Approach hero label | Adapted (brief said "Why The Model Matters"; we lowercased and italicized "model") |
| 4 sections | Brief — Page 2 Approach four-section content | Verbatim per section |
| - 01 The problem with wrappers | | |
| - 02 One stack. No handoffs. No integration tax. | | |
| - 03 A model that compounds. | | |
| - 04 Prove it. Then expand. | | |
| Closing CTA ("If this is the kind of company you want to build, we're hiring.") | Editorial addition | Not in brief |

**Open decisions:**
- The connector dek under the H1 ("Four positions on why thin AI wrappers stall, and why a foundational AI company doesn't.") was an editorial addition. The brief doesn't specify a sub. If you want to match the brief literally, drop the dek.

---

## `pages/careers.html`

| Block | Source | Status |
|---|---|---|
| Hero H1 ("Build something that hasn't existed before.") | Brief — Page 5 Careers hero | Verbatim |
| Hero sub | Brief — Page 5 Careers sub | Verbatim |
| Right-column stats ("11 open positions / Across 6 departments / SF · Remote-friendly") | Generated from the brief's department list | Will need wiring to a real ATS |
| Department tabs (6 depts) | Brief — Page 5 Open Roles · Departments | Verbatim |
| Role list (11 roles) | Generated from departments + reasonable role names | **Replace with live Ashby data per the brief's note** |
| "Five questions, plainly answered" Q&A section | Editorial addition (does not match brief) | **To be replaced with brief's structure: Why Soris (5 reasons) + What We're Looking For + Our Values (6) + Benefits & Compensation Philosophy** — proposed in `copy-review.html` but not applied |

**Open decisions:**
- The mission Q&A (current 5-question section) doesn't match the brief's IA. The brief specifies a different structure (Why Soris + What We Look For + 6 Values + Benefits). Both are tonally similar but the brief structure is more recruiting-funnel; the current is more essay. **Pick one before shipping.** See `copy-review.html` (in the explorations folder) for a proposed swap.
- The 6 values currently sit inferred-on the brief but not implemented. The 6th value ("Craft legacy, not transactions") should be added if the brief's structure is adopted.

---

## `pages/about.html`

| Block | Source | Status |
|---|---|---|
| Hero eyebrow ("About · The Team") | Editorial — to match brief positioning | Adapted |
| Hero H1 ("Built by people who've done hard things before.") | Brief — Founding Team headline | Verbatim |
| Hero sub | Brief — Founding Team intro | Verbatim |
| 3 "We build" sections (Models / Operations / Experience) | Brief — Page 1 Hero sub structure, repurposed for /about | Adapted (brief locates these on /about as part of the company explainer) |
| Where we are ("San Francisco, founded 2023.") | Editorial — derived from brief location notes | Adapted |
| Closing ("A small group. The most consequential thing yet.") | Editorial — synthesized from brief team intro | Adapted |
| **Team grid (6 founder bios)** | Brief — Founding Team bios (struck through, "hide for now") | **Hidden** per brief instruction; markup ready in `about-v2-mockup.html` (in explorations) when ready to publish |

**Open decisions:**
- The brief explicitly says the team grid is "hide for now but ok to build in the meantime." A complete team grid with all 6 founder bios exists at `soris-site-explorations/about/about-v2-mockup.html`. To publish, copy that section into `about.html` between the build panels and the location ledger.

---

## `pages/blog.html`

The brief specifies "Page 6: Blog / Insights – existing content." The current page is a featured-card grid template populated with **synthetic sample posts** (8 posts spanning Research / Announcements / Stack / Notes categories). They were generated as plausible Soris content but **none are real** — they should be replaced with actual posts before shipping.

| Block | Source | Status |
|---|---|---|
| Featured post ("On vertical integration in regulated industries") | Synthetic | **Replace with real post** |
| 7 remaining cards (various) | Synthetic | **Replace with real posts** |
| Filter pills (All / Research / Announcements / Stack / Notes) | Synthetic taxonomy | Reasonable; confirm with editorial team |

**Open decisions:**
- All blog content is placeholder. Wire to whatever CMS/MDX system the dev sets up.
- The 5 blog layout variants (editorial card grid, taxonomy archive, changelog, hybrid, type-only) are preserved at `soris-site-explorations/blog/explorations.html` for future reference.

---

## `pages/role.html`

A single sample role detail page (Senior ML Engineer). The brief specifies "Page 5b: Individual Job Pages (dynamic)" — meaning these should be dynamically generated from the Ashby ATS. The current page is a **template** demonstrating the visual treatment.

| Block | Source | Status |
|---|---|---|
| All copy | Synthetic — written as a plausible Soris ML role | **Will be replaced by Ashby pulls** |
| Pull-quote ("The efficiency gap..."isn't twenty percent. It's an order of magnitude.") | Cross-reference to the Approach manifesto | Editorial connector — keep |

**Open decisions:**
- Dynamic role pages will need Ashby (or similar ATS) integration. The brief notes Ashby is already integrated at the company level, just not yet wired to the site. Each role's `<h1>` and structured fields (department, location, type) come from Ashby; the long-form description is per-role markdown.

---

## Pages that don't exist yet

The brief lists these but they're **not in this handoff**:

1. **`/contact`** — A contact page with a segmented form (joining the team / investor or partner / something else) routing to AJ, Adly, or Louise. Brief specifies the hero copy ("Get in touch.") and the form structure. **The "Get in touch" CTA in the nav links to `#` until this exists.**
2. **`/privacy-policy`** — Brief says "existing, keep." Whatever you have, keep it linked from the footer "Trust" column.

---

## Editorial principles (firm)

These shape the copy across the site and shouldn't shift without a deliberate brief update:

- **Intellectually serious, not corporate.** No marketing-speak, no jargon-as-drama, no "we're disrupting" framings.
- **Visually restrained.** Sparse purposeful color (ember accent only). Generous whitespace. Strong typographic hierarchy.
- **Mission-forward.** Every page reinforces the "betterment of humanity" framing.
- **Candidate-magnetizing.** The talent Soris hires reads Anthropic and OpenAI careers pages, not LinkedIn. The careers and approach pages are weighted toward this audience.
- **Members and providers come later.** The brief explicitly stages this — the current site is for talent and partners. A later iteration will add member-facing flows in more consumer language.
