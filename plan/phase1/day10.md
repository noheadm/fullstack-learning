# 1-10 · 模块与文件组织（2h）

> 本节目标：会把一个文件里的函数拆到多个文件，用 `export` / `import` 互相引用。
> 代码：`exercises/day10/`，测试：`npm run day10`
> 依赖：1-6（模块模式）已经让你见过"一个文件里藏状态"，本节讲"多个文件之间怎么协作"。

---

## 一、`export`：把东西公开出去

一句话：给一个函数或变量挂上“对外可见”的牌子，别的文件才拿得到。

**简介**

`export` 用来把变量、函数、类暴露给其他文件。没加 `export` 的东西，只能在本文件内使用。

**语法**

```js
export const 名字 = 值;
export function 函数名() {}
export class 类名 {}
```

**实例**

```js
// math.js
export function add(a, b) {
  return a + b;
}

function secret() {}   // 没 export，外部拿不到
```

**参数说明**

| 位置 | 含义 |
|------|------|
| `export` 后面 | 任何合法的声明（const / let / function / class） |

**注意**

- 一个文件可以有**任意多个**命名导出
- 导出的是"名字"，导入时名字必须对上（除非用 `as` 改名）

---

## 二、`export default`：默认导出

一句话：每个文件留一个“主出口”，导入的时候名字随便起。

**简介**

每个文件最多一个默认导出，导入时名字可以随便起。

**语法**

```js
export default function 名字可以省略() {}
export default 表达式;
```

**实例**

```js
// greet.js
export default function (name) {
  return `你好，${name}`;
}
```

```js
// main.js
import anyName from "./greet.js";   // 名字随便起
anyName("小明");                     // "你好，小明"
```

**注意**

- 一个文件只能有一个 `default`
- 命名导出和默认导出可以同时存在

---

## 三、`import`：把东西拿进来

一句话：去别的文件里取东西，写清“取哪个、从哪取”。

**简介**

`import` 用来引入别的文件导出的内容。必须写在文件顶部。

**语法**

```js
import { 名字1, 名字2 } from "./路径.js";     // 命名导入
import 名字 from "./路径.js";                  // 默认导入
import * as 全部 from "./路径.js";             // 全部导入成一个对象
import { 原名 as 新名 } from "./路径.js";       // 改名
```

**实例**

```js
// 命名导入
import { add } from "./math.js";
add(1, 2);   // 3

// 全部导入
import * as math from "./math.js";
math.add(1, 2);   // 3

// 改名
import { add as sum } from "./math.js";
sum(1, 2);        // 3
```

**参数说明**

| 写法 | 得到什么 |
|------|----------|
| `{ a, b }` | 只拿指定的命名导出 |
| 直接写一个名字 | 拿默认导出 |
| `* as ns` | 把该文件所有命名导出装进一个对象 |

**注意**

- 路径必须是**字符串**，同目录要写 `./`，否则会被当成 npm 包
- 必须带扩展名 `.js`（Node 的 ESM 规则）
- `import` 只能写在模块顶层，不能写在函数里

---

## 四、`package.json` 里的 `"type": "module"`

一句话：告诉 Node“这个项目按新规矩解析文件”，不写就只能用老写法。

**简介**

决定 `.js` 文件按哪种模块系统解析。写了 `"type": "module"` 才能用 `import` / `export`。

**语法**

```json
{
  "name": "我的项目",
  "type": "module",
  "scripts": {
    "start": "node index.js"
  }
}
```

**实例**

没有这一行时跑 `node index.js` 会报：

```
SyntaxError: Cannot use import statement outside a module
```

中文：不能在模块外使用 import 语句。

**注意**

- 你的项目已经有了，所以一直没遇到这个错
- `.mjs` 后缀的文件无论有没有这行都按 ESM 处理

---

## 五、`npm run` 与 scripts

一句话：给长命令起个短名字，以后只敲短名字。

**简介**

`package.json` 的 `scripts` 是一组命令别名，用 `npm run 名字` 执行。

**语法**

```json
"scripts": {
  "day10": "node --test \"exercises/day10/*.test.mjs\""
}
```

**实例**

```bash
npm run day10
# 等价于执行：node --test "exercises/day10/*.test.mjs"
```

**注意**

- 必须在本项目根目录（有 `package.json` 的地方）执行
- 名字里有冒号也能用，如 `dev:server`

---

## 六、综合实例：把工具拆成三个文件

一句话：对外只留一个入口 `index.js`，里面怎么拆外面不用管。

**目录结构**

```
exercises/day10/
  math.js       数学函数
  format.js     格式化函数
  index.js      统一出口
  day10.test.mjs
```

**math.js**

```js
export function add(a, b) {
  return a + b;
}

export function mul(a, b) {
  return a * b;
}
```

**format.js**

```js
export function formatPrice(n) {
  return `¥${n.toFixed(2)}`;
}
```

**index.js**（再导出 + 默认导出）

```js
export { add, mul } from "./math.js";        // 直接再导出
export { formatPrice } from "./format.js";

import { add } from "./math.js";
import { formatPrice } from "./format.js";

export default function summarize(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total = add(total, nums[i]);
  }
  return `合计 ${formatPrice(total)}`;
}
```

**调用方**

```js
import summarize, { add, formatPrice } from "./index.js";

add(1, 2);              // 3
formatPrice(12);        // "¥12.00"
summarize([1, 2, 3]);   // "合计 ¥6.00"
```

**为什么要 index.js**：调用方只记一个入口文件，内部怎么拆随便改。

---

## 七、常用写法对照

| 需求 | 写法 |
|------|------|
| 导出多个函数 | `export function a() {}` + `export function b() {}` |
| 导出一个主要功能 | `export default function () {}` |
| 导入指定的几个 | `import { a, b } from "./x.js"` |
| 导入默认导出 | `import x from "./x.js"` |
| 导入全部 | `import * as ns from "./x.js"` |
| 改名 | `import { a as b } from "./x.js"` |
| 转手再导出 | `export { a } from "./x.js"` |

---

## 八、常见报错

| 报错 | 中文 | 原因 |
|------|------|------|
| `Cannot use import statement outside a module` | 不能在模块外使用 import | 缺 `"type": "module"` 或没写 `.mjs` |
| `The requested module './x.js' does not provide an export named 'a'` | 该模块没有名为 a 的导出 | 名字拼错，或那边忘了 `export` |
| `Cannot find package 'x.js'` | 找不到名为 x.js 的包 | 路径少了 `./` |
| `ERR_MODULE_NOT_FOUND` | 找不到模块 | 扩展名漏写，或路径写错 |

---

## 九、本节练习

打开 `exercises/day10/`，三个文件都要自己写：

1. `math.js`：导出 `add` 和 `mul`
2. `format.js`：导出 `formatPrice`，保留两位小数
3. `index.js`：再导出上面三个，并默认导出一个 `summarize(nums)`

`summarize` 的规则：用 `add` 累加，最后用 `formatPrice` 输出 `合计 ¥x.xx`；空数组输出 `合计 ¥0.00`。

```bash
npm run day10
```

## 十、验收线

8 条测试全绿，且能回答：

1. `export` 和 `export default` 的区别是什么？
2. 一个文件能有两个 `default` 吗？
3. 为什么同目录导入要写 `./`？
4. `index.js` 这种"统一出口"有什么好处？
