# Java 第 5 课：Gradle 项目与 JavaFX

## 项目骨架

```
gui/
├── build.gradle.kts
├── src/main/java/mcmotd/
│   ├── Main.java
│   ├── App.java
│   └── app.css
└── src/main/resources/
```

`src/main/java` 放源码，`src/main/resources` 放随程序打包的资源（CSS、图标）。

## build.gradle.kts 关键几行

```kotlin
plugins {
    application
    id("org.openjfx.javafxplugin") version "0.1.0"
}

javafx {
    version = "21"
    modules = listOf("javafx.controls")
}

application { mainClass.set("mcmotd.Main") }
```

没有插件时就得手动 `--module-path` 指定 JavaFX 的 jar——mc-motd 的 `gui/build.sh` 走的是这条路，因为不想引入 Gradle。

## Application 生命周期

```java
public class App extends Application {
    @Override
    public void start(Stage stage) {
        var root = new VBox();
        stage.setScene(new Scene(root, 800, 600));
        stage.setTitle("mc-motd");
        stage.show();
    }
}
```

- `start(Stage)`：窗口准备好后调用，所有 UI 都在这建；
- `stop()`：退出前清理；
- 入口不是 `main` 而是 `Application.launch(...)`。

**注意**：JavaFX 的类不能直接在 `main` 里 new，必须先 `launch`——否则报 "Toolkit not initialized"。

## 用代码搭界面

```java
var label = new Label("MOTD");
var button = new Button("查询");
button.setOnAction(e -> label.setText("查询中…"));

var box = new VBox(8, label, button);
box.setPadding(new Insets(16));
```

`setOnAction` 是事件回调——点击时执行 lambda。界面更新必须在 JavaFX 线程上；后台线程算完要 `Platform.runLater(() -> ...)` 回来。

## CSS 主题

```java
scene.getStylesheets().add(getClass().getResource("/app.css").toExternalForm());
```

```css
.root { -fx-background-color: #1e1e2e; }
.label { -fx-text-fill: #cdd6f4; }
```

`-fx-` 前缀是 JavaFX 自己的属性。mc-motd 用一层"颜色变量"（`.app.theme-mocha` 覆盖一堆 `-md-*`）实现五套主题切换。

## 打包

```bash
jpackage --type app-image --name mc-motd --input dist --main-jar mc-motd.jar \
  --main-class mcmotd.Main --java-options '--module-path $APPDIR/javafx --add-modules javafx.controls'
```

`jpackage` 把 JRE + 依赖打成一个目录；JavaFX 的 jar 要单独拷进 `javafx/`，否则启动时报找不到模块。

## 先猜再跑

1. 写一个窗口，一个按钮点击后 `label` 显示当前时间。
2. 给按钮加 CSS，改背景色和圆角。
3. 用 `Platform.runLater` 从后台线程更新 label。
4. 用 `jpackage` 打出 app-image 并运行。

## 下一课
并发：`Thread`、`ExecutorService`、`CompletableFuture`，以及为什么 GUI 里不能阻塞。
