import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, hero, hobbies, roles, services, systems, ventures } from "../data/content.js";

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
  assert.ok(!line.includes("1,394") && !line.includes("30 milliseconds"));
});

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

test("home page lists live work in order, counts seven, and shows hobby work", () => {
  assert.deepEqual(hero.rows[0].links.map((l) => l.label),
    ["Shway App", "Wishcode", "GitIssue", "Steno", "Equity Crew", "Git Guide"]);
  assert.equal(hero.figures[1].n, "7 Products");
  assert.deepEqual(hobbies.map((h) => [h.name, h.live, h.repo]), [
    ["Song Hop", "https://song-stream-eta.vercel.app", "https://github.com/raghavg27/song-stream"],
    ["Hisaab", "https://hisaab-liart-kappa.vercel.app", "https://github.com/raghavg27/hisaab"],
  ]);
});

test("new case studies claim only what their code does", () => {
  const text = (slug) => JSON.stringify(caseStudies.find((c) => c.slug === slug));
  // GitIssue checks only the listed screen names, not the title or body that the model writes.
  assert.doesNotMatch(text("gitissue"), /cannot invent|how well the model listens|screen names that are really in the code/);
  // Some Wishcode reads query tables directly from the server.
  assert.doesNotMatch(text("wishcode"), /Every read and write goes through functions/);
});

test("every project is in the system design section, except steno", () => {
  const shown = [systems.main.slug, ...systems.others.map((o) => o.slug)];
  // Steno is a writing standard, so it has no system to show.
  const expected = caseStudies.map((c) => c.slug).filter((slug) => slug !== "steno");
  assert.deepEqual([...shown].sort(), expected.sort());
  assert.equal(systems.main.slug, "shway");
});

test("the system design numbers come from the shway study", () => {
  const study = JSON.stringify(caseStudies.find((c) => c.slug === "shway"));
  const numbers = JSON.stringify([systems.main.stats, systems.main.decisions]).match(/\d(?:[\d,.]*\d)?(?:ms|s\b|%)?/g);
  for (const n of numbers) assert.ok(study.includes(n), `${n} is not in the case study`);
});
