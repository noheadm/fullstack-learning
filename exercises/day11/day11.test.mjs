import { test } from "node:test";
import assert from "node:assert/strict";

import {
  ValidationError,
  safeParse,
  runWithCleanup,
  validateUser,
  classify,
} from "./errors.js";

test("1. safeParse 解析合法 JSON", () => {
  assert.deepStrictEqual(safeParse('{"a":1}'), { a: 1 });
});

test("2. safeParse 解析失败返回 fallback", () => {
  assert.equal(safeParse("{坏的", "默认"), "默认");
});

test("3. safeParse 默认 fallback 是 null", () => {
  assert.equal(safeParse("不是 JSON"), null);
});

test("4. runWithCleanup 返回 fn 的结果，并执行 cleanup", () => {
  const log = [];
  const result = runWithCleanup(() => 42, () => log.push("cleanup"));
  assert.equal(result, 42);
  assert.deepStrictEqual(log, ["cleanup"]);
});

test("5. runWithCleanup 出错时 cleanup 也会执行，错误继续抛", () => {
  const log = [];
  assert.throws(
    () => {
      runWithCleanup(
        () => {
          throw new Error("boom");
        },
        () => log.push("cleanup"),
      );
    },
    /boom/,
  );
  assert.deepStrictEqual(log, ["cleanup"]);
});

test("6. validateUser 合法数据返回 true", () => {
  assert.equal(validateUser({ name: "小明", age: 18 }), true);
});

test("7. validateUser 名字为空抛 ValidationError", () => {
  assert.throws(
    () => validateUser({ name: "   ", age: 18 }),
    (err) => err instanceof ValidationError && err.field === "name",
  );
});

test("8. validateUser 年龄非法抛 ValidationError", () => {
  assert.throws(
    () => validateUser({ name: "小明", age: -1 }),
    (err) => err instanceof ValidationError && err.field === "age",
  );
});

test("9. ValidationError 的 name 和 message", () => {
  const err = new ValidationError("name", "名字不能为空");
  assert.equal(err.name, "ValidationError");
  assert.equal(err.message, "名字不能为空");
  assert.equal(err.field, "name");
  assert.ok(err instanceof Error);
});

test("10. classify 按错误类型分类", () => {
  assert.equal(classify(new ValidationError("name", "x")), "validation");
  assert.equal(classify(new TypeError("x")), "type");
  assert.equal(classify(new Error("x")), "unknown");
});
