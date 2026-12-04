/**
 * 1-12 · 完整示例
 * 运行：node exercises/day12/example.js
 */
import { readFileSync } from "node:fs";

const text = readFileSync("./exercises/day12/sample.txt", "utf8");

const words = text
  .toLowerCase()
  .replace(/[^\p{L}\p{N}\s]/gu, " ")
  .split(/\s+/)
  .filter(Boolean);

const counts = {};
for (const word of words) {
  counts[word] = (counts[word] ?? 0) + 1;
}
const filtered = Object.entries(counts).filter(([, n]) => n > 1);
const top = filtered
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .slice(0, 5);

let out = `词频 Top ${top.length}\n`;
top.forEach(([word, n], i) => {
  out += `${i + 1}. ${word} — ${n} 次\n`;
});
console.log(out.trimEnd());
