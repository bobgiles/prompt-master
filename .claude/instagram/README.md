# Instagram skill memory

The `ig-*` skills read and write `~/.claude/instagram/`. A SessionStart hook
(`.claude/hooks/link-instagram-memory.sh`) links that path to this folder, so
the files below are kept in git:

- `voice.md` - your voice profile (template: `../skills/ig-voice-template.md`)
- `log.md` - posts made and accounts commented on
- `plan.md` - this week's plan from `/ig-plan`
- `swipe.md` - research from `/ig-viral`

Nothing commits these automatically. Commit and push them before a cloud
session ends, or that session's changes are lost.

Only commit them while this repository is private: they describe your voice,
audience, plans and the accounts you study.
