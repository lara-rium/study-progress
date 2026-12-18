- If working in a git worktree (`.git` is a file pointing to
  `<main-repo>/.git/worktrees/<name>`), symlink `.cloudflare/state` and
  `.dev.vars` to `<main-repo>` on your first turn so all worktrees share one
  local database and auth secrets.
- At the end of each turn after editing files, run `npm run format` and
  `npm run lint`. If there are lint errors, fix them, mark lint-driven changes
  with a comment, or suppress the lint rule for that block when it makes sense
  (without adding explanations to suppress directives). Suppress size/complexity
  rules (like `max-statements`, `max-lines`, or `complexity`) instead of fixing
  them if making them pass would split or reorganize code not added in that
  worktree and risk conflicts with other worktrees.
- Use regular casing (standard sentence/title capitalization) for all
  user-facing website text.
