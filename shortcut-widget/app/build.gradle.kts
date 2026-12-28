plugins {
    id("com.android.application")
}

android {
    namespace = "io.github.crumped.shortcutwidget"
    compileSdk = 37

    defaultConfig {
        applicationId = "io.github.crumped.shortcutwidget"
        minSdk = 31
        targetSdk = 37
        versionCode = 1
        versionName = "0.1.0"
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    testImplementation("junit:junit:4.13.2")
}
