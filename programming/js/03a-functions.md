# 第 3A 课：普通函数

> **本课学完，你能看懂 mc-motd 里 `src/motd.js` 的 `buildResult()` 这类函数**：它接收一个服务器返回的对象，返回拼好的结果——就是这里讲的“参数进、返回值出”。

## 1. 为什么要函数

同样的三行代码写两遍还能忍，写五遍就一定会改漏一处。函数把一段逻辑装起来、起个名字，用的时候只写名字。

```js
function greet(name) {
  return "你好，" + name;
}

console.log(greet("小明"));   // 你好，小明
console.log(greet("小红"));   // 你好，小红
```

三段结构：
- `function greet` —— 定义，名字自己起；
- `(name)` —— 参数，调用时传进来的值；
- `return ...` —— 返回值，调用方能拿到的东西。

## 2. 不写 return 会得到 undefined

```js
function add(a, b) {
  const sum = a + b;   // 算完就扔了
}

console.log(add(2, 3));   // undefined
```

`return` 有两个作用：把值交出去，并且**立刻结束函数**。

```js
function check(age) {
  if (age < 0) return "年龄不能是负数";
  if (age < 12) return "小朋友";
  return "大孩子";
}
```

## 3. 参数：顺序要对，少了是 undefined

```js
function sub(a, b) {
  return a - b;
}

sub(10, 3);   // 7
sub(3, 10);   // -7  ← 顺序反了，不报错，结果错
sub(10);      // NaN  ← b 是 undefined
```

默认参数：

```js
function greet(name = "玩家") {
  return "你好，" + name;
}

greet();        // 你好，玩家
greet("小明");   // 你好，小明
```

## 4. 变量有作用域

```js
function f() {
  const inner = 1;
  console.log(inner);   // 可以
}

f();
console.log(inner);     // ReferenceError: inner is not defined
```

函数里声明的变量外面看不见；外面声明的变量函数里能用（但不建议乱改）。

## 5. 函数调用函数

```js
function double(n) {
  return n * 2;
}

function doubleAll(a, b, c) {
  return [double(a), double(b), double(c)];
}

console.log(doubleAll(1, 3, 5));   // [2, 6, 10]
```

这就是“拆小函数”的开始：`double` 只做一件事，`doubleAll` 负责组合。

## 动手题（必须自己写）

1. 写 `max3(a, b, c)`，返回三个数里最大的。用 `max3(3, 9, 5)`、`max3(9, 3, 5)`、`max3(3, 5, 9)` 各测一次，确认三个位置都对。
2. 写 `repeat(text, n)`，返回把 `text` 重复 `n` 遍的字符串（`repeat("ab", 3)` → `"ababab"`）。不允许用 `String.prototype.repeat`，自己写循环。
3. 写 `isAdult(age)`，返回 `true`/`false`；再写 `canVote(age, hasCard)`，调用 `isAdult` 组合出结果。
4. 写 `celsiusToFahrenheit(c)`，`c * 1.8 + 32`，打印 0℃、100℃ 的结果并各带一句解释。

## 下一课
3B：箭头函数与数组三件套——把函数当参数传进去。
