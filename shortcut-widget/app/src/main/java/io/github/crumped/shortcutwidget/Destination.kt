package io.github.crumped.shortcutwidget

import java.net.URI

const val CLAUDE_PACKAGE = "com.anthropic.claude"

/** The three widget buttons. */
enum class Button { TALK, NEW, CURRENT }

/** What a button press should do. */
sealed interface Destination {
    /** Record speech, then hand the text to Claude. */
    data object Dictate : Destination

    /** Open a link inside the Claude app. */
    data class Link(val uri: String) : Destination

    /** Bring the Claude app forward, normally on the screen where it was left. */
    data object Resume : Destination
}

data class Settings(
    val talkDictates: Boolean = true,
    val newOpensCode: Boolean = false,
    /** Chat to open with the Current button, or empty to resume the app. */
    val pinnedChat: String = "",
)

object Links {
    const val NEW_CHAT = "claude://claude.ai/new"
    const val NEW_CODE_SESSION = "claude://code/new"

    /**
     * Returns the address to store for a pinned chat, or null if [text] is not a Claude chat or
     * Claude Code session. Only claude.ai is accepted, so the button cannot open other sites.
     */
    fun parsePinned(text: String): String? {
        val uri = runCatching { URI(text.trim()) }.getOrNull() ?: return null
        val id = "[A-Za-z0-9_-]+"
        val path = uri.path.orEmpty().trimEnd('/')
        val valid = when (uri.scheme) {
            "https" -> uri.authority == "claude.ai" && Regex("/(chat|code)/$id").matches(path)
            "claude" -> uri.authority == "code" && Regex("/$id").matches(path)
            else -> false
        }
        return if (valid) "${uri.scheme}://${uri.authority}$path" else null
    }
}

fun destinationFor(button: Button, settings: Settings): Destination = when (button) {
    Button.TALK -> if (settings.talkDictates) Destination.Dictate else Destination.Link(Links.NEW_CHAT)
    Button.NEW -> Destination.Link(if (settings.newOpensCode) Links.NEW_CODE_SESSION else Links.NEW_CHAT)
    Button.CURRENT -> Links.parsePinned(settings.pinnedChat)?.let(Destination::Link) ?: Destination.Resume
}
