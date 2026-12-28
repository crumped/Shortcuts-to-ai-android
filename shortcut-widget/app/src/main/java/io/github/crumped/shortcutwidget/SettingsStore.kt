package io.github.crumped.shortcutwidget

import android.content.Context

class SettingsStore(context: Context) {
    private val prefs = context.getSharedPreferences("settings", Context.MODE_PRIVATE)

    fun load() = Settings(
        talkDictates = prefs.getBoolean("talkDictates", true),
        newOpensCode = prefs.getBoolean("newOpensCode", false),
        pinnedChat = prefs.getString("pinnedChat", "").orEmpty(),
    )

    fun save(settings: Settings) = prefs.edit()
        .putBoolean("talkDictates", settings.talkDictates)
        .putBoolean("newOpensCode", settings.newOpensCode)
        .putString("pinnedChat", settings.pinnedChat)
        .apply()
}
