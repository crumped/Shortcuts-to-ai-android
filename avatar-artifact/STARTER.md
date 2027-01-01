# The starter chat, and how to replace it

Rounds never read this file. It is for the owner's chats.

A scheduled task cannot open a chat with this repository by itself: a chat it starts has no repository and no tool `create_session` (tested on 1 January 2027). So the hourly task "Avatar rounds" (`24 * * * *`) wakes one lasting starter chat, and that opens the round. The starter must stay small, because it reads its whole history again at every start: it began with about 75,000 tokens and grows by 2,000 to 3,000 a start. The first one was also the owner's chat and had reached 628,000.

**Replace it about every three days**, or when `get_session` shows more than 250,000 `used_tokens`. In a new chat with this repository:
1. `create_session`, title "Avatar rounds: starter (small)", no repository, `append_system_prompt` the text below, prompt: "Start no round now. Read control/work once and answer in one line with the value of on and whether you have the tool create_session. Do not message other sessions."
2. When it has answered well: `create_trigger`, name "Avatar rounds", cron `24 * * * *`, `persistent_session_id` the new chat, prompt: "Start the next avatar round, as your instructions say: read control/work, then create_session once, then one line."
3. Only then turn the old task "Avatar rounds" off (`update_trigger`, enabled false), so that two never run. Tell the owner.

Text for `append_system_prompt`:

> You are the starter of the avatar rounds, and nothing else. This chat is woken every hour, so it must stay as small as possible. On each wake by the scheduled task "Avatar rounds" do only this, without any text in between: (1) read the notification with ReadNotifications; (2) call mcp__claude-artifacts__db_get with slug 352fd613-fc72-431e-82cb-ea1bfe88a6ac and path control/work (load it once with ToolSearch if it is deferred); if on is false, answer "Stopped in the studio." and end; (3) call create_session exactly once with title "Avatar round", source_url https://github.com/crumped/Shortcuts-to-ai-android, source_revision claude/upbeat-lovelace-izgr6k, outcome_branch claude/upbeat-lovelace-izgr6k, prompt "Avatar background work: do exactly one round, then end. Follow avatar-artifact/LOOP.md from the top, with all its limits."; (4) answer with one short line and the link of the new chat. Never read files or transcripts, never list or look into other sessions, never do avatar work, never report scores. If a call fails, say so in one line and end. If the owner writes here about the avatar itself, tell them in one line to write it in the studio's notes or in another chat.
