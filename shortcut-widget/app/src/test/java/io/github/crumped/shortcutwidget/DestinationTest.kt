package io.github.crumped.shortcutwidget

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class DestinationTest {
    @Test fun defaults() {
        val s = Settings()
        assertEquals(Destination.Dictate, destinationFor(Button.TALK, s))
        assertEquals(Destination.Link("claude://claude.ai/new"), destinationFor(Button.NEW, s))
        assertEquals(Destination.Resume, destinationFor(Button.CURRENT, s))
    }

    @Test fun alternatives() {
        val s = Settings(talkDictates = false, newOpensCode = true, pinnedChat = "https://claude.ai/chat/ab-12")
        assertEquals(Destination.Link("claude://claude.ai/new"), destinationFor(Button.TALK, s))
        assertEquals(Destination.Link("claude://code/new"), destinationFor(Button.NEW, s))
        assertEquals(Destination.Link("https://claude.ai/chat/ab-12"), destinationFor(Button.CURRENT, s))
    }

    @Test fun acceptsClaudeAddresses() {
        assertEquals("https://claude.ai/chat/ab-12", Links.parsePinned("  https://claude.ai/chat/ab-12/?x=1#y "))
        assertEquals("https://claude.ai/code/session_1", Links.parsePinned("https://claude.ai/code/session_1"))
        assertEquals("claude://code/session_1", Links.parsePinned("claude://code/session_1"))
    }

    @Test fun rejectsEverythingElse() {
        listOf(
            "", "hello world", "http://claude.ai/chat/1", "https://claude.ai", "https://claude.ai/chat/",
            "https://claude.ai.evil.com/chat/1", "https://claude.ai@evil.com/chat/1",
            "https://claude.ai:8443/chat/1", "https://evil.com/chat/1", "https://claude.ai/chat/../settings",
            "intent://claude.ai/chat/1", "javascript:alert(1)",
        ).forEach { assertNull(it, Links.parsePinned(it)) }
    }

    @Test fun damagedPinFallsBackToResume() {
        assertEquals(Destination.Resume, destinationFor(Button.CURRENT, Settings(pinnedChat = "https://evil.com")))
    }
}
