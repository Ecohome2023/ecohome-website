import { test } from "node:test";
import assert from "node:assert/strict";
import { SHORT_CODE_RE, shortCode } from "./planVisit";

test("short code is invoice number plus the first six characters of the job id", () => {
  assert.equal(shortCode("281", "job_ff488d8222744dd1bcfb98efd9b824ff"), "281-ff488d");
  assert.equal(shortCode("194-2", "ab12cd8222744dd1bcfb98efd9b824ff"), "194-2-ab12cd");
});

test("short code pattern accepts real codes and rejects guesses", () => {
  assert.deepEqual(SHORT_CODE_RE.exec("281-ff488d")?.slice(1), ["281", "ff488d"]);
  assert.deepEqual(SHORT_CODE_RE.exec("194-2-ab12cd")?.slice(1), ["194-2", "ab12cd"]);
  assert.equal(SHORT_CODE_RE.exec("281"), null);
  assert.equal(SHORT_CODE_RE.exec("281-ff48"), null);
  assert.equal(SHORT_CODE_RE.exec("281-zzzzzz"), null);
});
