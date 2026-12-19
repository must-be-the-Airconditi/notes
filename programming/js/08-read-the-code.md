# 第 8 课：读真代码——`src/slp.js` 的 `parseAddress`

> **本课学完，你能逐行读懂 `src/slp.js:259-296` 这 38 行**，并知道它为什么这么写。这是你第一次读“不是教学示例”的代码。

## 1. 它在解决什么问题

用户在命令行输入 `play.cubecraft.net`、`play.cubecraft.net:25565`、`[::1]:25565`、`minecraft://mc.hypixel.net` 都能用。`parseAddress` 把这些写法统一成 `{ host, port }`，其中 `port` 为 `null` 表示“没写，后面用默认 25565”。

## 2. 先看整体结构

```js
function parseAddress(input, lang = 'zh') {
  // ① 清洗：去空格、去掉 minecraft://、去掉结尾 /
  // ② 拆 host 和 port（三种情况：带方括号的 IPv6、普通 host:port、裸 IPv6）
  // ③ 校验：host 不能空/太长/含非法字符，port 必须在 1-65535
  // ④ 返回 { host: 小写, port }
}
```

读陌生函数先画这四步，不要一行一行往下啃。

## 3. 逐段读

**① 清洗**

```js
let raw = String(input || '').trim();
if (!raw) throw new Error(t(lang, 'addr.empty'));
raw = raw.replace(/^minecraft:\/\//i, '');
while (raw.endsWith('/')) raw = raw.slice(0, -1);
```

- `String(input || '')`：输入可能是 `undefined`，先兜底成空串，再转字符串。
- `throw new Error(...)`：参数不合法就立刻抛错，**让调用方去处理**（第 6 课说的“第一行报错”就来自这里）。
- `t(lang, 'addr.empty')`：国际化取值，`lang` 为 `zh` 时拿中文文案。
- `/^minecraft:\/\//i`：正则去掉开头的协议前缀，`i` 表示不区分大小写。

**② 拆 host 和 port**

```js
if (raw.startsWith('[')) {
  const end = raw.indexOf(']');
  if (end === -1) throw new Error(t(lang, 'addr.ipv6Bracket'));
  host = raw.slice(1, end);          // 去掉 [ ]
  const rest = raw.slice(end + 1);
  if (rest.startsWith(':')) port = Number(rest.slice(1));
  else if (rest) throw new Error(t(lang, 'addr.badFormat'));
} else {
  const colons = (raw.match(/:/g) || []).length;
  if (colons > 1) host = raw;        // 裸 IPv6：::1 里有多个冒号，整体当 host
  else if (colons === 1) { ... }     // 普通 host:port
  else host = raw;                   // 只有 host
}
```

关键思路：**冒号个数决定怎么拆**。

- 1 个冒号 → 一定是 `host:port`；
- 多个冒号 → 是没加方括号的 IPv6（`::1`），整个当 host，没有端口；
- 0 个 → 纯主机名。

这就是为什么 IPv6 必须加 `[]` 才能带端口：`[::1]:25565` 里 `]` 之后才是端口。

**③ 校验**

```js
host = host.trim();
if (!host) throw new Error(t(lang, 'addr.noHost'));
if (host.length > 253) throw new Error(t(lang, 'addr.hostTooLong'));
if (!isIp(host) && !/^[a-zA-Z0-9._-]+$/.test(host)) throw new Error(t(lang, 'addr.badHost'));
if (port !== null && (!Number.isInteger(port) || port < 1 || port > 65535)) throw ...
return { host: host.toLowerCase(), port };
```

- 253 是 DNS 主机名上限。
- `isIp(host)` 先判断是不是 IP（IP 里允许 `:`），否则只允许字母数字和 `._-`——挡掉带空格、带 `/`、带中文的输入。
- 端口范围 1–65535，`Number.isInteger` 挡掉 `12abc` 这种。
- 返回时 `toLowerCase()`：域名大小写不敏感，统一小写便于后面做缓存 key。

## 4. 你能看出的设计选择

| 写法 | 好处 |
|---|---|
| 不合法就 `throw` | 调用方（CLI / web）统一 `catch` 成友好提示 |
| 错误信息走 `t(lang, ...)` | 中英文共用一份逻辑 |
| `port` 用 `null` 而不是 0 | `null` 明确表示“没指定”，0 是合法端口所以不能当哨兵 |
| 返回新对象而不是改参数 | 不产生副作用，调用方拿到的就是干净数据 |

## 动手题

1. 把这段代码抄到 `~/code/js/parse.js`（连同 `isIp` 和一个假的 `t`），跑这些输入并记录结果：
   `play.cubecraft.net`、`play.cubecraft.net:25565`、`minecraft://mc.hypixel.net`、`[::1]:25565`、`[::1`、`host:70000`、`bad host`、`""`。
2. 给 `parseAddress` 加一条规则：端口为 `0` 时报错，并写清报错文案。
3. 找出这段代码里“如果不加会出 bug”的三处校验，各写一句“去掉它会怎样”。
4. 用第 6 课的调试法：故意把 `colons > 1` 改成 `colons > 2`，跑 `[::1]:25565` 和 `::1`，看结果哪里不对。

## 学完这课之后
按顺序回读：`src/slp.js` 的 `ping()`（异步、Promise）、`src/motd.js` 的 `buildResult()`（对象与数组方法）、`src/web.js`（路由与 `process.argv`）。这时候 04、05 课会突然变得能看懂了。

## 下一站（可选）
Kotlin 01 → 02 → 03，然后打开 `android/app/src/main/java/dev/mcmotd/app/MainActivity.kt`；或者 Java 02 → 03 → 05，打开 `gui/src/mcmotd/App.java`。
