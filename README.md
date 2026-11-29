# Prompt Master

Rewrites your rough prompt into a clearer, better-structured one before you send it.

- Type a rough prompt, then press **✨ Prompt Master** in the row above the prompt box. The rewrite replaces your draft so you can review and edit it before sending. **Undo** restores your original.
- Or run `/prompt-master <rough prompt>` and the rewritten version lands in the prompt box.

The rewrite keeps your intent and facts, adds structure (goal, context, constraints, output format) where it helps, and marks missing essentials with bracketed placeholders instead of guessing. It uses one Sonnet call per rewrite, billed to your session.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install prompt-master --marketplace bobgiles/prompt-master
```

From a shell:

```
claude plugin install prompt-master --marketplace bobgiles/prompt-master
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `bobgiles/prompt-master`, then Add plugin.

Answer `y` to add the marketplace, then pick a scope (user scope loads it in every session).
