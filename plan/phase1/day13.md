# 1-13 · 文件读不到怎么办（2h）

> 今天只学一件事：**程序出事时，别让它整个崩掉，给它一条退路。**
> 新概念只有一个：`try / catch`。
> 代码：`exercises/day13/`，测试：`npm run day13`

## 0. 先看它怎么崩

跑一下：

```bash
node -e 'const {readFileSync} = require("node:fs"); readFileSync("./不存在的文件.txt","utf8")'
```

输出：

```
Error: ENOENT: no such file or directory, open './不存在的文件.txt'
```

`ENOENT` 是 "Error NO ENTry" 的缩写，意思是**找不到这个文件**。

注意：程序直接停了，后面的代码一行都没跑。这在小工具里无所谓，在服务里就是“一个用户请求把整个进程搞挂”。

---

## 1. 解决办法：`try / catch`

一句话：把可能出事的代码放进 `try`，出事就跳到 `catch`，后面的代码继续跑。

**语法**

```js
try {
  // 可能出错的代码
} catch (err) {
  // 出错时走这里，err 是错误对象
}
```

**实例**

```js
import { readFileSync } from "node:fs";

function safeLoadText(filePath) {
  try {
    return readFileSync(filePath, "utf8");
  } catch (err) {
    console.log("读取失败：", err.message);
    return null;
  }
}

console.log(safeLoadText("./exercises/day13/sample.txt"));   // 文件内容
console.log(safeLoadText("./不存在.txt"));                    // null，不崩
console.log("程序继续跑");
```

**输出**

```
读取失败： ENOENT: no such file or directory, open './不存在.txt'
null
程序继续跑
```

**参数说明**

| 位置 | 含义 |
|------|------|
| `try { }` | 包住"可能抛错"的代码，可以有任意多行 |
| `catch (err)` | 接住错误。`err.message` 是原因，`err.name` 是类型（`Error`、`TypeError`…） |
| 括号里的 `err` | 名字随便起，习惯写 `err` 或 `e` |

**注意**

- `try` 里出错后，**`try` 剩下的代码不再执行**，直接跳 `catch`
- `catch` 里可以什么都不做，但那样问题会被吞掉，至少打一行日志
- 不是所有错误都该吞：读不到文件可以给默认值；参数写错就该让它崩，让你看见

---

## 2. 两条路：给默认值，还是继续往上抛

**路 A：能兜底就给默认值**

```js
function loadConfig(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return {};          // 配置读不到就用空配置，程序还能跑
  }
}
```

**路 B：兜不住就重新抛**

```js
function loadRequired(path) {
  try {
    return readFileSync(path, "utf8");
  } catch (err) {
    throw new Error(`必需的配置文件读取失败：${path}`);   // 带上上下文再抛
  }
}
```

判断标准：**这个错误发生之后，程序还能不能正常干活？**

- 能 → 给默认值，记录日志
- 不能 → 重新抛，让上层处理

**`catch {}` 省略参数**：只在完全不关心错误内容时写；否则保留 `err`。

---

## 3. 今天要写的两个函数

打开 `exercises/day13/safe.js`：

| 函数 | 行为 |
|------|------|
| `safeLoadText(filePath)` | 读成功返回文本；失败返回 `null`，不抛错 |
| `reportFromFile(filePath, n)` | 读成功返回 `formatReport` 的结果；失败返回 `读取失败：${err.message}` |

`reportFromFile` 可以直接复用 1-12 的 `formatReport`：

```js
import { formatReport } from "../day12/report.js";
```

跨目录引用要写 `../`：`..` 表示上一级目录。

---

## 4. 常见坑

**① `catch` 里又抛错，但没人接**

```js
try {
  JSON.parse("坏");
} catch (err) {
  throw err;             // 等于没 catch
}
```

**② `try` 包得太大**

```js
try {
  const text = readFileSync(path, "utf8");
  const data = parse(text);
  save(data);
} catch {
  // 到底是读失败、解析失败还是保存失败？分不清
}
```

只包**真正可能出错的那一行**，问题才好定位。

**③ 把错误吞掉，什么也不做**

```js
} catch {}    // 线上表现为"点了没反应"
```

---

## 5. 验收

- `npm run day13` 6 条全绿
- 不存在的文件不会让程序崩
- 能回答：`try` 里出错后，`try` 剩下的代码会执行吗？
