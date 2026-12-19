# Java 第 4 课：异常与文件 IO

## 受检异常 vs 运行时异常

```java
try {
    Files.readString(Path.of("a.txt"));   // 受检：编译就要求处理
} catch (IOException e) {
    System.out.println("读文件失败：" + e.getMessage());
}
```

- **受检异常**（`IOException`、`SQLException`）：编译器强制你 `try/catch` 或往 `throws` 上传；
- **运行时异常**（`NullPointerException`、`IllegalArgumentException`）：可以不处理，但没处理就崩。

`parseInt` 抛的 `NumberFormatException` 属于后者——所以你的程序可能"编译通过、一跑就崩"。

## throws：把责任往上交

```java
static String read(String path) throws IOException {
    return Files.readString(Path.of(path));
}
```

调用这个方法的人必须处理，或者继续 `throws`。**为什么这样设计**：让"可能失败"写在签名里，调用方无法假装看不见。

## try-with-resources：别忘记关

```java
try (var reader = Files.newBufferedReader(Path.of("a.txt"))) {
    String line = reader.readLine();
}
```

文件句柄不关会泄漏。try 括号里声明的资源会在结束时自动 `close()`，比手写 `finally` 安全。

## 读写文件

```java
import java.nio.file.*;
import java.util.List;

Path p = Path.of("note.txt");
Files.writeString(p, "第一行\n");
Files.writeString(p, "第二行\n", StandardOpenOption.APPEND);

String text = Files.readString(p);
List<String> lines = Files.readAllLines(p);
```

`Files.readString` 默认 UTF-8；读不存在的文件会抛 `NoSuchFileException`。

## 自定义异常

```java
public class PingException extends RuntimeException {
    public PingException(String msg) { super(msg); }
}

throw new PingException("host 不能为空");
```

继承 `RuntimeException` 不强制 catch，适合"调用方确实没法处理"的情况；继承 `Exception` 则强制处理。

## 别吞异常

```java
try {
    doSomething();
} catch (Exception e) {
    // 什么都不做 ← 最糟的写法
}
```

至少 `e.printStackTrace()` 或记日志。吞掉异常后，出问题时你连线索都没有。

## 先猜再跑

1. 读一个不存在的文件，catch 住并打印 `getMessage()`。
2. 用 try-with-resources 写文件再读回来。
3. 写 `readInt(String s)`，非法输入抛自定义异常。
4. 对比 `catch (Exception e) {}` 与打印栈，故意制造 NPE 看差别。

## 下一课
Gradle 项目与 JavaFX：`build.gradle.kts`、`Application` 生命周期、CSS 主题。
