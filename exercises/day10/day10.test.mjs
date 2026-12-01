import { test } from "node:test";
import assert from "node:assert/strict";

import summarize, { add, formatPrice } from "./index.js";
import { mul } from "./math.js";

test("1. math.js 导出 add", () => {
  assert.equal(add(2, 3), 5);
});

test("2. math.js 导出 mul", () => {
  assert.equal(mul(2, 3), 6);
});

test("3. format.js 导出 formatPrice", () => {
  assert.equal(formatPrice(12), "¥12.00");
  assert.equal(formatPrice(12.5), "¥12.50");
});

test("4. index.js 再导出了可用的 add 和 mul", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(mul(2, 3), 6);
});

test("5. index.js 再导出了可用的 formatPrice", () => {
  assert.equal(formatPrice(1), "¥1.00");
});

test("6. index.js 有默认导出，且能调用", () => {
  assert.equal(typeof summarize, "function");
  assert.equal(summarize([]), "合计 ¥0.00");
});

test("7. summarize 用 add 累加并格式化", () => {
  assert.equal(summarize([1, 2, 3]), "合计 ¥6.00");
  assert.equal(summarize([10, 0.5]), "合计 ¥10.50");
});

test("8. summarize 处理空数组", () => {
  assert.equal(summarize([]), "合计 ¥0.00");
});
