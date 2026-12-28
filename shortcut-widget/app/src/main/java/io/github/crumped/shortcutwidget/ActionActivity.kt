package io.github.crumped.shortcutwidget

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.speech.RecognizerIntent
import android.widget.Toast

/** Invisible screen that carries out one button press and closes. */
class ActionActivity : Activity() {
    private val claude by lazy { ClaudeApp(this) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Recreated while the speech dialog is open: its result is still on the way.
        if (savedInstanceState != null) return

        val button = Button.entries.find { it.name == intent.action }
        if (button == null) {
            finish()
            return
        }
        when (val destination = destinationFor(button, SettingsStore(this).load())) {
            Destination.Dictate -> dictate()
            Destination.Resume -> { claude.resume(); finish() }
            is Destination.Link -> { claude.openLink(destination.uri); finish() }
        }
    }

    private fun dictate() {
        val request = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_PROMPT, getString(R.string.speak_now))
        try {
            @Suppress("DEPRECATION") // The replacement needs AndroidX, which this app avoids.
            startActivityForResult(request, REQUEST_SPEECH)
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(this, R.string.no_speech, Toast.LENGTH_LONG).show()
            claude.openLink(Links.NEW_CHAT)
            finish()
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode != REQUEST_SPEECH) return
        val text = data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()
        if (resultCode == RESULT_OK && !text.isNullOrBlank()) claude.sendText(text)
        finish()
    }

    companion object {
        private const val REQUEST_SPEECH = 1

        fun intent(context: Context, button: Button): Intent =
            Intent(context, ActionActivity::class.java)
                .setAction(button.name)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
    }
}
