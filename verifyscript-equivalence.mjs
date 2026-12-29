import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

if (!process.argv[2]) throw new Error("Pass the path to an unmodified checkout of this study's base revision.");
const original = file => import(pathToFileURL(resolve(process.argv[2], "src", file)));
let seed = 47231;
const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2 ** 32);
let comparisons = 0;
function compare(a, b, ...args) {
  assert.deepStrictEqual(a(...args), b(...args));
  comparisons++;
}
const before = await original("index.js");
const after = await import("./src/index.js");
const times = [0, -0, "0.3", 0.5, 1, 1 - Number.EPSILON, 1 + Number.EPSILON, NaN, Infinity, -Infinity, ...Array.from({length: 2048}, () => random() * 3 - 1)];
for (const [name, ease] of Object.entries(before)) {
  for (const t of times) compare(ease, after[name], t);
  for (const property of ["amplitude", "period", "overshoot", "exponent"]) {
    if (!ease[property]) continue;
    for (const p of [0.2, 1, 2, 7]) {
      const a = ease[property](p);
      const b = after[name][property](p);
      for (const t of times) compare(a, b, t);
    }
  }
}
console.log(comparisons, "matching results");
