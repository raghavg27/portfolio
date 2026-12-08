import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, hero, roles, services, ventures } from "../data/content.js";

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
  assert.ok(line.includes("1,394") && line.includes("63") && !line.includes("30 milliseconds"));
});
