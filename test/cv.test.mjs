import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { requestCv } from "../lib/cv.js";

const opts = { apiKey: "re_test", ownerEmail: "owner@example.com", ownerPhone: "+91 00000 00000", pdf: Buffer.from("pdf") };
const visitor = { name: "Asha", email: "Asha@Example.com" };
let calls;
let failPath;

beforeEach(() => {
  calls = [];
  failPath = null;
  console.error = () => {};
  globalThis.fetch = async (url, init) => {
    const path = new URL(url).pathname;
    calls.push({ path, body: JSON.parse(init.body) });
    return new Response("{}", { status: path === failPath ? 500 : 200 });
  };
});

test("sends the PDF, saves the contact and tells the owner", async () => {
  assert.equal((await requestCv(visitor, opts)).status, 200);
  assert.deepEqual(calls.map((c) => c.path), ["/emails", "/contacts", "/emails"]);
  assert.deepEqual(calls[0].body.to, ["asha@example.com"]);
  assert.equal(calls[0].body.attachments[0].content, Buffer.from("pdf").toString("base64"));
  assert.doesNotMatch(calls[0].body.text, /Asha/);
  assert.equal(calls[0].body.subject, "Resume - Raghav Gupta");
  assert.match(calls[0].body.text, /owner@example\.com or by phone at \+91 00000 00000/);
  assert.deepEqual(calls[2].body.to, ["owner@example.com"]);
});

test("rejects bad input without sending", async () => {
  for (const bad of [null, {}, { name: "A", email: "nope" }, { name: " ", email: "a@b.co" }, { name: "a".repeat(81), email: "a@b.co" }]) {
    assert.equal((await requestCv(bad, opts)).status, 400);
  }
  assert.equal(calls.length, 0);
});

test("ignores a bot that fills the hidden field", async () => {
  assert.equal((await requestCv({ ...visitor, website: "x" }, opts)).status, 200);
  assert.equal(calls.length, 0);
});

test("reports an error when the key is missing or the send fails", async () => {
  assert.equal((await requestCv(visitor, { ...opts, apiKey: undefined })).status, 502);
  failPath = "/emails";
  assert.equal((await requestCv(visitor, opts)).status, 502);
  assert.equal(calls.length, 1);
});

test("still succeeds and warns the owner when the contact is not saved", async () => {
  failPath = "/contacts";
  assert.equal((await requestCv(visitor, opts)).status, 200);
  assert.match(calls[2].body.text, /NOT saved/);
});
