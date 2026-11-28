# Setup acts from the legacy blueprint v1.3.0

These stubs came from the legacy blueprint v1.3.0 (answer `database: neon`). The BAXTER
blueprint 1.0.0-rc40 writes its setup acts in `.icm/setup/`, and this repo now has the
answer `database: none`.

- `actions-vercel`, `vercel-uat-environment`, `uat-variables`: `.icm/setup/actions-promote.md`
  and `.icm/setup/vercel-uat.md` do the same acts.
- `actions-production-database`, `github-delete-head-branches`, `neon-projects`,
  `neon-vercel-integration`, `uat-database`: they need a database. This repo has none.

The operator decides to drop each stub. A dropped stub gets the first line
`> Dropped: <reason>`.

## Order

1. none — no stub here is planned work.

> Archived (J, chat, 2026-11-28: "Archive them"). messy-play moved to Linear (team JAM,
> project `messy-play`). These stubs are history only.
