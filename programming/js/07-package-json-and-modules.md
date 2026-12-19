# 第 7 课：package.json 与 CommonJS / ESM

> **本课学完，你能打开任何一个 Node 项目，30 秒内判断它用哪套模块系统、入口在哪、怎么跑起来。**

## 1. package.json 是什么

它是 Node 项目的“身份证 + 说明书”。用 mc-motd 的真实内容举例（字段有删减）：

```json
{
  "name": "mc-motd",
  "version": "1.6.0",
  "bin": { "motd": "motd.js" },
  "main": "src/slp.js",
  "scripts": {
    "start": "node motd.js --web",
    "mock": "node tools/mock-server.js",
    "test": "node --test"
  },
  "dependencies": {},
  "engines": { "node": ">=18.17" }
}
```

| 字段 | 意思 |
|---|---|
| `name` / `version` | 包名与版本，发布到 npm 时用 |
| `bin` | 命令名 → 文件。`"motd": "motd.js"` 表示装完后终端里可以敲 `motd` |
| `main` | **入口文件**，别人 `require("mc-motd")` 时加载的那个文件 |
| `scripts` | 快捷命令。`npm run mock` 实际执行 `node tools/mock-server.js` |
| `dependencies` | 运行时要装的第三方包；mc-motd 是 0 个（零依赖） |
| `devDependencies` | 只有开发/测试时才装的包 |
| `engines` | 要求的 Node 版本，不符时 npm 会警告 |

跑起来：

```bash
npm start        # = node motd.js --web
npm run mock     # 起一个假的 Minecraft 服务器
npm test         # 跑测试
node motd.js --help   # 不走 scripts，直接跑也行
```

## 2. `main` 不决定模块系统

这是最容易混的一点：`main` 只回答“别人 import 这个包时加载哪个文件”，**和文件里写 `require` 还是 `import` 完全无关**。

判断模块系统看三处，优先级从高到低：

1. **扩展名**：`.mjs` 一定是 ESM；`.cjs` 一定是 CommonJS；`.js` 看下一条。
2. **`package.json` 的 `"type"`**：
   - `"type": "module"` → `.js` 按 **ESM** 解析；
   - 没有 `type`，或 `"type": "commonjs"` → `.js` 按 **CommonJS** 解析。
3. **源码写法**：开头是 `import ... from` / `export` → ESM；是 `require(...)` / `module.exports` → CommonJS。

mc-motd 的实际情况：`package.json` **没有** `type` 字段，`motd.js` 和 `src/*.js` 全是 `require`，所以它是 **CommonJS**。教程里用 `require` 和项目一致，不用改。

## 3. 两套写法对照

| 要做的事 | CommonJS（mc-motd） | ESM |
|---|---|---|
| 引入内置模块 | `const fs = require("node:fs");` | `import fs from "node:fs";` |
| 引入自己的文件 | `const { ping } = require("./slp");` | `import { ping } from "./slp.js";` |
| 导出多个 | `module.exports = { ping, parseAddress };` | `export { ping, parseAddress };` |
| 导出默认 | `module.exports = ping;` | `export default ping;` |
| 当前文件目录 | `__dirname` | 没有，得用 `import.meta.dirname`（Node 20.11+） |
| 顶层 await | 不支持 | 支持 |

一个细节：ESM 里写相对路径**必须带扩展名**（`./slp.js`），CommonJS 可以省（`./slp`）。

## 4. 新版 Node 的“自动检测”

Node 从 22 起加入模块语法自动检测，**新版（本机是 v26.14）默认开启**：如果一个 `.js` 文件里出现了 `import`/`export`，即使 `package.json` 没有 `"type"`，Node 也会把它当 ESM 加载。

所以“粘一段 import 进没有 type 的项目”在**新版 Node 上不会立刻报 SyntaxError**，而是换成更隐蔽的问题：整个文件被当成 ESM，文件里原本的 `require` 全部失效。

## 5. 混用会报什么错

**情况 A：往 mc-motd（CommonJS）里粘一段 `import`**

```js
import fs from "node:fs";   // 粘进 motd.js（这个文件本来全是 require）
```

两种结果，取决于文件里还有没有 `require`：

1. **文件里还有 `require`**（mc-motd 的 `motd.js` 就是这种）→ 整文件被自动检测成 ESM，跑到 `require` 那行报：

   ```text
   ReferenceError: require is not defined in ES module scope, you can use import instead
   ```

2. **`package.json` 明确写了 `"type": "commonjs"`**（或旧版 Node）→ 直接语法错误：

   ```text
   SyntaxError: Cannot use import statement outside a module
   ```

改法（推荐第 ①）：

```js
const fs = require("node:fs");            // ① 改成 require，和项目其它文件一致
const fs = await import("node:fs");       // ② 动态 import，返回 Promise，要在 async 函数里
```

③ 把文件改名 `.mjs` 并全用 `import`——但这样它就没法再 `require` 项目里的 CommonJS 文件了。

**情况 B：往 ESM 项目里写 `require`**

```text
ReferenceError: require is not defined in ES module scope, you can use import instead
```

因为 ESM 里根本没有 `require`、`module.exports`、`__dirname` 这几个变量。

**情况 C：一半 import 一半 require（同一个文件）**

无论哪个方向，都是 `SyntaxError`，不会“部分生效”。

## 5. 30 秒判断清单

打开一个陌生项目，按顺序：

```bash
cat package.json | grep -E '"type"|"main"|"bin"'   # 有没有 type: module
head -5 some-file.js                               # import 还是 require
ls *.mjs *.cjs 2>/dev/null                         # 有没有特殊扩展名
```

三个信号一致 → 结论可靠；不一致 → 以 `type` + 扩展名为准，源码写法只是佐证。

## 动手题（必须自己写）

1. 在 mc-motd 里跑：

   ```bash
   node -e "const p=require('./package.json'); console.log('type =', p.type, '| main =', p.main)"
   ```

   把输出抄下来，并解释为什么 `main` 不影响 `type`。

2. 新建 `~/code/js/esm-test/`，先不写 `package.json`，建 `a.js`：

   ```js
   import fs from "node:fs";
   console.log(typeof fs.readFileSync);
   ```

   跑 `node a.js`（新版 Node 会自动检测成 ESM，打印 `function`）。然后加 `package.json` 内容 `{"type":"commonjs"}` 再跑，记录报错。

   再建 `b.js` 同时写 `import` 和 `require("node:fs")`，跑一次，记录报错——这就是“往 mc-motd 里粘 import”的真实后果。

3. 把下面这段 ESM 改写成 CommonJS，跑通为止：

   ```js
   import { readFileSync } from "node:fs";
   export function readJson(path) {
     return JSON.parse(readFileSync(path, "utf8"));
   }
   ```

4. 回答（写在注释里）：如果网上抄来的代码里有 `import`，你要粘进 mc-motd，第一步该做什么？

## 下一课
08：读真代码——`src/slp.js` 里的 `parseAddress`。
