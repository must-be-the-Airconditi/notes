# 第 6 课：调试方法论

> **本课学完，你能对着任何一个报错或“结果不对”的代码，说出下一步该看哪里**——这是维护项目时用得最多的一课。

## 1. 读报错的三步

```text
TypeError: Cannot read properties of undefined (reading 'name')
    at buildResult (/home/you/mc-motd/src/motd.js:42:18)
    at ping (/home/you/mc-motd/src/slp.js:120:9)
```

1. **第一行**：`TypeError` 是类型错误，`reading 'name'` 说明你在 `undefined` 上取 `.name`。
2. **第一个出现你自己文件的 `at`**：`src/motd.js:42:18`，第 42 行第 18 列。
3. 往下是调用链：`ping` 调了 `buildResult`，所以问题也可能在 `ping` 传进来的值。

常见的“第一行 → 真正原因”对照：

| 报错第一行 | 真正原因通常在哪 |
|---|---|
| `Cannot read properties of undefined` | 上一层返回了 `undefined`，或 JSON 字段名拼错 |
| `x is not a function` | 名字拼错、把对象当函数调、`module.exports` 少了函数 |
| `SyntaxError: Unexpected token` | 少括号/引号，**或用了中文标点** |
| `Cannot find module 'xxx'` | 没装依赖、路径写错、`require` 的相对路径漏了 `./` |
| `SyntaxError: Invalid or unexpected token` 指向一个“看起来正常”的字符 | 复制来的不可见字符（零宽空格） |

## 2. 打印中间值：最有效的土办法

不要一次打印一堆，**带标签、带类型**：

```js
console.log("status =", status);
console.log("status.version =", status.version);
console.log("typeof players =", typeof players, players);
```

对象太大时用：

```js
console.log(JSON.stringify(status, null, 2));
```

打印要放在“可疑的那一步之后、出错的那一步之前”。值和你以为的不一样，就是问题所在。

## 3. 二分定位：注释掉一半

代码 200 行，不知道哪行坏的：

1. 把后半段注释掉（`/* ... */`），看还报不报错；
2. 还报 → 问题在前半段，继续对半切；
3. 不报 → 问题在后半段，恢复后半段、注释前半段。

四五次就能把范围缩到几行。

## 4. 一个练习：找出三个 bug

新建 `broken.js`，原样抄进去：

```js
const servers = [
  { host: "a.example", online: 3 },
  { host: "b.example", online: 0 },
];

function onlineCount(list) {
  const alive = list.filter(s => s.online > 0);
  // 忘了 return
}

function describe(server) {
  return `${server.host}: ${server.olne} 人`;
}

console.log("在线服务器数：", onlineCount(servers));
console.log(describe(servers[0]));
console.log("第一个服务器：", servers[0].host.toUpperCase);
```

要求：
1. 先直接跑，把报错第一行抄下来；
2. 用上面的三步法定位，每修一个就跑一次；
3. 修完把三个 bug 各写一句“为什么会这样”。

（答案：① `onlineCount` 没有 `return`，得到 `undefined`；② `server.olne` 拼错，得到 `undefined`；③ `toUpperCase` 少了 `()`，打印的是函数本身而不是结果。）

## 5. 什么时候该用 `debugger` / 断点

现在不需要。等你能稳定用 `console.log` 定位问题，再学 `node --inspect-brk` 和编辑器的断点——工具是加速器，不是替代品。

## 动手题

1. 完成上面 `broken.js` 的三处修复，并在注释里写清每个 bug 的原因。
2. 自己写一段**故意报错**的代码（比如对 `null` 取属性），把报错第一行和“你自己文件的那一行”抄进注释。
3. 把第 3B 课 `report.js` 里的某一行改成错的（比如把 `filter` 写成 `filtre`），看报错长什么样，再改回来。

## 下一课
07：`package.json`，以及 CommonJS 与 ESM 的区别——维护别人的项目最先要判断的东西。
