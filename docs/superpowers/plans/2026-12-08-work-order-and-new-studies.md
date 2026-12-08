# Work Order, New Case Studies and Hobby Work Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show seven projects in the order of the owner, with new Wishcode and GitIssue case studies and a hobby row.

**Architecture:** All content is in `data/content.js`. The order of the `caseStudies` array sets the cards, `/work`, previous and next links, the sitemap and `llms.txt`. A new `hobbies` export feeds a small row in `components/Building.jsx`.

**Tech Stack:** Next.js, React, plain CSS in `app/globals.css`, `node:test`.

**Spec:** `docs/superpowers/specs/2026-12-08-work-order-and-new-studies-design.md`

## Global Constraints

- Card order: `shway`, `wishcode`, `squared-up`, `gitissue`, `steno`, `equity-crew`, `git-guide`.
- All new visible text is in simple English, with no contractions and no em dashes.
- No claim that the repository of the project does not support. No user numbers or results for Wishcode or GitIssue.
- No change to the text of the five existing case studies, the system design section or the services section.
- Commits use `<type>(<scope>): <description>` with a body. No AI attribution lines. No push.
- Do not add dependencies.

## Review Focus

- Phone width (390px): the hobby row and the new diagrams must not make the page scroll sideways.
- Seven cards in two columns: no empty coloured cell on desktop.
- A long new diagram: lines stay at 62 characters or less, so the text fits the frame.
- External links in the hobby row: open in a new tab with `rel="noopener noreferrer"`.
- Copy that gives a limit or a number: it must match the code of the repository, not an older document.

---

### Task 1: Wishcode and GitIssue case studies, in the new order

**Files:**
- Modify: `data/content.js` (`caseStudies`)
- Modify: `app/work/page.jsx` (metadata description)
- Create: `public/work/wishcode-landing.png`
- Test: `test/content.test.mjs`

**Interfaces:**
- Produces: `caseStudies` entries with slugs `wishcode` and `gitissue`, same shape as the others.

**Sources (read before you write):** `gh repo clone raghavg27/wishcode` and `raghavg27/gitissue` into the scratchpad.
Wishcode: `README.md`, `supabase/migrations/`, `src/app/actions.ts`, `src/lib/{config,identity,verdict,embeddings}.ts`.
GitIssue: `README.md`, `src/content/features.ts`, `src/lib/{ai/provider,ai/draft,duplicates,crypto,rate-limit}.ts`, `src/app/api/post/route.ts`, `.github/workflows/ci.yml`.

- [ ] **Step 1: Write the failing tests**

