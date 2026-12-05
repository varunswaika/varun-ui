// Checks the published root page, pages/index.html: it opens on the specimen
// itself, not a redirect, and every token it names is one the shell declares.
// Run: node --test shell/test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const page = read("../../pages/index.html");
const tokens = read("../tokens.css");

test("the root page is the specimen, not a redirect", () => {
  assert.doesNotMatch(page, /http-equiv="refresh"/);
  assert.match(page, /<h1>varun-ui<\/h1>/);
});

test("the root page links the shell beside it", () => {
  assert.match(page, /href="shell\/shell\.css"/);
  assert.match(page, /src="shell\/shell\.js"/);
});

test("every --site-* and --px-* the page names is declared in tokens.css", () => {
  const declared = new Set(
    [...tokens.matchAll(/(--(?:site|px)-[\w-]+):/g)].map((m) => m[1]),
  );
  // Names built in the script ("--px-${hue}${shade}") are checked by hand
  // below; a literal name must be declared.
  const named = new Set(
    [...page.matchAll(/--(?:site|px)-[a-z0-9-]*[a-z0-9]/g)].map((m) => m[0]),
  );
  const missing = [...named].filter((name) => !declared.has(name));
  assert.deepEqual(missing, []);
});

test("the pastel grid's built names exist for each hue it shows", () => {
  for (const hue of ["sunflower", "blue", "mint", "blush", "peach", "meadow"]) {
    assert.ok(tokens.includes(`--px-${hue}:`), hue);
    assert.ok(tokens.includes(`--px-${hue}-deep:`), `${hue}-deep`);
  }
});
