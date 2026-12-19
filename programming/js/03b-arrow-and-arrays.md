# 第 3B 课：箭头函数与数组三件套

> **本课学完，你能看懂 mc-motd 里 `src/motd.js` 的 `sample.map(...)`、`src/web.js` 里筛选请求的 `.filter(...)`，以及按延迟排序的 `.sort(...)`。**

## 1. 箭头函数：更短的写法

```js
const add = (a, b) => a + b;
add(2, 3);   // 5
```

和上一课对照：

```js
function add(a, b) { return a + b; }   // 3A 的写法
const add = (a, b) => a + b;           // 等价，单表达式可省 return 和大括号
```

两种写法在“当参数传给别人”时最有用，因为可以写成一行。

## 2. 数组三件套之 filter：留下满足条件的

```js
const nums = [1, 2, 3, 4, 5, 6];
const evens = nums.filter(n => n % 2 === 0);   // [2, 4, 6]
```

`filter` 接收一个“返回 true/false 的函数”，返回一个新数组，**原数组不变**。

## 3. map：每个元素换个样子

```js
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);          // [2, 4, 6]

const players = ["Alex", "Steve"];
const upper = players.map(p => p.toUpperCase()); // ["ALEX", "STEVE"]
```

长度不变，一个换一个。

## 4. reduce：压成一个值

```js
const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc, n) => acc + n, 0);   // 10
```

`acc` 是“到目前为止累积的值”，`0` 是初始值。第一次调用时 `acc = 0, n = 1`。

## 5. 链式调用与 sort

```js
const servers = [
  { host: "mc.hypixel.net", online: 24000 },
  { host: "play.cubecraft.net", online: 525 },
  { host: "offline.example", online: 0 },
];

const alive = servers
  .filter(s => s.online > 0)          // 留下在线的
  .map(s => `${s.host}（${s.online} 人）`);  // 换成文字

console.log(alive.join("\n"));
```

排序：

```js
servers.sort((a, b) => a.online - b.online);   // 人数从少到多
```

**`sort` 必须传比较函数**：不传会按字符串排，`[10, 9, 100]` 会变成 `[10, 100, 9]`。比较函数返回负数表示 `a` 排前面。

## 6. 容易踩的两个坑

- `filter`/`map` 都返回**新数组**，忘记接住就等于白算：`nums.map(n => n * 2);` 单独一行没有任何效果。
- 箭头函数如果写成 `n => { n * 2 }`，大括号会被当成函数体，返回 `undefined`；要么不加大括号，要么写 `return`。

## 动手题（必须自己写）

1. 给 `servers` 用 `filter` 找出在线人数大于 100 的，再用 `map` 打印 `host: online` 的字符串。
2. 用 `map` 把 `["Alex", "Steve", "Notch"]` 变成 `["ALEX", "STEVE", "NOTCH"]`。
3. 用 `reduce` 求 `[12, 5, 8, 130, 44]` 的总和与最大值（两题，各写一个 reduce）。
4. 用 `sort` 按名字长度给 `["aaaa", "b", "cc"]` 排序，打印结果。
5. 把 1–4 题的代码合成一个 `report.js`，每段之间 `console.log("---")` 分隔，跑一次看全部输出。

## 下一课
4：对象与 JSON——第一遍当见识看，不要求全懂。
