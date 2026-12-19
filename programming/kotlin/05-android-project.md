# Kotlin 第 5 课：Android 项目结构

## 一个最小 Android 工程里有什么

```
android/
├── settings.gradle.kts       # 包含哪些模块
├── build.gradle.kts          # 插件版本（AGP / Kotlin）
├── gradle.properties         # JVM 参数、AndroidX 开关
└── app/
    ├── build.gradle.kts      # namespace、SDK 版本、依赖、签名
    └── src/main/
        ├── AndroidManifest.xml
        ├── java/dev/mcmotd/app/*.kt
        └── res/              # values/ 字符串与主题、mipmap/ 图标
```

`settings.gradle.kts` 决定"项目由哪些模块组成"，`app/build.gradle.kts` 决定"这个模块怎么编译"。

## AndroidManifest.xml：应用的身份

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application android:label="@string/app_name" android:theme="@style/Theme.McMotd">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

- 联网必须声明 `INTERNET` 权限，否则请求直接失败；
- `LAUNCHER` 的 activity 就是桌面图标点开的那个。

## MainActivity：一个类就是"一个页面"

```kotlin
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)   // 用 XML 布局
        // 或者纯代码构建 View 树：setContentView(LinearLayout(this).apply { ... })
    }
}
```

生命周期：`onCreate`（创建）→ `onStart` → `onResume`（可见可交互）→ `onPause` → `onStop` → `onDestroy`。**为什么重要**：网络请求要在 `onDestroy` 前取消，否则页面没了回调还在跑。

## 资源：别把文字写死在代码里

```xml
<!-- res/values/strings.xml -->
<string name="app_name">服务器招牌</string>
```

```kotlin
getString(R.string.app_name)
```

好处是多语言：`values-en/strings.xml` 放英文，系统按语言自动选。mc-motd 的 Android 版就是这么做的。

主题同理：`res/values/themes.xml` 定义 `Theme.McMotd`，`values-night` 放夜间版本。

## Gradle 关键几行

```kotlin
android {
    namespace = "dev.mcmotd.app"
    compileSdk = 35
    defaultConfig { minSdk = 26; targetSdk = 35; versionCode = 1; versionName = "1.6.0" }
    buildTypes { release { isMinifyEnabled = false } }
}
```

- `minSdk`：最低支持的 Android 版本（26 = 8.0）；
- `compileSdk`：用哪套 API 编译；
- `versionCode` 必须递增，`versionName` 是给人看的。

## 在真机上跑之前

```bash
./gradlew :app:assembleDebug     # 产物 app/build/outputs/apk/debug/
adb install app-debug.apk
```

没有设备时用模拟器，或直接看 CI 的构建结果——mc-motd 的 `.github/workflows/android.yml` 就是这么做的。

## 下一课
协程：为什么 Android 的网络请求不能写在主线程，以及 `suspend` 到底解决了什么。
