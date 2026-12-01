/**
 * 1-11 · 错误处理
 * 填完运行：npm run day11
 */

/** 校验错误：带 field 字段，name 是 "ValidationError" */
export class ValidationError extends Error {
  constructor(field, message) {
    throw new Error("ValidationError 未实现");
  }
}

/** 解析 JSON；失败返回 fallback，不抛错 */
export function safeParse(text, fallback = null) {
  throw new Error("safeParse 未实现");
}

/** 执行 fn；无论成败都调用 cleanup；返回 fn 的结果（出错则继续抛） */
export function runWithCleanup(fn, cleanup) {
  throw new Error("runWithCleanup 未实现");
}

/** 合法返回 true；名字为空或年龄不是非负数字时抛 ValidationError */
export function validateUser(user) {
  throw new Error("validateUser 未实现");
}

/** ValidationError → "validation"，TypeError → "type"，其他 → "unknown" */
export function classify(err) {
  throw new Error("classify 未实现");
}
