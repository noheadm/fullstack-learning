import { test } from "node:test";
import assert from "node:assert/strict";

import { countWords, topWords, formatReport, loadText } from "./report.js";

test("1. countWords 基本计数", () => {
  assert.deepStrictEqual(countWords("a b a"), { a: 2, b: 1 });
});

test("2. countWords 忽略大小写和标点", () => {
  assert.deepStrictEqual(countWords("A, a! b."), { a: 2, b: 1 });
});

test("3. countWords 空文本得到空对象", () => {
  assert.deepStrictEqual(countWords(""), {});
});

test("4. topWords 按次数降序", () => {
  assert.deepStrictEqual(topWords({ a: 2, b: 1, c: 5 }, 2), [
    ["c", 5],
    ["a", 2],
  ]);
});

test("5. topWords 同频按字母序", () => {
  assert.deepStrictEqual(topWords({ b: 2, a: 2 }, 2), [
    ["a", 2],
    ["b", 2],
  ]);
});

test("6. formatReport 输出固定格式", () => {
  assert.equal(
    formatReport("the dog the fox", 2),
    "词频 Top 2\n1. the — 2 次\n2. dog — 1 次",
  );
});

test("7. formatReport 空文本", () => {
  assert.equal(formatReport("", 3), "（没有内容）");
});

test("8. loadText 读取示例文件", () => {
  const text = loadText("./exercises/day12/sample.txt");
  assert.ok(text.includes("quick brown fox"));
});
