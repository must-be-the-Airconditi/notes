# Kotlin 第 6 课：协程

## 为什么主线程不能做网络请求

Android 主线程负责把画面画出来。一次 TCP 连接几百毫秒到几秒，如果卡在主线程上，界面就冻住，超过 5 秒直接 ANR 崩掉。

所以网络、文件、数据库都要放到别的线程，做完再回主线程更新界面。协程就是把这套"切来切去"写得更像同步代码。

## suspend：一个"会等"的函数

```kotlin
suspend fun fetchStatus(host: String): String {
    delay(200)              // 模拟网络耗时
    return "ok:$host"
}
```

`suspend` 意思是"这个函数可能在等待，调用它的地方也要在协程里"。它不会阻塞线程——等待期间线程去做别的事。

## 启动协程

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        val r = fetchStatus("example.com")
        println(r)
    }
    println("先打印这句")
    job.join()          // 等它结束
}
```

- `runBlocking`：把整个 main 包成协程（学习/脚本用）；
- `launch`：启动一个不返回值的协程；
- `async`：启动一个返回值的协程，用 `await()` 取结果；
- `join()`：等它结束。

`launch` 里抛异常会传给父协程；`async` 的异常在 `await()` 时抛出。

## Android 里的标准写法

```kotlin
lifecycleScope.launch {
    val status = withContext(Dispatchers.IO) { fetchStatus(host) }
    textView.text = status          // 回到主线程再更新 UI
}
```

`Dispatchers.IO` 是"适合 IO 的线程池"，`Main` 是主线程。`lifecycleScope` 会在页面销毁时自动取消协程，避免回调打到已销毁的 View。

## 取消与超时

```kotlin
val job = launch { while (true) { delay(1000); println("tick") } }
delay(3000)
job.cancel()                 // 取消；delay 等挂起点会抛 CancellationException

val r = withTimeoutOrNull(1000) { fetchStatus("slow.example") }
println(r ?: "超时了")
```

**为什么取消能生效**：`suspend` 函数在挂起点检查取消状态，所以别在协程里写死循环 + 不调挂起函数。

## 常见坑

- 在 `GlobalScope` 里启动：页面销毁后还在跑，泄漏。用 `lifecycleScope` / `viewModelScope`。
- 在协程里用阻塞 API（`Thread.sleep`、同步文件 IO）却不切 `Dispatchers.IO`：照样卡线程。
- `async` 忘了 `await`：异常被吞，程序看起来"没反应"。

## 先猜再跑

1. 用 `runBlocking` + `launch` 打印三行，观察"先打印这句"出现在哪。
2. 用 `async` 同时发起两个 `fetchStatus`，比较串行与并行的耗时。
3. 用 `withTimeoutOrNull(500)` 包一个 `delay(1000)`，打印结果。
4. 把 `launch` 换成 `GlobalScope.launch`，思考页面销毁后会发生什么。

## 学完之后
看 mc-motd 的 `android/.../Slp.kt`：网络请求在 `withContext(Dispatchers.IO)` 里，回来后更新 UI。