```js
test("projects show in the order the owner selected", () => {
  const order = ["shway", "wishcode", "squared-up", "gitissue", "steno", "equity-crew", "git-guide"];
  assert.deepEqual(ventures.map((v) => v.slug), order);
});

test("wishcode and gitissue are full case studies with live and code links", () => {
  for (const [slug, name, live] of [
    ["wishcode", "Wishcode", "https://wishcode-ai.vercel.app"],
    ["gitissue", "GitIssue", "https://report-git-issue.vercel.app"],
  ]) {
    const s = caseStudies.find((c) => c.slug === slug);
    assert.equal(s.name, name);
    assert.equal(s.status, "Live · open source");
    assert.deepEqual(s.links, { live, repo: `https://github.com/raghavg27/${slug}` });
    assert.ok(s.problem.length && s.approach.p.length && s.approach.diagram);
    assert.ok(s.decisions.length >= 5 && s.proof.bullets.length >= 4);
    assert.ok(s.approach.diagram.split("\n").every((l) => l.length <= 62));
    assert.doesNotMatch(JSON.stringify(s), /—|n[’']t\b/);
  }
});
```

- [ ] **Step 2: Run `node --test test/content.test.mjs`.** Expected: the two new tests FAIL.

- [ ] **Step 3: Copy the screenshot** from `.github/screenshots/landing.png` of the Wishcode repository to `public/work/wishcode-landing.png` (2400 x 1156). Look at it before you write the `alt` and `cap` text.

- [ ] **Step 4: Add the `wishcode` entry** and move the entries into the order above.

  - `tag`: "A public list of app wishes"
  - `meta`: Stack "Next.js · Supabase · pgvector"; Accounts "None to make a wish"; Proof of done "Voted by the people who asked"
  - `shot`: `{ src: "/work/wishcode-landing.png", w: 2400, h: 1156 }` plus `alt` and `cap`
  - `scope`: `null`
  - `approach.diagram`: browser, then Next.js server actions, then Postgres functions, with the embed function to the side
  - `decisions` (heading: fact to use):
    1. No account to make a wish: random token in an httpOnly cookie, only its SHA-256 hash is stored.
    2. The browser never talks to the database: row-level security on with no policies, only the server runs the functions.
    3. Duplicates by meaning: gte-small in a Supabase Edge Function, threshold 0.89, at most 3 suggestions, trigram match if the function fails, "Post mine anyway".
    4. The people who asked decide: the wisher vote decides; if not, 3 votes.
    5. Claims do not lock a wish: many developers can claim, claims do not expire.
    6. Counters stay correct: database triggers keep the counts and the status.
  - `proof.bullets`: Vitest suites in `src/lib/__tests__/`; SQL smoke test; limits (2 wishes for each device each day, 20 for each network); bot check with Turnstile; Sentry and PostHog.

- [ ] **Step 5: Add the `gitissue` entry.**

  - `tag`: "Spoken bug reports to GitHub issues"
  - `meta`: Stack "Next.js · Supabase · Groq · Gemini"; Posting "Only after you approve"; Tests "Vitest · Playwright · Lighthouse"
  - `shot`: `null`; `scope`: `null`
  - `approach.diagram`: report, then analyze (repo rules, code files and duplicate search at the same time), then one AI call, then preview, then post
  - `decisions` (heading: fact to use):
    1. The AI cannot invent a screen: a name stays only if it is in the scanned code. The same rule for labels: only labels that the repository uses.
    2. Check for duplicates before posting: open and closed issues; comment, reopen or file a possible regression, based on access.
    3. One place writes to GitHub: `/api/post`, only after the user taps Post.
    4. A failed AI does not lose the report: Groq first, Gemini as backup, 20 second limit for each call, then a draft from the template that the user can edit.
    5. Protect the token: AES-256-GCM, only the server can read it.
    6. Ask for sign in late: describe the bug first, sign in only for the draft.
  - `proof.bullets`: unit tests; database migration tests; end-to-end accessibility, security and no-JavaScript tests; CI runs lint, typecheck, tests, build and end-to-end tests on each push; Lighthouse budget (run by hand, not in CI); rate-limit keys are hashes.

- [ ] **Step 6: Change the `/work` description** to "How eight systems were built and proved:" and add "a public list of app wishes" and "a tool that turns spoken bug reports into GitHub issues" to its list.

- [ ] **Step 7: Run `node --test test/*.test.mjs`.** Expected: all PASS.

- [ ] **Step 8: Commit** `feat(work): add Wishcode and GitIssue case studies and reorder projects`

### Task 2: Hobby row, home links, product count and grid

**Files:**
- Modify: `data/content.js` (`hero`, new `hobbies`)
- Modify: `components/Building.jsx`
- Modify: `app/globals.css` (ventures block)
- Test: `test/content.test.mjs`

**Interfaces:**
- Consumes: `caseStudies` from Task 1.
- Produces: `export const hobbies: { name, line, live, repo }[]`.

- [ ] **Step 1: Write the failing test** (add `hobbies` to the import)

```js
test("home page lists live work in order, counts seven, and shows hobby work", () => {
  assert.deepEqual(hero.rows[0].links.map((l) => l.label),
    ["Shway App", "Wishcode", "GitIssue", "Steno", "Equity Crew", "Git Guide"]);
  assert.equal(hero.figures[1].n, "7 Products");
  assert.deepEqual(hobbies.map((h) => [h.name, h.live, h.repo]), [
    ["Song Hop", "https://song-stream-eta.vercel.app", "https://github.com/raghavg27/song-stream"],
    ["Hisaab", "https://hisaab-liart-kappa.vercel.app", "https://github.com/raghavg27/hisaab"],
  ]);
});
```

- [ ] **Step 2: Run `node --test test/content.test.mjs`.** Expected: the new test FAILS.

- [ ] **Step 3: Update `hero`** (order of links only, the addresses do not change; "7 Products") **and add `hobbies`** with these lines:
  - Song Hop: "Paste a song or album link and get the same music on Spotify, Apple Music and YouTube Music."
  - Hisaab: "A tracker for teen patti nights that records who owes what. It moves no money."

- [ ] **Step 4: Render the row in `Building.jsx`** between the card grid and `ventures-foot`: label "Hobby work", then for each item the name, the line, "Visit site ↗" and "View on GitHub ↗", both external.

- [ ] **Step 5: Style it** with the existing colour and font variables, two columns on desktop and one column where `.ventures-grid` becomes one column. Add `.venture:last-child:nth-child(odd){grid-column:1/-1}` so the last card uses the full width.

- [ ] **Step 6: Run `node --test test/*.test.mjs` and `npm run build`.** Expected: all tests PASS, build succeeds, `/work/wishcode` and `/work/gitissue` are in the route list.

- [ ] **Step 7: Check in a browser** at 1440px and 390px: home page, `/work`, `/work/wishcode`, `/work/gitissue`. Expected: correct order, no empty cell, no sideways scroll, screenshot loads.

- [ ] **Step 8: Commit** `feat(home): add hobby work and match the new project order`
