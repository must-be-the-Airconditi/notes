# Kotlin 第 3 课：类、接口与继承

## class：最简形式

```kotlin
class Player(val name: String, var score: Int = 0)

val p = Player("Alex")
p.score += 10
println(p.name)
```

主构造函数写在类名后面，`val/var` 直接声明属性——不用像 Java 那样写字段 + 构造函数 + getter。

需要额外逻辑时用 `init` 块：

```kotlin
class Player(val name: String) {
    init { require(name.isNotBlank()) { "名字不能为空" } }
}
```

## 属性可以有自定义 getter

```kotlin
class Player(val name: String, var score: Int = 0) {
    val level: Int
        get() = score / 100 + 1
}
```

`level` 没有存储，每次访问现算——这就是 Kotlin 的"属性可以带逻辑"。

## interface 与实现

```kotlin
interface Describable {
    fun describe(): String
    fun short() = describe().take(10)   // 可以有默认实现
}

class Server(val host: String) : Describable {
    override fun describe() = "Server($host)"
}
```

`:` 表示"实现/继承"，`override` 必须写。

## 继承：open 才能被继承

```kotlin
open class Animal(val name: String) {
    open fun speak() = "..."
}

class Dog(name: String) : Animal(name) {
    override fun speak() = "汪"
}
```

Kotlin 的类默认 `final`，要继承必须 `open`。**为什么默认禁止**：继承是强耦合，设计时明确允许才开放，避免随手继承导致难改。

## object：单例与伴生对象

```kotlin
object Config { var debug = false }          // 全局唯一实例
Config.debug = true

class Server {
    companion object {                        // 类似 Java 的 static
        const val DEFAULT_PORT = 25565
    }
}
println(Server.DEFAULT_PORT)
```

## sealed：限定"只能是这几种"

```kotlin
sealed interface Result {
    data class Ok(val value: String) : Result
    data class Err(val message: String) : Result
}

fun handle(r: Result) = when (r) {
    is Result.Ok -> println(r.value)
    is Result.Err -> println("错误：${r.message}")
}
```

`when` 对 `sealed` 要求覆盖所有分支，漏一个编译就报——比"忘了处理某种情况"运行时才炸好得多。

## 先猜再跑

1. 写 `data class Book(title, author, year)`，列表按年份排序。
2. 定义 `interface Shape { fun area(): Double }`，实现 `Circle` 与 `Rect`。
3. 用 `sealed interface` 表示"加载中/成功/失败"三种状态，写函数打印。
4. 用 `object` 做一个计数器，验证多次访问是同一个实例。

## 下一课
空安全与错误处理：`?.`、`?:`、`runCatching`，以及为什么少抛异常。
