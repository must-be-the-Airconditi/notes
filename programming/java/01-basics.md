# Java 第 1 课：语法速览

2026 年还在用 Java 的原因很实际：Minecraft 服务端插件（Bukkit/Paper）几乎都是 Java，大量企业后端也是，mc-motd 的 JavaFX 桌面版同样是。运行：

```bash
javac Hello.java && java Hello
```

## 类与 main

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("你好，Java");
    }
}
```

文件名必须和 `public class` 同名；`main` 是入口，那一长串签名照抄即可。Java 要求"东西放在哪个类里"，编译器才能检查，所以比 JS 啰嗦。

## 静态类型：写的时候就定死

```java
int age = 14;
double price = 19.9;
String name = "小明";
boolean ok = true;
final int MAX = 5000;   // 常量
```

`int` 不能装文字，类型错了编译就报，不会等到运行。代价是转换要显式：

```java
int n = Integer.parseInt("42");   // 明确"当数字用"
```

## 条件与循环

```java
int score = 87;
String grade;
if (score >= 90) grade = "A";
else if (score >= 80) grade = "B";
else grade = "C";

for (int i = 1; i <= 5; i++) System.out.println(i);

String[] players = {"Alex", "Steve"};
for (String p : players) System.out.println(p);   // 相当于 JS 的 for...of
```

## 方法为什么要 static

```java
static int add(int a, int b) { return a + b; }
```

`static` = 属于类本身，不用先 `new` 对象。`main` 也是 static，所以能直接调 `add`。

## 数组与 List

```java
int[] arr = {1, 2, 3};
System.out.println(arr.length);   // 3，没括号

List<String> list = new ArrayList<>();
list.add("Alex");
System.out.println(list.size());  // size() 带括号
```

数组长度固定、快；`List` 能增删、更常用。`length` 和 `size()` 的区别坑过不少人。

## 异常：try/catch 不可避免

```java
try {
    int n = Integer.parseInt("abc");
} catch (NumberFormatException e) {
    System.out.println("不是数字：" + e.getMessage());
}
```

Java 把失败分两类：受检异常（编译器强制 catch，比如读文件）和运行时异常（可以不 catch，但一跑就崩）。`parseInt` 是后者。catch 住才能打印"你传的不是数字"，而不是甩一屏栈给用户。

## class 与封装

```java
public class Server {
    private final String host;
    private final int port;

    public Server(String host, int port) {
        this.host = host;
        this.port = port;
    }
    public String describe() { return host + ":" + port; }
}
```

`private` 让外面不能直接改字段，`final` 让构造完不能再改。别人无法把 `port` 改成 `-1`，对象始终有效——这就是封装的意义。

## 先猜再跑

1. 打印 1–100 里能被 7 整除的数。
2. 写 `static int max(int[] arr)`。
3. 定义 `Server` 加 `players`，写 `isFull()`。
4. try/catch 处理 `Integer.parseInt("12x")`。
5. 把第 1 题的数组换成 `List<Integer>`，体会 `length` 与 `size()`。

## 下一课
Maven/Gradle 项目结构与 JavaFX：`build.gradle.kts`、`Application` 子类、CSS 主题。
