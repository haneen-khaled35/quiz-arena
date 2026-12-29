 import{ test } from "node:test";
import assert from "node:assert/strict";
import {
  validateQuestionText,
  validateOptions,
  validateAnswer,
} from "../js/validate.js";
import {
  categoriesOf,
  countByCategory,
  filterByCategory,
  topScores,
} from "../js/stats.js";

test("validateQuestionText enforces minimum length", () => {
  assert.notEqual(validateQuestionText("short"), "");
  assert.equal(
    validateQuestionText("What is the capital of Libya?"),
    ""
  );
});

test("validateOptions rejects duplicates and empty items", () => {
  assert.notEqual(validateOptions(["A", "A"]), "");
  assert.notEqual(validateOptions(["A", ""]), "");
  assert.equal(validateOptions(["Option 1", "Option 2"]), "");
});

test("validateAnswer checks matching option", () => {
  assert.notEqual(validateAnswer("Wrong", ["A", "B"]), "");
  assert.equal(validateAnswer("a", ["A", "B"]), "");
});

test("stats helpers compute categories, counts, filter, and top scores", () => {
  const qs = [
    { category: "JS" },
    { category: "CSS" },
    { category: "JS" },
  ];
  assert.deepEqual(categoriesOf(qs).sort(), ["CSS", "JS"]);
  assert.deepEqual(countByCategory(qs), { JS: 2, CSS: 1 });
  assert.equal(filterByCategory(qs, "JS").length, 2);

  const scores = [{ score: 40 }, { score: 100 }, { score: 70 }];
  assert.deepEqual(
    topScores(scores, 2).map((r) => r.score),
    [100, 70]
  );
});