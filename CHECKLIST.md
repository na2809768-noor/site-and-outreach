# Checklist

This mirrors the rubric. Tick a line only when you can point at the file, page or number that proves it.

- [ ] R1 Public repository, pinned canonical checks, a green run on this commit
- [ ] R2 The six live pages answer: /, /about, /blog, /privacy, /style, /login
- [ ] R3 At least two projects, each with what, why, result and a link or a reason
- [ ] R4 Two articles, each with a real example, and a note in WRITING.md
- [ ] R5 People are counted. Robots, previews, prefetches and the owner are not
- [ ] R6 Proposal links: random token, noindex, no referrer, recording note, fetched and opened by the rule
- [ ] R7 Tracked links answer 307 with no-store and count one click per real click
- [ ] R8 Data routes answer 401 without a real session
- [ ] R9 The seven dashboard panels and the filtered share
- [ ] R10 The privacy page names what is stored, what is not, the session cookie and the retention period, and matches the schema
- [ ] R11 No secret in the history

Retention run (chapter 6.9): 2026-12-28 — views: 0, dropped: 0, proposal_visits: 0, clicks: 0, reachouts: 0, sessions: 0.
 
 Typo test (chapter 6.9):
- Before typo: 7 clicks.
- Misspelled `Sec-Purpse: prefetch`: 8 clicks (one false click recorded).
- Correct `Sec-Purpose: prefetch`: 8 clicks (no extra click).
- A test visit must copy the header name exactly because a misspelled header is ignored and the prefetch can be counted as a real click.

The real browser row was the hardest to defend because its visit had to be distinguished from the robot preview. I would test more timing variations between the browser opening the proposal and the robot fetching it to make sure the correct visit is marked as opened.