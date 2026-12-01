/**
 * 1-12 · 作业：把 example.js 拆成四个函数
 * 填完运行：npm run day12
 */
import { readFileSync } from "node:fs";

/** 统计词频：转小写、去标点、按空白切词、数次数 */
export function countWords(text) {
  throw new Error("countWords 未实现");
}

/** 取前 n 名：按次数降序，同频按字母序 */
export function topWords(counts, n) {
  throw new Error("topWords 未实现");
}

/** 生成多行报表；空文本返回 "（没有内容）" */
export function formatReport(text, n) {
  throw new Error("formatReport 未实现");
}

/** 读取文件内容（utf8） */
export function loadText(filePath) {
  throw new Error("loadText 未实现");
}
