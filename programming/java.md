# Java 经验笔记（JavaFX 桌面版 + Android 共享协议层）

## 踩坑
### 1. SWT/AWT 与 JavaFX 的颜色不是同一套
`Motd.Seg.color` 是 `java.awt.Color`，JavaFX 要 `Color.rgb(r,g,b)` 手工转换。

### 2. Preferences 的写入是异步落盘的
`prefs.put()` 之后不 `flush()`，进程被秒关就丢配置（主题记不住）。
统一封装 `savePref(k,v)`：`put + flush`，catch `BackingStoreException`。

### 3. 线程模型
JavaFX 的控件只能在 FX 线程改；网络请求放后台线程，结果用
`Platform.runLater` 回主线程。`--shot` 无头模式用
`Platform.startup` + `root.snapshot()`，不要建窗口。

### 4. IPv6 与 URL
Java 的 `URI.getHost()` 会返回带方括号的 `[::1]`，`InetAddress.getByName` 不接受，
要么去掉括号，要么用 `getHostString` 的语义自己判断。

### 5. 大 jar 与 module-path
JavaFX 不在 JDK 里。双击 jar 会 `NoClassDefFoundError: javafx/application/Application`，
要么 `--module-path`，要么打成 fat jar（解出平台 jar，删 module-info）。

### 6. 资源与 locale
`Strings.isEnglish()` 之类全局状态在无头截图时也要初始化，
否则测试图里的报错还是中文。

## 练习
1. 写一个 `SrvResolver`，系统 DNS 失败回退 DoH，接口 `Optional<InetSocketAddress>`
2. 用 `CompletableFuture` 重构 ping 的阻塞调用，验证超时语义
