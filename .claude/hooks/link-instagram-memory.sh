#!/usr/bin/env bash
# Point ~/.claude/instagram (where the ig-* skills keep their memory) at
# .claude/instagram in this repo, so voice.md, log.md, plan.md and swipe.md
# live in git instead of in a throwaway home folder.
# Never replaces a real folder or a link to somewhere else: it warns instead.
src="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/instagram"
dst="$HOME/.claude/instagram"
mkdir -p "$src" "$HOME/.claude"
if [ -L "$dst" ]; then
  if [ "$(readlink "$dst")" != "$src" ]; then
    echo "ig memory: $dst links to $(readlink "$dst"), not this repo; left as is." >&2
  fi
elif [ -e "$dst" ]; then
  echo "ig memory: $dst is a real folder; left as is. Move its files into $src to keep them in the repo." >&2
else
  ln -s "$src" "$dst"
fi
exit 0
