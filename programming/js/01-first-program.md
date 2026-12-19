# 第 1 课：先跑起来、变量、类型

> **本课学完，你能看懂 mc-motd 里 `motd.js` 开头那几行**：版本号常量、语言配置、`--help` 里的文字，靠的就是这里讲的变量、字符串和数字。

## 1. 运行一段 JS

```bash
node -e 'console.log("你好，编程")'
```

- `node` 是运行 JS 的程序；`-e` 表示“直接执行引号里的代码”。
- **引号必须加**：zsh 里括号和 `*` 会被当成通配符，不加会报 `no matches found`。
- `console.log` 把东西打印到终端。

本机也装了 `bun`，同一份代码换成 `bun -e '...'` 也能跑，启动更快。下面都写 `node`，你愿意就换。

存成文件再跑：

```bash
mkdir -p ~/code/js && cd ~/code/js
cat > hello.js <<'JS'
console.log("你好，编程");
JS
node hello.js
```

## 2. 变量：给数据起名字

```js
let name = "小明";   // 可以改
const age = 14;      // 不能改，改了报 TypeError

name = "小红";
console.log(name, age);
```

- 优先用 `const`，确实要改再用 `let`。
- 名字不能以数字开头、不能有空格、区分大小写。
- **加分号**：不加也能跑，但下一行以 `(`、`[`、`` ` `` 开头时会出谜之错误（第 1 课附录 A 有例子）。

## 3. 类型：数据有几种基本样子

```js
const s = "文本";        // string
const n = 42;            // number（没有整数/小数之分）
const b = true;          // boolean
const nothing = null;    // 空
let notSet;              // undefined（声明了没赋值）

console.log(typeof s, typeof n, typeof b);
```

`typeof` 用来问“这是什么类型”，调试时非常常用。

## 4. 拼接与模板字符串

```js
const name = "小明";
const age = 14;

console.log("我叫" + name + "，今年" + age + "岁");
console.log(`我叫${name}，今年${age}岁`);   // 反引号，推荐
```

模板字符串里 `${}` 中间可以放**表达式**，不只是变量：`` `${age + 1}` ``、`` `${age > 12 ? "大孩子" : "小朋友"}` ``。

## 5. 运算

```js
7 + 3      // 10
7 / 3      // 2.3333...（JS 没有整除）
7 % 3      // 1（余数）
2 ** 10    // 1024（乘方）
```

浮点数有误差：`19.9 * 3` 得到 `59.699999999999996`，要显示两位就用 `(19.9 * 3).toFixed(2)`。

## 动手题（必须自己写）

1. 新建 `me.js`：用 `const` 声明名字、年龄、学校，用一条模板字符串打印成一句话。
2. 计算 `(3 + 4) * 5` 并打印；再打印 `7 % 3`、`2 ** 8`。
3. 声明 `const price = 19.9` 和 `let count = 3`，打印总价，保留两位小数。
4. 故意改一次 `const` 声明的变量，把报错原文抄到注释里。

---

## 附录 A：报错第一眼怎么看（3 分钟版）

报错长得吓人，但只需要看三处：

```text
TypeError: Assignment to constant variable.        ← ① 第一行：错误类型 + 一句话原因
    at Object.<anonymous> (/home/you/code/me.js:5:3) ← ② 第一个带你自己文件名的行：位置
    at Module._compile (node:internal/modules/cjs/loader:1356:14)
```

1. **第一行**：错误类型（`TypeError`、`ReferenceError`、`SyntaxError`）和原因。
2. **第一个出现你自己文件名的 `at` 行**：`文件:行:列`，直接跳过去。
3. 剩下的 `node:internal/...` 是 Node 自己的调用栈，初学阶段可以忽略。

三种最常见的错误：

| 报错 | 意思 | 常见原因 |
|---|---|---|
| `ReferenceError: x is not defined` | 用了没定义的变量 | 名字拼错、忘了声明 |
| `TypeError: Cannot read properties of undefined` | 在 `undefined` 上取属性 | 上一步拿到的值不存在（拼错 JSON 字段名） |
| `SyntaxError: Unexpected token` | 语法坏了 | 少括号、少引号、**用了中文标点** |

## 下一课
条件与循环：让程序自己判断、自己重复。
