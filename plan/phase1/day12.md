# 1-12 · 文本统计报表（2h）

> 今天只做一件事：**读一个文件，统计词频，打印成一张表**。
> 只引入一个新东西：`fs.readFileSync`（读文件）。其余全是已经学过的。

## 0. 先看成品

跑一下：

```bash
node exercises/day12/example.js
```

输出：

```
词频 Top 3
1. the — 4 次
2. dog — 2 次
3. fox — 2 次
```

这就是今天要做出来的东西。先跑通，再看它是怎么写的。

---

## 1. 完整示例（先读，不要求背）

`exercises/day12/example.js`：

```js
import { readFileSync } from "node:fs";

// ① 读文件
const text = readFileSync("./exercises/day12/sample.txt", "utf8");

// ② 转小写、去标点、切成单词
const words = text
  .toLowerCase()
  .replace(/[^\p{L}\p{N}\s]/gu, " ")
  .split(/\s+/)
  .filter(Boolean);

// ③ 数每个词出现几次
const counts = {};
for (const word of words) {
  counts[word] = (counts[word] ?? 0) + 1;
}

// ④ 排序，取前 3
const top = Object.entries(counts)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .slice(0, 3);

// ⑤ 打印
let out = `词频 Top ${top.length}\n`;
top.forEach(([word, n], i) => {
  out += `${i + 1}. ${word} — ${n} 次\n`;
});
console.log(out.trimEnd());
```

---

## 2. 逐段拆开看

| 段 | 在干什么 | 用到的旧知识 |
|----|----------|--------------|
| ① | 把文件内容读成一个字符串 | 新：`readFileSync` |
| ② | 统一成小写、把标点换成空格、按空白切词 | 0-2 字符串、1-5 正则 |
| ③ | 用对象当计数器 | 0-7 对象、1-5 reduce 的写法 |
| ④ | 转成 `[词, 次数]` 数组，按次数降序、同频按字母序 | 0-8 `sort`、`Object.entries` |
| ⑤ | 拼成多行文本 | 0-2 模板字符串 |

除了 `readFileSync`，没有新东西。看不懂的段，回去翻对应那一项，不用往下猜。

---

## 3. 今天唯一的新东西：`readFileSync`

**一句话**：把磁盘上的文件整个读进内存，变成一串字符。

**语法**

```js
import { readFileSync } from "node:fs";

const text = readFileSync(文件路径, "utf8");
```

**参数**

| 参数 | 作用 |
|------|------|
| 文件路径 | 字符串；相对于**你执行命令时所在的目录** |
| `"utf8"` | 编码。不写会得到一堆字节，不是你想要的文字 |

**实例**

```js
import { readFileSync } from "node:fs";

const text = readFileSync("./exercises/day12/sample.txt", "utf8");
console.log(text.length);   // 字符数
```

**注意**

- 路径写错会直接抛错：`ENOENT: no such file or directory`（中文：文件不存在）
- 它是**同步**的：读完才往下走。小文件够用，大文件会卡住程序（异步读法以后再讲）
- 返回值是 `string`，不是数组，要自己切词

---

## 4. 三个变式（由易到难，逐个做）

前两个是“改一行就能跑”，第三个要自己写一点。

### 变式 A：只统计前 5 名

把 `slice(0, 3)` 改成 `slice(0, 5)`，跑一次看输出变化。

### 变式 B：过滤掉只出现 1 次的词

在排序之前加一步：

```js
const filtered = Object.entries(counts).filter(([, n]) => n > 1);
```

### 变式 C：拆成函数（今天的正式作业）

打开 `exercises/day12/report.js`，把示例拆成四个函数：

| 函数 | 输入 | 输出 |
|------|------|------|
| `countWords(text)` | 一段文本 | `{ 词: 次数 }` |
| `topWords(counts, n)` | 计数对象、n | `[[词, 次数], ...]` |
| `formatReport(text, n)` | 文本、n | 多行字符串 |
| `loadText(filePath)` | 路径 | 文件内容字符串 |

`formatReport` 的格式固定为：

```
词频 Top 2
1. the — 4 次
2. dog — 2 次
```

空文本返回 `（没有内容）`。

```bash
npm run day12
```

---

## 5. 卡住时按这个顺序查

1. 报 `ENOENT` → 路径错了，确认你在 `~/code/fullstack-learning` 下执行
2. 结果是空数组 → 先 `console.log(words.slice(0, 10))` 看切词对不对
3. 排序不对 → 比较函数要返回数字，`b[1] - a[1]` 是降序
4. 字符串格式差一点 → 对着测试的期望值逐字比，空格和换行都算

---

## 6. 验收

- `npm run day12` 8 条全绿
- `node exercises/day12/example.js` 能打印出 top 3
- 能口述：`readFileSync` 的两个参数分别是什么，不写 `"utf8"` 会得到什么
