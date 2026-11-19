import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, isValidName, isValidPassword, normalizeEmail, normalizeName, normalizeStringArray } from "../utils/validation.js";

test("normalizeEmail trims spaces and lowercases", () => {
  assert.equal(normalizeEmail("  Student@Example.COM "), "student@example.com");
});

test("isValidEmail accepts a normal email and rejects invalid input", () => {
  assert.equal(isValidEmail("student@example.com"), true);
  assert.equal(isValidEmail("student@"), false);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail("x".repeat(250) + "@a.com"), false);
});

test("isValidPassword requires at least six characters", () => {
  assert.equal(isValidPassword("12345"), false);
  assert.equal(isValidPassword("123456"), true);
  assert.equal(isValidPassword(""), false);
  assert.equal(isValidPassword(null), false);
});


test("password length is limited to 72 characters", () => {
  assert.equal(isValidPassword("a".repeat(72)), true);
  assert.equal(isValidPassword("a".repeat(73)), false);
});

test("name validation trims and checks reasonable length", () => {
  assert.equal(normalizeName("  Ada   Lovelace "), "Ada Lovelace");
  assert.equal(isValidName("Ada Lovelace"), true);
  assert.equal(isValidName("A"), false);
  assert.equal(isValidName("A".repeat(81)), false);
});

test("normalizeStringArray trims, filters, and removes exact duplicates", () => {
  assert.deepEqual(normalizeStringArray([" React ", "React", "", 3, "Python"]), ["React", "Python"]);
  assert.deepEqual(normalizeStringArray("React"), []);
});
