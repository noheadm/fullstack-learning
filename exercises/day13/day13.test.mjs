import { test } from "node:test";
import assert from "node:assert/strict";

import { safeLoadText, reportFromFile } from "./safe.js";

test("1. safeLoadText 读取存在的文件", () => {
  const text = safeLoadText("./exercises/day13/sample.txt");
  assert.ok(text.includes("hello"));
});

test("2. safeLoadText 读不到时返回 null", () => {
  assert.equal(safeLoadText("./exercises/day13/不存在.txt"), null);
});

test("3. safeLoadText 读不到也不抛错", () => {
  assert.doesNotThrow(() => safeLoadText("./exercises/day13/不存在.txt"));
});

test("4. reportFromFile 正常生成报表", () => {
  assert.equal(
    reportFromFile("./exercises/day13/sample.txt", 2),
    "词频 Top 2\n1. hello — 2 次\n2. world — 1 次",
  );
});

test("5. reportFromFile 文件缺失时返回错误说明", () => {
  const out = reportFromFile("./exercises/day13/不存在.txt", 3);
  assert.ok(out.startsWith("读取失败："));
});

test("6. reportFromFile 文件缺失时不崩，且信息里带路径线索", () => {
  assert.doesNotThrow(() => reportFromFile("./exercises/day13/不存在.txt", 3));
  const out = reportFromFile("./exercises/day13/不存在.txt", 3);
  assert.ok(out.includes("ENOENT"));
});
