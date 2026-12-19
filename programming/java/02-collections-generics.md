# Java 第 2 课：集合与泛型

## 为什么要有集合

数组长度固定、只能按下标取。真实场景要增删、查找、去重，所以有 `List` / `Set` / `Map` 三件套。

```java
import java.util.*;

List<String> list = new ArrayList<>();     // 有序、可重复
list.add("A"); list.add("B");
System.out.println(list.get(1));           // B

Set<String> set = new HashSet<>();         // 无序、去重
set.add("A"); set.add("A");
System.out.println(set.size());            // 1

Map<String, Integer> map = new HashMap<>(); // 键值对
map.put("A", 1);
System.out.println(map.get("A"));           // 1
System.out.println(map.getOrDefault("C", 0)); // 0
```

## 泛型：`<String>` 到底在干什么

```java
List<String> names = new ArrayList<>();
names.add("Alex");
String first = names.get(0);   // 不用强转
```

`<String>` 告诉编译器"这个列表只装 String"。没有泛型时要从 `Object` 强转，类型错了要运行时才炸；有泛型编译期就报错。

## 遍历与常用方法

```java
for (String s : list) System.out.println(s);

list.size(); list.contains("A"); list.remove("A");
list.isEmpty();
map.keySet(); map.values(); map.containsKey("A");
Collections.sort(list);              // 按自然顺序
list.sort(Comparator.comparing(String::length));  // 按长度
```

## Stream：批量处理的现代写法

```java
List<String> hosts = List.of("a", "bb", "ccc");

List<String> longOnes = hosts.stream()
    .filter(h -> h.length() > 1)
    .map(String::toUpperCase)
    .toList();

int total = hosts.stream().mapToInt(String::length).sum();
```

`filter` 筛选、`map` 转换、`collect`/`toList` 收集。对象列表常用：

```java
record Server(String host, int players) {}

List<Server> servers = List.of(new Server("A", 100), new Server("B", 0));
List<String> online = servers.stream()
    .filter(s -> s.players() > 0)
    .map(Server::host)
    .toList();
```

`record`（JDK 16+）是"只装数据"的类，自动生成构造器、`equals`、`toString`。

## 遍历时不能改集合

```java
for (String s : list) {
    if (s.equals("A")) list.remove(s);   // ConcurrentModificationException
}
```

要删就用迭代器 `it.remove()`，或 `list.removeIf(s -> s.equals("A"))`。

## 先猜再跑

1. 建 `List<Integer>` 存 1–10，用 stream 求偶数的平方和。
2. 用 `Map` 统计一句话里每个单词出现次数。
3. 定义 `record Player(String name, int ping)`，按 ping 排序输出名字。
4. 用 `removeIf` 删除列表里长度小于 2 的字符串。

## 下一课
面向对象：继承、接口、多态，以及 `abstract` 与 `final` 该什么时候用。
