# 从零开始学编程

三套课，按需要的顺序看。每课都配一个可以立刻跑的小程序，不要求先看完再动手。

| 语言 | 适合拿来做什么 | 课程 |
| --- | --- | --- |
| JavaScript | 网页、脚本、命令行小工具（mc-motd 的 CLI 和网页就是它） | `js/` |
| Kotlin | Android 应用（mc-motd 的安卓版就是它） | `kotlin/` |
| Java | 桌面应用（mc-motd 的 JavaFX 版就是它）、后端 | `java/` |

## JS（建议先学）
1. `js/01-first-program.md` 先跑起来、变量、类型（含「附录 A：报错第一眼看什么」）
2. `js/02-conditions-loops.md` 条件与循环
3. `js/03a-functions.md` 普通函数：function / return / 参数
4. `js/03b-arrow-and-arrays.md` 箭头函数与 filter / map / reduce / sort
5. `js/04-objects-json.md` 对象与 JSON（第一遍当见识看）
6. `js/05-files-and-cli.md` 文件与命令行参数（第一遍当见识看）
7. `js/06-debugging.md` 调试方法论：读报错、打印中间值、二分定位
8. `js/07-package-json-and-modules.md` package.json 与 CommonJS / ESM
9. `js/08-read-the-code.md` 读真代码：`src/slp.js` 的 `parseAddress`

## 怎么学
1. 每课先把代码原样敲一遍跑通，再改一个地方看结果怎么变。
2. 卡住时先看报错最后一行，再往上找第一个出现的自己的文件名。
3. 每课末尾有练习，做完再看下一课。
