# JavaScript 经验笔记

## 本仓库真实案例（mc-motd）

### 1. 同步 throw 会绕过 async 的错误处理
`src/web.js` 里曾经这样写：

```js
concurrent += 1;
const task = (async () => {
  const raw = await ping(address);   // 异步：reject 会被 .finally 接住
  return buildResult(raw, lang);
})().finally(release);
```

但基岩版走的是同步函数 `pingBedrock()`，地址非法时 `parseAddress` 直接 `throw`，
`concurrent` 永远不复位，8 次之后整站 429。
修法：把同步调用也包进 async 工厂，并把释放挂在 `then` 的两个分支上：

```js
const release = () => { concurrent -= 1; inflight.delete(key); };
const task = (async () => { ... })();
task.then(release, release);
```

**教训**：`async` 只保证函数体内部的同步异常变成 reject，**调用方**在 async 之外同步抛出的异常不在其中。

### 2. `new URL().hostname` 对 IPv6 保留方括号
```js
new URL('socks5://[::1]:1080').hostname  // '[::1]'
```
直接传给 `net.connect({ host })` 会 DNS 失败。要 `.replace(/^\[(.*)\]$/, '$1')`，
反向拼 authority 时再按 `net.isIPv6(host)` 加回去。

### 3. 不写 deps 时，标准库就是 API 面
`node:net` / `node:tls` / `node:dgram` / `node:dns` 的行为差异要当契约记：
- `dgram` 没有 `socket.setTimeout` 的空闲超时语义，要自己 `setTimeout`
- `dns.resolveSrv` 的 target 可能带尾点，`.` 表示「无服务」
- `net.Socket` 的 `timeout` 是空闲超时，不是总时长

### 4. 事件循环里的「计数型」资源一定要 try/finally 或 then(ok, err)
限流、连接池、inflight map 全是同一类 bug。

### 5. 零依赖项目的测试策略
`node:test` + 一个 `tools/mock-server.js` 足够覆盖协议层；
需要「真实客户端」时用 `-e` 起子进程，而不是引测试框架。

## 练习
1. 写 VarInt 编解码，覆盖 0、127、128、2^31-1，以及非法截断输入
2. 复刻 web.js 的并发闸门，用 20 个并发请求验证计数永不泄漏（含同步 throw）
3. 写一个 SRV 记录排序：priority 升序、weight 降序、过滤 `.`
