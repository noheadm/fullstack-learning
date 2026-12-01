# 1-10 · 模块与文件组织 · 笔记

> 用法：把每个 `答：` 后面的空行填上，别留空。填完这条笔记就算完成。

## 一、我今天做了什么（一句话）

答：学习了如何使用export import

## 二、必须回答的四个问题

**1. `export` 和 `export default` 有什么区别？**

答：export 是命名导出，可以有多个，导入时名字必须对上；export default 是默认导出，每个文件只能有一个，导入时名字随便起。

**2. 一个文件里能有两个 `export default` 吗？为什么？**

答：不能，export default 用于指定模块的默认导出，也就是这个模块最核心、最主要对外暴露的内容。一个模块只能有一个默认导出。

**3. 同目录导入为什么必须写 `./`？少写会怎样？**

答：这是js node.js规定的模块解析规则；少写会被当成第三方模块或内置模块，导致找不到模块

**4. `index.js` 这种"统一出口"有什么好处？**

答：简化路径防止多层嵌套，方便统一管理，降低耦合；方便调用方操作

## 三、踩到的坑

格式：现象 → 原因 → 怎么改。至少写一条，没有就写"没踩坑"。

- 现象：运行脚本只有后三条没过
  原因：index.js没有写import
  改法：添加import

## 四、我自己验证过的命令

把实际跑过的命令和输出贴两三条，证明笔记不是抄的。

```bash
# 例：
# npm run day10
# ℹ tests 8 / pass 8 / fail 0
```

```bash
> day10
> node --test "exercises/day10/*.test.mjs"


ℹ tests 8
ℹ suites 0
ℹ pass 5
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 39.370708
```

## 五、自查

- [✅] `npm run day10` 8/8
- [✅] 三个文件（math.js / format.js / index.js）都是我写的
- [✅] 上面四个问题都能不看资料答出来
- [✅] 已 commit 并 push
