# Java 第 3 课：面向对象

## 类是模板，对象是实例

```java
public class Server {
    private final String host;
    private int players;

    public Server(String host, int players) {
        this.host = host;
        this.players = players;
    }

    public String getHost() { return host; }
    public int getPlayers() { return players; }
    public boolean isOnline() { return players > 0; }
}
```

`new Server("A", 100)` 创建一个对象；`private` 字段只能通过方法访问，`final` 字段构造后不能改。

## 继承：复用与扩展

```java
public class BedrockServer extends Server {
    public BedrockServer(String host, int players) {
        super(host, players);
    }

    @Override
    public String getHost() {
        return super.getHost() + ":19132";
    }
}
```

`extends` 继承，`super(...)` 调父类构造器，`@Override` 表示"我打算覆盖父类方法"——写错了编译器会提醒。

## 接口：只约定行为，不关心实现

```java
public interface Pingable {
    int ping();                       // 抽象方法
    default boolean fast() { return ping() < 100; }  // 默认实现
}

public class JavaServer extends Server implements Pingable {
    public int ping() { return 42; }
}
```

一个类只能继承一个父类，但能实现多个接口——这是 Java 里"组合能力"的主要方式。

## 多态：同一个调用，不同行为

```java
List<Pingable> all = List.of(new JavaServer("A", 10), new BedrockServer("B", 20));
for (Pingable p : all) {
    System.out.println(p.ping());   // 各调各的实现
}
```

调用方只依赖接口，具体用哪个实现由创建时决定。**这就是为什么框架到处用接口**：换实现不用改调用代码。

## abstract 与 final

```java
public abstract class BaseServer {
    public abstract int ping();
    public String describe() { return "server ping=" + ping(); }
}

public final class Const { }   // final 类不能被继承
```

`abstract` 类不能 `new`，用于"提供部分实现、留一部分给子类"；`final` 类/方法明确禁止继承或覆盖。

## equals 与 hashCode

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof Server s)) return false;
    return host.equals(s.host);
}

@Override
public int hashCode() { return host.hashCode(); }
```

对象放进 `HashSet` 或当 `HashMap` 的 key 时必须同时重写这两个，否则"看起来相等的两个对象"会被当成不同的。`record` 会自动生成。

## 先猜再跑

1. 写 `abstract class Shape { abstract double area(); }`，实现 `Circle` 和 `Rect`。
2. 定义接口 `Describable`，让 `Server` 实现它并打印。
3. 写一个 `equals`/`hashCode` 正确的 `Server`，放进 `HashSet` 验证去重。
4. 把父类方法改成 `final`，尝试在子类覆盖，看编译错误。

## 下一课
异常与文件 IO：受检异常、try-with-resources、`Path`/`Files`。
