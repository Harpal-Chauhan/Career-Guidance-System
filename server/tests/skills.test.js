import test from "node:test";
import assert from "node:assert/strict";
import { normalizeAssessmentSkills } from "../../client/src/utils/skills.js";

test("assessment skills ignore the Other marker and expand custom skills", () => {
  assert.deepEqual(
    normalizeAssessmentSkills({ skills: ["HTML", "Other"], otherSkill: "React.js, Python; CSS" }),
    ["HTML", "React.js", "Python", "CSS"],
  );
});

test("assessment skills are deduplicated case-insensitively", () => {
  assert.deepEqual(
    normalizeAssessmentSkills({ skills: ["React", "react", "Other"], otherSkill: "PYTHON, python" }),
    ["React", "PYTHON"],
  );
});

test("missing assessment does not fall back to registration skills", () => {
  assert.deepEqual(normalizeAssessmentSkills(null), []);
});
