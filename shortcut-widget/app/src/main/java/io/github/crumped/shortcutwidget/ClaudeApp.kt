package io.github.crumped.shortcutwidget

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Intent
import android.net.Uri
import android.widget.Toast

/** Opens the official Claude app. Every intent names its package, so no other app can receive it. */
class ClaudeApp(private val activity: Activity) {

    fun openLink(uri: String) {
        if (!start(Intent(Intent.ACTION_VIEW, Uri.parse(uri)).setPackage(CLAUDE_PACKAGE))) resume()
    }

    fun resume() {
        val launch = activity.packageManager.getLaunchIntentForPackage(CLAUDE_PACKAGE)
        if (launch == null || !start(launch)) openStore()
    }

    /** Hands dictated text to Claude. The user reviews and sends it there. */
    fun sendText(text: String) {
        val share = Intent(Intent.ACTION_SEND)
            .setType("text/plain")
            .putExtra(Intent.EXTRA_TEXT, text)
            .setPackage(CLAUDE_PACKAGE)
        if (start(share)) return
        // Never lose what was said: keep it on the clipboard and open an empty chat.
        activity.getSystemService(ClipboardManager::class.java)
            .setPrimaryClip(ClipData.newPlainText(activity.getString(R.string.app_name), text))
        toast(R.string.copied_instead)
        openLink(Links.NEW_CHAT)
    }

    private fun openStore() {
        toast(R.string.claude_missing)
        if (!start(Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=$CLAUDE_PACKAGE")))) {
            start(Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=$CLAUDE_PACKAGE")))
        }
    }

    private fun start(intent: Intent): Boolean = try {
        activity.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        true
    } catch (_: ActivityNotFoundException) {
        false
    } catch (_: SecurityException) {
        false // The target screen exists but is not open to other apps.
    }

    private fun toast(message: Int) = Toast.makeText(activity, message, Toast.LENGTH_LONG).show()
}
