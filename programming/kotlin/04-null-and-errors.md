# Kotlin 第 4 课：空安全与错误处理

## 可空类型是类型系统的一部分

```kotlin
fun lengthOf(s: String?): Int = s?.length ?: 0
```

`String?` 和 `String` 是两个类型：前者可能为 null。编译器不允许你在 `String?` 上直接调方法，必须先处理。

三种处理方式：

```kotlin
val a: String? = null
println(a?.length)          // 安全调用：null 时整体为 null
println(a ?: "空")           // Elvis：null 时给默认值
if (a != null) println(a.length)   // 智能转换：判空后编译器知道不是 null
```

最后一条很重要：`if (a != null)` 之后，同一个作用域里 `a` 会被当成非空类型，不用再 `?.`。

`a!!` 是"强制非空"，null 时抛 `NullPointerException`。它存在的意义是"我确定这里不会为空"，但线上崩了只能算自己——代码里出现 `!!` 就值得停下来想想。

## 早返回，比层层 if 清楚

```kotlin
fun greet(name: String?): String {
    if (name.isNullOrBlank()) return "你好，陌生人"
    return "你好，$name"
}
```

`isNullOrBlank()`、`orEmpty()`、`takeIf { ... }` 都是为这种"先处理异常情况"的场景准备的。

## 异常：用 try / catch，但别滥用

```kotlin
try {
    val n = "12x".toInt()
} catch (e: NumberFormatException) {
    println("不是数字：${e.message}")
}
```

Kotlin 没有受检异常（不像 Java 强制 catch），所以是否处理由你决定。

`runCatching` 把"可能失败"包成结果值，避免到处 try/catch：

```kotlin
val result = runCatching { "12x".toInt() }
result.onSuccess { println(it) }
result.onFailure { println("失败：${it.message}") }
println(result.getOrNull())   // 失败时为 null
```

**为什么偏好返回值而不是异常**：调用方一眼看得出"这里可能失败"，编译器也不会漏。

## 自定义异常

```kotlin
class PingException(message: String) : Exception(message)

fun ping(host: String) {
    if (host.isBlank()) throw PingException("host 不能为空")
}
```

## 用 require / check 做前置条件

```kotlin
fun divide(a: Int, b: Int): Int {
    require(b != 0) { "除数不能为 0" }   // 参数不合法
    return a / b
}
```

`require` 抛 `IllegalArgumentException`，`check` 抛 `IllegalStateException`，两者都带自定义消息——比手写 `throw` 省事。

## 先猜再跑

1. 写 `fun firstChar(s: String?): Char?`，空串或 null 时返回 null。
2. 用 `runCatching` 包住 `"abc".toInt()`，分别处理成功与失败。
3. 用 `require` 给上一课的 `divide` 加参数校验。
4. 写一个 `sealed` 的 `Result`，把 `runCatching` 的结果转成它。

## 下一课
Android 项目结构：`AndroidManifest.xml`、`MainActivity`、资源与 Gradle 配置。
