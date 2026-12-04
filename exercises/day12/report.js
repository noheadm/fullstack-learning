/**
 * 1-12 · 作业：把 example.js 拆成四个函数
 * 填完运行：npm run day12
 */
import { readFileSync } from "node:fs";

/** 统计词频：转小写、去标点、按空白切词、数次数 */
export function countWords(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .reduce((counts, word) => {
      counts[word] = (counts[word] ?? 0) + 1;
      return counts;
    }, {});
}

/** 取前 n 名：按次数降序，同频按字母序 */
export function topWords(counts, n) {
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
}

/** 生成多行报表；空文本返回 "（没有内容）" */
export function formatReport(text, n) {
  if (!text) return "（没有内容）";
  const counts = countWords(text);
  const top = topWords(counts, n);
  let out = `词频 Top ${top.length}\n`;
  top.forEach(([word, count], i) => {
    out += `${i + 1}. ${word} — ${count} 次\n`;
  });
  return out.trimEnd();
}

/** 读取文件内容（utf8） */
export function loadText(filePath) {
  return readFileSync(filePath, "utf8");
}
