package io.github.crumped.shortcutwidget

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.os.Bundle
import android.view.View
import android.widget.EditText
import android.widget.RadioGroup
import android.widget.TextView
import android.widget.Toast

class SettingsActivity : Activity() {
    private val store by lazy { SettingsStore(this) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.settings)

        val talk = findViewById<RadioGroup>(R.id.talk_mode)
        val new = findViewById<RadioGroup>(R.id.new_mode)
        val pinned = findViewById<EditText>(R.id.pinned)

        val settings = store.load()
        talk.check(if (settings.talkDictates) R.id.talk_dictate else R.id.talk_open)
        new.check(if (settings.newOpensCode) R.id.new_code else R.id.new_chat_mode)
        pinned.setText(settings.pinnedChat)

        talk.setOnCheckedChangeListener { _, id -> store.save(store.load().copy(talkDictates = id == R.id.talk_dictate)) }
        new.setOnCheckedChangeListener { _, id -> store.save(store.load().copy(newOpensCode = id == R.id.new_code)) }

        findViewById<View>(R.id.save_pin).setOnClickListener {
            val text = pinned.text.toString()
            val link = Links.parsePinned(text)
            if (text.isNotBlank() && link == null) {
                pinned.error = getString(R.string.pin_invalid)
            } else {
                store.save(store.load().copy(pinnedChat = link.orEmpty()))
                pinned.setText(link.orEmpty())
                toast(if (link == null) R.string.pin_cleared else R.string.pin_saved)
            }
        }

        mapOf(R.id.try_talk to Button.TALK, R.id.try_new to Button.NEW, R.id.try_current to Button.CURRENT)
            .forEach { (id, button) ->
                findViewById<View>(id).setOnClickListener { startActivity(ActionActivity.intent(this, button)) }
            }

        findViewById<View>(R.id.add_widget).setOnClickListener {
            val manager = getSystemService(AppWidgetManager::class.java)
            val widget = ComponentName(this, ShortcutWidget::class.java)
            if (!manager.isRequestPinAppWidgetSupported || !manager.requestPinAppWidget(widget, null, null)) {
                toast(R.string.add_manually)
            }
        }
    }

    override fun onResume() {
        super.onResume()
        val installed = packageManager.getLaunchIntentForPackage(CLAUDE_PACKAGE) != null
        findViewById<TextView>(R.id.status)
            .setText(if (installed) R.string.claude_found else R.string.claude_missing)
    }

    private fun toast(message: Int) = Toast.makeText(this, message, Toast.LENGTH_LONG).show()
}
