# 第 4 课：对象与 JSON

> **本课学完，你能看懂 mc-motd 里 `status.version.name` 这种层层取值**，以及服务器返回的 JSON 怎么变成代码里的对象。

> **第一遍当见识看，不要求全懂。** 你现在只需要知道“有这个东西、长什么样”。等第 08 课真的去读 `src/slp.js`、`src/web.js` 时，再回来精读这一课。


## 对象：把相关的数据捆在一起

```js
const server = { host: "A", port: 25565, players: { online: 100, max: 5000 } };
```

平行的 `host1`/`port1`/`online1` 也能用，但它们之间没有绑定：谁把 `online1` 写成 `online2`，程序照跑，只是结果错。对象让"属于同一件事的值"共用一个名字，配错时更容易被发现。

取值两种写法：`server.host`、`server["host"]`（后者 key 可以是变量）。

读不存在的字段不报错，得到 `undefined`；但在 `undefined` 上继续取就炸：

```js
server.version;         // undefined
server.version.name;    // TypeError: Cannot read properties of undefined
server.version?.name;   // undefined，不炸
server.version?.name ?? "未知";  // 未知
```

`?.` 是"左边为空就停下"，`??` 是"为空时用右边"。`??` 只认 `null`/`undefined`，`0` 和 `""` 不会被替换——这点比 `||` 安全。

## 解构：从一大坨里挑字段

```js
const { host, players: { online } } = server;
const [first, second = "默认"] = ["A"];
```

等价于一行行 `const host = server.host; ...`，好处是"我用哪几个"写在一行里。

## JSON：对象变成文本才能传出去

对象只活在内存里。要存文件、发网络请求，得先变成文本：

```js
const text = JSON.stringify(server, null, 2); // 2 = 缩进
const back = JSON.parse(text);
```

和 JS 对象的差别：JSON 的 key 必须双引号、不能有函数和 `undefined`、不能有注释。`JSON.parse` 碰到坏文本会直接抛异常，所以通常包一层：

```js
try {
  const data = JSON.parse(text);
} catch (err) {
  console.error("JSON 坏了：", err.message);
}
```

## 真实数据的形状

Minecraft 状态包简化后大概这样：

```js
{
  version: { name: "1.21.4", protocol: 769 },
  players: { online: 525, max: 5000, sample: [{ name: "Alex" }] },
  description: { text: "CubeCraft" }
}
```

取版本名是 `status.version.name`，取第一个玩家名是 `status.players.sample[0]?.name`——数组可能为空，所以还要 `?.`。真实项目里一半的代码都在处理这种"可能缺一层"的情况。

## 先猜再跑

1. 建 `me = { name, age, langs }`，用解构一次取三个字段。
2. 访问 `me.address.city` 看报错，改成 `me.address?.city` 再跑。
3. 把 `me` 存成缩进 2 的 JSON 字符串，再 parse 回来。
4. 造一个没有 `version` 的状态对象，用 `?.` 和 `??` 安全打印版本名。

## 下一课
文件与命令行参数：让数据从外面传进来。
