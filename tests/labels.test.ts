import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cleanLabel } from "../src/lib/labels";

describe("cleanLabel", () => {
  it("strips leading and trailing emoji from sheet titles", () => {
    assert.equal(cleanLabel("🥪Sandwiches"), "Sandwiches");
    assert.equal(cleanLabel("🍦Soft Serve Icecream"), "Soft Serve Icecream");
    assert.equal(cleanLabel("☕️ Tiramisu Balls Gathering Box"), "Tiramisu Balls Gathering Box");
  });

  it("leaves plain names alone", () => {
    assert.equal(cleanLabel("Popsicle Gathering Box (6pcs)"), "Popsicle Gathering Box (6pcs)");
  });
});
