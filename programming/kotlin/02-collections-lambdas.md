# Kotlin 第 2 课：集合与 lambda

## 集合分只读和可变

```kotlin
val readOnly = listOf("A", "B")        // 只读
val mutable = mutableListOf("A")       // 可增删
mutable.add("B")
```

为什么默认 `listOf`：和 `val` 一样，能不改就不给改的机会。需要改时明确用 `mutable*`。

Map 与 Set：

```kotlin
val map = mapOf("A" to 1, "B" to 2)
println(map["A"])            // 1，取不到得 null
println(map.getOrDefault("C", 0))
val set = setOf(1, 2, 2)     // 自动去重，只有 1, 2
```

## lambda：把"一段行为"当参数传

```kotlin
val add = { a: Int, b: Int -> a + b }
println(add(2, 3))
```

它和函数一样可以赋值、可以当参数。集合方法接收的就是 lambda，所以能写 `nums.map { it * 2 }`——`it` 是单参数时的默认名。

## 常用集合操作

```kotlin
val nums = listOf(3, 1, 4, 1, 5)

nums.filter { it > 2 }        // [3, 4, 5]
nums.map { it * 10 }          // [30, 10, 40, 10, 50]
nums.sorted()                 // [1, 1, 3, 4, 5]
nums.sortedDescending()
nums.distinct()               // 去重
nums.sum(); nums.average(); nums.max()
nums.any { it > 4 }           // true：有没有
nums.all { it > 0 }           // true：是不是都
nums.groupBy { it % 2 }       // {1=[3,1,1,5], 0=[4]}
nums.associateBy { it * 2 }   // 以计算结果为 key 建 Map
```

处理对象列表时这些最有用：

```kotlin
data class Server(val host: String, val players: Int)

val list = listOf(Server("A", 100), Server("B", 0))
val online = list.filter { it.players > 0 }.map { it.host }
val total = list.sumOf { it.players }
```

`sumOf` 是"按字段求和"，比 `map { it.players }.sum()` 少一次遍历。

## 解构与索引

```kotlin
val (a, b) = Pair(1, 2)
list.forEachIndexed { i, v -> println("$i: $v") }
list.forEach { println(it) }
```

`data class` 自动支持解构：`val (host, players) = list[0]`。

## 序列：数据量大时才用

```kotlin
val result = nums.asSequence().filter { it > 1 }.map { it * 2 }.toList()
```

普通集合每一步都会生成新列表；`Sequence` 把它合成一次遍历。几百个元素无所谓，几百万时才有意义。

## 先猜再跑

1. `listOf(1,2,3).map { it * it }` 结果？
2. 用 `groupBy` 把姓名列表按首字母分组。
3. 用 `sumOf` 求玩家总数，再用 `filter` 筛出人数 > 0 的主机名。
4. `nums.any { it > 100 }` 和 `nums.all { it > 0 }` 分别是什么？
5. 把 `[3,1,4,1,5]` 去重、升序、拼成 `"1,3,4,5"`。

## 下一课
类与对象：`class`、`interface`、继承，以及 `object` 单例。
