import { test } from "node:test";
import assert from "node:assert/strict";
import * as content from "../data/content.js";
import { plain, sentences } from "../lib/text.js";

test("prose splits after each sentence and keeps its marks", () => {
  assert.deepEqual(sentences("**Done.** It costs 3.2s in Next.js. “Yes.” Next"), ["**Done.**", "It costs 3.2s in Next.js.", "“Yes.”", "Next"]);
  assert.equal(plain("a **b** c"), "a b c");
});

test("no sentence line breaks a bold or code mark", () => {
  const walk = (v) => {
    if (typeof v === "string" && !v.includes("\n")) {
      for (const line of sentences(v)) {
        assert.equal((line.match(/\*\*/g) || []).length % 2, 0, line);
        assert.equal((line.match(/`/g) || []).length % 2, 0, line);
      }
    } else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk({ ...content });
});
