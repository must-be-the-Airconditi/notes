# Kotlin 经验笔记（Android 客户端 mc-motd）

## 踩坑
### 1. 作用域遮蔽
`MainActivity` 里 `setTextColor(text)` —— `text` 是 TextView 的属性，
把颜色参数命名成 `text` 会静默取到控件文本。参数名要有语义：`ink` / `body`。
`Slp.kt` 里 `parse(jsonText, input, …)` 的 `input` 被局部
`val input = DataInputStream(...)` 遮蔽，同样编译期才暴露。

### 2. 纯代码 UI 的可读性
没有 XML 时，用 `apply {}` 分段配置控件，每个控件一个私有函数，
避免 800 行的 `onCreate`。

### 3. Material3 / AppCompat 的 API 细节
- `setBoxCornerRadii(l,t,r,b)` 才有四角重载
- `singleSelection` 是私有属性，要用 `setSingleSelection(true)`
- 主题切换 `recreate()` + `SharedPreferences`，语言用 `AppCompatDelegate.setApplicationLocales`

### 4. 依赖体积
appcompat + material 让 APK 从 624K 涨到 4.4MB；能不用 AndroidX 就别用。

## 练习
1. 把 `Motd.spannable()` 改成 sealed class 的 when 分支，消除字符串魔法键
2. 写一个 `PingResult` 的 `Result<T>` 包装，把 IOException 变成 UI 状态
