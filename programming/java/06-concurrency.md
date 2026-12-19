# Java 第 6 课：并发

## 为什么需要多线程

网络请求、磁盘读写都要等。单线程时代码会卡在那里，界面冻住。多线程让"等待"和"干活"同时进行。

```java
Thread t = new Thread(() -> System.out.println("后台跑"));
t.start();
t.join();   // 等它结束
```

## ExecutorService：别手动 new Thread

```java
import java.util.concurrent.*;

ExecutorService pool = Executors.newFixedThreadPool(4);

Future<String> f = pool.submit(() -> {
    Thread.sleep(300);
    return "结果";
});

System.out.println(f.get());   // 阻塞直到有结果
pool.shutdown();
```

线程池复用线程，避免频繁创建销毁。`submit` 返回 `Future`，`get()` 会阻塞——所以 GUI 里不能在主线程 `get()`。

## CompletableFuture：组合异步

```java
CompletableFuture
    .supplyAsync(() -> fetch("a"))
    .thenApply(s -> s.toUpperCase())
    .thenAccept(System.out::println)
    .exceptionally(err -> { System.out.println("失败：" + err); return null; });
```

`supplyAsync` 在默认线程池跑；`thenApply` 转换；`thenAccept` 消费；`exceptionally` 兜底。链式写法把"先做这个、再做那个"表达清楚。

## 共享数据要加锁

```java
class Counter {
    private int value;
    synchronized void inc() { value++; }
    synchronized int get() { return value; }
}
```

`synchronized` 保证同一时刻只有一个线程进方法。不加锁时 `value++` 可能丢更新（读-改-写三步被打断）。

`AtomicInteger` 是更轻量的选择：

```java
AtomicInteger n = new AtomicInteger();
n.incrementAndGet();
```

## 可见性：volatile 与 happens-before

```java
volatile boolean running = true;
```

一个线程改、另一个线程读，不加 `volatile` 时读线程可能永远看到旧值（CPU 缓存）。`volatile` 保证可见性，但不保证原子性——`count++` 仍需锁。

## GUI 与并发的铁律

界面只能在 UI 线程更新。后台算完要切回来：

```java
CompletableFuture.supplyAsync(() -> ping(host))
    .thenAccept(result -> Platform.runLater(() -> label.setText(result)));
```

**为什么**：JavaFX/Swing 的控件不是线程安全的，跨线程改会随机崩或画面错乱。

## 先猜再跑

1. 用线程池并发请求三个地址，打印总耗时（对比串行）。
2. 用 `CompletableFuture` 链式处理"请求 → 转大写 → 打印"。
3. 两个线程各加 10000 次不加锁的计数器，看结果是否小于 20000。
4. 给计数器加 `synchronized` 或换 `AtomicInteger`，再跑一次。

## 学完之后
看 mc-motd 的 `gui/src/mcmotd/App.java`：`ping()` 在后台线程跑，结果用 `Platform.runLater` 回 UI 线程。
