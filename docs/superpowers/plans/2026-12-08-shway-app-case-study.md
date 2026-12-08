# Shway App Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show the Shway App as the shipped work and case study, and keep the landing page only as website service proof.

**Architecture:** All text is in `data/content.js`. The `shway` entry gets new content and two new link fields. Two components learn to show those links, and one learns to open an external proof link.

**Tech Stack:** Next.js 16.3.0, React 19.2.8, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-08-shway-app-case-study-design.md`

## Global Constraints

- New displayed text uses simple English, with no contractions and no em dashes.
- The source for facts is `/Users/raghavgupta/Documents/GitHub/shway-platform/my-docs/shway-app-case-study.md`. Add no fact that is not in it, except the title "Founding Software Engineer".
- Do not publish the section "What I would do differently", production incidents, security gaps or names of teammates.
- Do not change the resume, the system design band, or role titles and bullets.
- Commits: `type(scope): description` with a body. No AI attribution. Do not push.

## Review Focus

- Other studies have no store links: they must show no empty button.
- Other service proof links are internal: they must still open in the same tab.
- The new diagram is wide: on a phone it must scroll inside its box, not widen the page.
- The `shway` study has no screenshot: the page must have no empty image frame.
- Old text about the website must not stay in `/work`, `/llms.txt` or page metadata.

---

### Task 1: Replace the Shway entry with the Shway App

**Files:**
- Create: `test/content.test.mjs`
- Modify: `data/content.js`, `components/CaseStudy.jsx`, `components/Building.jsx`, `app/work/page.jsx`
- Delete: `public/work/shway-site.png`

**Interfaces:**
- Produces: `links` of a study may have `appStore` and `playStore` (URL strings). `ventures[]` gets the same two fields.

- [ ] **Step 1: Write the failing test** in `test/content.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, ventures } from "../data/content.js";

test("the shway study is the app, with store links", () => {
  const s = caseStudies.find((c) => c.slug === "shway");
  assert.equal(s.name, "Shway App");
  assert.equal(s.links.appStore, "https://apps.apple.com/app/shway/id6499040068");
  assert.equal(s.links.playStore, "https://play.google.com/store/apps/details?id=com.shway.Shway");
  assert.equal(s.links.live, null);
  assert.equal(s.shot, null);
  const v = ventures.find((x) => x.slug === "shway");
  assert.equal(v.appStore, s.links.appStore);
  assert.equal(v.playStore, s.links.playStore);
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, name is "Shway".

- [ ] **Step 3: Write the new entry** (same position and field shape as before)

| Field | Value |
|---|---|
| `tag` | Social plans app for iOS and Android |
| `status` | Live · App Store and Google Play |
| `card` | About 60 words: what the app does, built from zero as founding engineer with a small team that I headed, 7,000+ registered users |
| `meta` | Role: Founding Software Engineer · Users: 7,000+ registered · Mobile: React Native · TypeScript · Backend: Django · PostgreSQL · Redis |
| `links` | `live: null`, `repo: null`, the two store URLs from the test |
| `lede` | The first paragraph of the source, in short form |
| `problem` | Two paragraphs from "My role": start from nothing, then lead and build at once |
| `approach.p` | The product areas, then the reason for one monolith |
| `approach.diagram` | The diagram under "Architecture", unchanged |
| `decisions` | `01` to `06` from "Decisions worth defending" |
| `proof.bullets` | The five rows of "Measured impact", median and 95th percentile response times, backend tests, device test flows, Sentry and PostHog. State that app changes reach users when they update |
| `scope`, `shot` | `null` |

- [ ] **Step 4: Show the store links.** In `ventures` add `appStore` and `playStore`. In `CaseStudy.jsx` add two `btn` links ("App Store" primary, "Google Play" secondary) and include them in `hasLinks`. In `Building.jsx` add two `repo` links with the same labels. Both open in a new tab and show only when the field exists.

- [ ] **Step 5:** In `app/work/page.jsx`, change the description to say "six systems" and name the Shway social plans app. Delete `public/work/shway-site.png`.

- [ ] **Step 6:** Run `npm test && npm run build`. Expected: PASS.

- [ ] **Step 7: Commit** as `feat(work): show the Shway App as shipped work and case study`.

### Task 2: Point the home page to the right Shway

**Files:**
- Modify: `data/content.js`, `components/Services.jsx`, `test/content.test.mjs`

- [ ] **Step 1: Add the failing test**

```js
test("home page separates the app from the landing page", () => {
  const web = services.find((s) => s.slug === "websites");
  assert.deepEqual(web.proof, {
    label: "Shway Website Landing Page",
    href: "https://www.letshway.com",
    external: true,
  });
  assert.equal(hero.rows[0].links[0].label, "Shway App");
  assert.deepEqual(hero.figures[1].lines, ["Shipped", "from spec to working software"]);
  const line = roles.find((r) => r.co === "Shway").line;
  assert.ok(line.includes("1,394") && line.includes("63") && !line.includes("30 milliseconds"));
});
```

Add `hero`, `roles` and `services` to the import.

- [ ] **Step 2:** Run `npm test`. Expected: FAIL.

- [ ] **Step 3:** Make the content changes. The record line is: "I built the social events app from zero and shipped it to the App Store and Google Play, where real people use it to meet up. I own it end to end, I cut the city page list from 1,394 milliseconds to 63, and I act on live user feedback." In `Services.jsx`, when `proof.external` is true, add `target="_blank" rel="noopener noreferrer"` and use the arrow `↗`.

- [ ] **Step 4:** Run `npm test && npm run build`. Expected: PASS.

- [ ] **Step 5:** In a browser, at desktop and phone width, check `/`, `/work`, `/work/shway` and `/llms.txt` against the Review Focus list.

- [ ] **Step 6: Commit** as `content(home): separate the Shway App from the landing page`.
