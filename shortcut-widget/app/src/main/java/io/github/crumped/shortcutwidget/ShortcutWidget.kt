package io.github.crumped.shortcutwidget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.util.SizeF
import android.widget.RemoteViews

class ShortcutWidget : AppWidgetProvider() {

    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        // The launcher picks the largest layout that fits, also while the widget is being resized.
        val views = RemoteViews(
            mapOf(
                SizeF(110f, 40f) to build(context, R.layout.widget_small),
                SizeF(200f, 80f) to build(context, R.layout.widget_large),
            )
        )
        manager.updateAppWidget(ids, views)
    }

    private fun build(context: Context, layout: Int) = RemoteViews(context.packageName, layout).apply {
        setOnClickPendingIntent(R.id.talk, press(context, Button.TALK))
        setOnClickPendingIntent(R.id.new_chat, press(context, Button.NEW))
        setOnClickPendingIntent(R.id.current, press(context, Button.CURRENT))
    }

    private fun press(context: Context, button: Button): PendingIntent = PendingIntent.getActivity(
        context,
        button.ordinal,
        ActionActivity.intent(context, button),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
    )
}
