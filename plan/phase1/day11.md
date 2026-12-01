# 1-11 · 错误处理与调试（2h）

> **状态：已暂停（2026-12-02），不要学这一项。**
>
> `try/catch` 会在 **1-13「文件读不到怎么办」** 里用一个真实场景讲：只讲 `try/catch` 一个概念，讲完立刻用上。
> 这一项把 `try/catch`、自定义错误、调用栈、断点四个东西塞在一起，抽象度过高，暂时跳过。
> 材料保留，需要时再回来看。

> 本节目标：程序出错时不崩，能自己定位问题在哪。
> 代码：`exercises/day11/`，测试：`npm run day11`
> 依赖：1-10（会拆文件了，错误要按文件定位）。

先记住一句话：**报错不是失败，是程序在告诉你去哪修。**

---

## 一、`try` / `catch`：出事了我兜着

一句话：把可能出事的代码包起来，出事就跳到 `catch`，后面的代码继续跑。

**语法**

```js
try {
  // 可能出错的代码
} catch (err) {
  // 出错了走这里，err 是错误对象
}
```

**实例**

```js
try {
  JSON.parse("{坏的 JSON");
} catch (err) {
  console.log("解析失败：", err.message);
}
console.log("程序继续跑");
```

输出：

```
解析失败： Expected property name or '}' in JSON at position 1 (line 1 column 2)
程序继续跑
```

**注意**

- `catch` 里的 `err` 是一个对象，常用 `err.message`（给人看的原因）和 `err.name`（错误类型）
- 不写 `try/catch` 时，错误会一路往上抛，最后让程序退出

---

## 二、`finally`：收尾必跑

一句话：不管成没成功，最后这段都执行。

**语法**

```js
try {
  // 干活
} finally {
  // 收尾：关文件、清定时器、隐藏 loading
}
```

**实例**

```js
function load() {
  try {
    console.log("开始请求");
    return "数据";
  } finally {
    console.log("收起 loading");
  }
}
load();
```

输出：

```
开始请求
收起 loading
```

**注意**

- `return` 也拦不住 `finally`，它会先执行再返回
- 适合放“不管怎样都要做的事”：`clearTimeout`、关闭连接、写日志

---

## 三、`throw`：主动把问题扔出去

一句话：发现数据不对，别装作没事往下算，直接把错误扔出去。

**语法**

```js
throw new Error("说明为什么错");
```

**实例**

```js
function divide(a, b) {
  if (b === 0) {
    throw new Error("除数不能是 0");
  }
  return a / b;
}

divide(6, 0);   // 抛错
```

**注意**

- 抛出去没人接，程序就停
- 错误信息写“人能看懂的原因”，不要写 `"error"` 这种废话
- 用 `new Error(...)`，不要 `throw "字符串"`（拿不到调用栈）

---

## 四、自定义错误：给错误分类

一句话：不同的问题用不同的错误类型，上层就能分开处理。

**语法**

```js
class 我的错误 extends Error {
  constructor(message) {
    super(message);      // 必须调
    this.name = "我的错误";
  }
}
```

**实例**

```js
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

try {
  throw new ValidationError("age", "年龄必须是非负数字");
} catch (e) {
  if (e instanceof ValidationError) {
    console.log("字段：", e.field);     // age
    console.log("原因：", e.message);   // 年龄必须是非负数字
  }
}
```

**注意**

- `extends Error` 后要调用 `super(message)`，否则拿不到 `message`
- `this.name` 默认是 `"Error"`，改成自己的名字，打印时更好认
- 用 `instanceof` 判断类型

---

## 五、读调用栈：出事现场的照片

一句话：从下往上看，能找到“谁调用了谁、你写的那行在哪”。

**实例**

```js
function a() { b(); }
function b() { throw new Error("炸了"); }
a();
```

报错：

```
Error: 炸了
    at b (/Users/you/demo.js:2:20)
    at a (/Users/you/demo.js:1:16)
    at Object.<anonymous> (/Users/you/demo.js:3:1)
```

读法：

| 行 | 意思 |
|----|------|
| 第一行 | 错误类型 + 原因 |
| 第一条 `at` | **出错的那一行**（`b` 的第 2 行） |
| 后面的 `at` | 调用链，谁调用了谁 |

**注意**

- 先看**第一条** `at`（离错误最近的那层）
- 行号:列号 精确到最后一段括号里，别看到就跳
- 如果全是 `node:internal/...`，说明错误出在你没写的地方，往下找第一条你自己的文件

---

## 六、调试的三种手段

**① `console.log`**：最快，用完删掉。

```js
console.log({ user, total });   // 用对象包起来，能看清变量名
```

**② `console.table`**：数组/对象列表更好看。

```js
console.table([{ id: 1, name: "a" }, { id: 2, name: "b" }]);
```

**③ 断点**：让程序停在你指定的那一行。

```bash
node --inspect-brk exercises/day11/demo.js
```

然后在 Chrome 打开 `chrome://inspect`，点 `inspect`，就能单步执行、看每个变量的值。

**注意**

- 断点比 `console.log` 强的地方：能看到**调用栈**和**每层的局部变量**
- 生产代码不要留 `console.log`

---

## 七、常见报错对照

| 报错 | 中文 | 常见原因 |
|------|------|----------|
| `ReferenceError: x is not defined` | 变量不存在 | 拼错、没声明 |
| `TypeError: Cannot read properties of undefined` | 读 undefined 的属性 | 中间某层不存在 |
| `TypeError: x is not a function` | x 不是函数 | `fn` 写成了 `fn()`，或拿到的不是函数 |
| `SyntaxError: Unexpected token` | 出现了不该出现的符号 | 少括号、中文标点 |
| `RangeError: Maximum call stack size exceeded` | 调用栈溢出 | 无限递归、死循环 |
| `Uncaught (in promise)` | Promise 的拒绝没人接 | 少了 `.catch` 或 `try/catch` |

---

## 八、本节练习

打开 `exercises/day11/`，实现四个东西：

1. `ValidationError`：错误子类，带 `field` 字段
2. `safeParse(text, fallback = null)`：解析 JSON，失败返回 `fallback`，不抛错
3. `runWithCleanup(fn, cleanup)`：执行 `fn`，无论成败都调用 `cleanup`，返回 `fn` 的结果
4. `validateUser(user)`：名字为空、年龄不是非负数字时抛 `ValidationError`，否则返回 `true`
5. `classify(err)`：`ValidationError` → `"validation"`，`TypeError` → `"type"`，其他 → `"unknown"`

```bash
npm run day11
```

---

## 九、验收线

10 条测试全绿，且能回答：

1. `try/catch/finally` 三者各自什么时候执行？
2. `throw` 和 `console.error` 有什么本质区别？
3. 自定义错误为什么要 `extends Error` 并调用 `super(message)`？
4. 报错里第一个 `at` 告诉你什么？
5. 什么时候用 `console.log`，什么时候该开断点？
