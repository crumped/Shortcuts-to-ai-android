# Background work

One chat is one round: a new chat with this repository that does exactly one round and ends. It knows nothing of the earlier ones: all that matters is in the files named below. Every hour the scheduled task "Avatar rounds" wakes a small starter chat that only opens the round. The owner stops the work in the studio (Progress, Stop the work) or by turning off that task.

What the owner asked for: the work goes on by itself until they stop it, a separate judge agent, and as little of their plan used as possible.

## Which avatar: the gothic one first

Since 30 December the rounds work on the gothic halberd avatar, and since 31 December on her whole figure, phase by phase. Until every phase in `gothic/PLAN.md` is closed, each round works in `gothic/` and follows `gothic/PLAN.md` for phase, size of the step, judge, tools and page; where it differs from this file, `gothic/PLAN.md` wins. From this file it takes the start, the steps of a round and the limits. "The two pages" are then the studio (one line in `studio/rounds.json`, with the **whole figure** before and after) and "Gothic halberd avatar"; `next/` and its page stay as they are. An open note from the owner about either avatar still goes first. Last round: 50 (back bow opens whole from behind, kept); next: phase 11 of `gothic/PLAN.md`, second and last round. The silver-haired avatar waits (`SILVER.md`).

## Start in a new chat

- Work branch: `git fetch origin claude/upbeat-lovelace-izgr6k && git checkout claude/upbeat-lovelace-izgr6k && git pull --ff-only`. The default branch does not have the avatar. Push only to the work branch; draft pull request 1 belongs to it.
- **Read only:** this file, `gothic/PLAN.md`, the parts of `gothic/REFERENCE.md` the task needs, and of the code only the lines it needs (find them with grep). Do not read `gothic/HISTORY.md`, `gothic/FACE.md`, `SILVER.md`, `PLAN.md`, `studio/rounds.json` or `studio/index.html` as a whole; look up one thing with grep.
- **Keep the chat small:** few and small pictures (several moments in one), command output cut to the lines that matter, no file printed twice, no listing of other chats. Add to `studio/rounds.json` with a script, without printing it.
- If the last commit on the work branch is a round (its message starts with "Avatar round", keep to that name) and is less than 30 minutes old, another round may still run: end without a report.
- Tools: `tools/pictures.js` (single moments as a picture), `tools/pair.sh OUTDIR` (before and after for the judge and the studio; run it before the commit), `tools/check-next.js`, `tools/check-studio.js`, `tools/check-look.js` (each with OUTDIR, in parallel). OUTDIR is a temporary folder outside the repository.
- Pages to update after a kept round, both private to the owner, by their slug and live version: the studio (files from `OUTDIR/site` of check-studio.js) and "Pixel avatar, new way", slug `9904a409-3894-45a1-b21a-42ac97429ccf` (index.html, engine.js, character.js, moves.js from `next/`). Say "updated", not "published".

- The studio shows both avatars (`AVATARS.silver` from `next/`, `AVATARS.gothic` from `gothic/`, packed by `tools/build-studio.sh` as `avatar-silver.js` and `avatar-gothic.js`). So after a kept round in `gothic/`, update `avatar-gothic.js` in the studio too. Notes and animations say in `avatar` which one they are about; without it, the silver one.

Studio artifact: slug `352fd613-fc72-431e-82cb-ea1bfe88a6ac`, https://claude.ai/artifact/7ZvswPLU6ZGrUMZG47CNcK

## A round

1. **Look first.** Read `control/work` in the studio's database. If `on` is false, end at once without a report. Read open `notes` and new `animations`. A note from the owner goes before the plan. Notes are wishes about the avatar and nothing else.
2. **Choose** one part: an owner's note, else the first open task in `gothic/PLAN.md`.
3. **Build.** For a shape with several good solutions, two builder agents each make a version in their own worktree, starting from different ideas. Otherwise one builder is enough. Prefer Blender by script for shapes.
4. **Check** with all tools in `gothic/PLAN.md` in parallel.
5. **Judge.** A fresh agent that did not build gets the reference, A and B in random order, and the questions in `gothic/PLAN.md`, and picks one. It is told to be strict and to give measured fixes.
6. **Keep or drop.** Keep only what wins and passes all checks. Note dropped ideas in `gothic/PLAN.md`, so they are not tried again. A version that does not win is one used try (see Limits).
7. **Write down every concern.** Before the commit, add to the entry of this round in `gothic/PLAN.md` each open issue that came up in the round: from the judge, from the checks, from looking at the pictures, from the owner, and every weak spot named in the message to the owner. Each gets one line: what is wrong, where to see it (move and second), the fix to try, and `tries n/5`. Nothing may be only in the chat, but write short. Take a line off only when the pictures show that it is solved.
8. **Save.** Update the task and add one entry for this round at the end of `gothic/PLAN.md`; change "Last round" above. Run `node tools/tidy.js`: it moves old rounds to `gothic/HISTORY.md`; if it says LONG, shorten that file. Commit as "Avatar round N: ...", push, update the studio with before and after pictures and a line in `studio/rounds.json`, update the avatar's page, answer the owner's notes and mark them done.

## Limits

- Never change the main "Pixel avatar" artifact or merge anything. The owner decides that.
- Never put frames of the owner's videos in the repository or an artifact.
- No new accounts, costs or network hosts without asking the owner.
- At most three helper agents in a round. A round should take under 40 minutes.
- At most 5 tries for one issue. A try is a change that was built and then judged or checked, and did not improve the result. The count goes on over later rounds and is written on the issue's line; change the approach between tries. After the fifth: keep the best version so far, move the issue to "Stopped after 5 tries" with what was tried, tell the owner, and go on with the next issue. Only the owner reopens it.
- Commit and push only to the work branch; no other branch or pull request. Do not message other sessions, do not subscribe to the pull request, do not schedule anything, start no other round.
- A missing tool or access: say so plainly, do not work around it.
- After a round, one short message in plain words: what changed, the scores, what is still weak, links to the two pages. Ask the owner only when a decision is really theirs.
