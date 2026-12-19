# Kotlin 第 1 课：语法速览

Android 官方语言是 Kotlin，跑在 JVM 上，能和 Java 互相调用。它比 Java 少很多样板代码，还把空值当回事。运行：

```bash
kotlinc hello.kt -include-runtime -d hello.jar && java -jar hello.jar
```

## val / var 与字符串模板

```kotlin
val name = "小明"   // 只读，推荐
var age = 14        // 可改
println("$name 今年 $age 岁")
```

和 JS 的 `const`/`let` 一个道理：默认 `val`，需要改才用 `var`。`$名字` 插值，表达式用 `${age + 1}`。

## 空安全：Kotlin 最大的卖点

Java 最常见的崩溃是 `NullPointerException`——用了 null 还当它有值。Kotlin 在类型层面区分：

```kotlin
var b: String? = null      // 带 ? 表示可能为 null
println(b?.length)         // null 时得到 null，不崩
println(b ?: "空")          // null 时用右边
// println(b.length)       // 编译就报错：先处理可能为 null
```

编译器逼你在用之前处理，而不是等线上崩。`b!!.length` 是"我确定不是 null"，崩了算你的，尽量别用。

## when：比一长串 if/else 清楚

```kotlin
val score = 87
val grade = when {
    score >= 90 -> "A"
    score >= 80 -> "B"
    score >= 60 -> "C"
    else -> "D"
}
```

`when` 是表达式，能直接赋值；从上到下命中即停，读起来像一张表。

## 循环与函数

```kotlin
for (i in 1..5) println(i)          // 1 2 3 4 5
for (i in 1 until 5) println(i)     // 1 2 3 4
for (i in 5 downTo 1 step 2) println(i) // 5 3 1

fun add(a: Int, b: Int): Int = a + b
fun greet(name: String = "玩家") = "你好，$name"
```

参数类型必须写（`a: Int`），返回类型可省略让编译器推断。

## 集合：和 JS 的 map/filter 一样

```kotlin
val nums = listOf(1, 2, 3, 4)
nums.map { it * 2 }          // [2, 4, 6, 8]
nums.filter { it % 2 == 0 }  // [2, 4]
nums.joinToString("-")       // 1-2-3-4
```

`it` 是 lambda 里元素的默认名。

## data class：自动生成 toString/equals/copy

```kotlin
data class Server(val host: String, val port: Int = 25565)
val s = Server("play.cubecraft.net")
println(s)                     // Server(host=play.cubecraft.net, port=25565)
println(s.copy(port = 19132))  // 复制并改一个字段
```

Android 里接口返回的数据、页面状态，本质都是这种"一组不可变字段"，所以 `data class` 到处都是。

## 先猜再跑

1. 写 `max3(a, b, c)` 返回最大值。
2. 用 `when` 把 1–7 映射成星期几。
3. 名字列表全部转大写（`map { it.uppercase() }`）。
4. 定义 `data class Player(name, ping)`，列表按 ping 排序打印。
5. 用 `b.length` 访问可空变量，看编译器报错原文。

## 下一课
Android 项目结构：`AndroidManifest.xml`、`MainActivity`、资源文件在 `android/` 里怎么对应。
