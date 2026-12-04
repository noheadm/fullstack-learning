/**
 * 1-13 · 文件读不到怎么办
 * 填完运行：npm run day13
 */
import { readFileSync } from "node:fs";
import { formatReport } from "../day12/report.js";

/** 读成功返回文本；失败返回 null，不抛错 */
export function safeLoadText(filePath) {
  throw new Error("safeLoadText 未实现");
}

/** 读成功返回报表；失败返回 `读取失败：${err.message}` */
export function reportFromFile(filePath, n) {
  throw new Error("reportFromFile 未实现");
}
