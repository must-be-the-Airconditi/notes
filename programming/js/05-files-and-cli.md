# 第 5 课：文件与命令行参数

## 命令行参数：程序写一次，输入千变万化

写死在代码里的服务器地址，想换就得改代码重跑。参数让同一份程序处理不同输入：

```js
// node ping.js play.cubecraft.net 25565
const [host, portText = "25565"] = process.argv.slice(2);
```

`process.argv` 是启动时后面跟的所有词组成的数组，前两个固定是 node 路径和脚本路径，`slice(2)` 去掉它们。参数永远是字符串，要算数得自己 `Number(portText)`。

## 读写文件

```js
const fs = require("node:fs");
fs.writeFileSync("note.txt", "第一行\n");    // 覆盖
fs.appendFileSync("note.txt", "第二行\n");   // 追加
const text = fs.readFileSync("note.txt", "utf8");
```

不传 `"utf8"` 时读到的是原始字节（`Buffer`），当字符串用会得到乱码或一堆数字——这是新手最常见的坑。

## try/catch：世界出问题时别让程序直接崩

文件不存在、JSON 被截断、网络断开，这些不是"代码写错"，而是"环境出问题"。不处理就整个程序退出，用户只看到一屏栈。

```js
try {
  const list = JSON.parse(fs.readFileSync("servers.json", "utf8"));
  console.log(`读到 ${list.length} 个服务器`);
} catch (err) {
  console.error(`读取失败：${err.message}`);
  process.exitCode = 1;
}
```

`err.message` 就是终端里那行错误文字。设 `exitCode` 是给调用方看：0 成功、非 0 失败，脚本被别的脚本调用时靠这个判断。

## 网络代码：先注册回调，再等结果

```js
const net = require("node:net");
const socket = net.connect({ host, port: 25565 });
socket.on("connect", () => console.log("连上了"));
socket.on("error", (err) => console.error("失败：", err.message));
```

连接不是瞬间完成的：你只是下了单，`connect`/`error` 是结果送达时的通知。所以顺序是"注册回调 → 等事件"，而不是写完继续往下算。这就是异步——等待期间程序还能做别的事。

## 拼起来：一个能用的工具

```js
// node servers.js servers.json
const fs = require("node:fs");
const path = process.argv[2] ?? "servers.json";

try {
  const servers = JSON.parse(fs.readFileSync(path, "utf8"));
  for (const s of servers) console.log(`- ${s.host}:${s.port ?? 25565}`);
} catch (err) {
  console.error(`读不到 ${path}：${err.message}`);
  process.exit(1);
}
```

十几行，三要素齐全：参数 → 读数据 → 输出与错误处理。`motd` 这类工具的主体结构就是这样。

## 先猜再跑

1. 写 `sum.js` 接收若干数字，打印总和（`process.argv.slice(2).map(Number)`）。
2. 删掉 `servers.json` 再跑，确认提示友好、`echo $?` 是 1。
3. 给 `ping.js` 加超时，打印"超时"而不是卡住。
4. 把结果 `JSON.stringify(list, null, 2)` 写进 `result.json`。

## 学完之后
打开 `~/mc-motd/src/slp.js`：同一套东西的"协议版"——二进制解析、异步、错误处理都在里面。
