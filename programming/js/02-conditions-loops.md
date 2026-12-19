# 第 2 课：条件与循环

> **本课学完，你能看懂 mc-motd 里参数解析那一段**：`if (arg === "--json")`、`switch (arg)`、以及遍历服务器列表的 `for...of`。

## 1. if：让程序做判断

```js
const temperature = 12;

if (temperature < 10) {
  console.log("有点冷，穿外套");
} else if (temperature < 20) {
  console.log("还行，穿长袖");
} else {
  console.log("热，短袖");
}
```

从上往下判断，命中一个就不再往下看。

## 2. 比较运算符

```js
3 > 2        // true
3 >= 3       // true
3 === 3      // true —— 推荐用 ===，值和类型都比
"3" === 3    // false
"3" == 3     // true —— == 会偷偷转类型，别用
```

`=` 是赋值，`===` 才是比较，这是新手最常见的错。

## 3. 组合条件

```js
const age = 14;
const hasTicket = true;

if (age >= 12 && hasTicket) console.log("可以进场");
if (age < 6 || age > 65) console.log("免票");
if (!hasTicket) console.log("没票");
```

- `&&` 并且、`||` 或者、`!` 取反。
- 空字符串 `""`、`0`、`null`、`undefined`、`NaN` 在条件里都算“假”。

## 4. for 与 for...of

```js
for (let i = 1; i <= 5; i++) {
  console.log("第 " + i + " 次");
}

const players = ["Alex", "Steve", "Notch"];
for (const name of players) {
  console.log("玩家：" + name);
}
```

`for...of` 直接拿元素；`for (let i...)` 拿的是下标，需要用下标时才选它。

## 5. while、break、continue

```js
let hp = 20;
while (hp > 0) {
  hp -= 7;
  console.log("剩余 HP：" + hp);
}

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;  // 跳过偶数
  if (i > 7) break;           // 到 8 就停
  console.log(i);             // 1 3 5 7
}
```

`while` 先判断再执行；`do...while` 先执行一次再判断（“至少做一次”时用）。

## 动手题（必须自己写）

1. 新建 `grade.js`：`const score = 87`，用 if/else 输出 A/B/C/D（≥90 A，≥80 B，≥60 C，其余 D）。改几个分数各跑一次。
2. 新建 `fizz.js`：打印 1–30，遇到 3 的倍数打印 `Fizz`，5 的倍数打印 `Buzz`，同时是 3 和 5 的倍数打印 `FizzBuzz`。
3. 新建 `sum.js`：用 `for` 求 1 到 100 的和并打印，再用 `while` 写一遍，对比结果。
4. 新建 `servers.js`：数组 `["mc.hypixel.net", "play.cubecraft.net", "offline.example"]`，遍历它，跳过包含 `offline` 的项，打印剩下的。

## 下一课
3A：普通函数——把一段逻辑装起来，用名字反复调用。
