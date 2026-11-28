# Project rules

This file belongs to the repo. Write the rules that are true for this repo only: the stack,
the conventions of the code, the names of things. Build and the lanes read it.

Keep it short. A rule that is true for all repos belongs in the blueprint, not here.

- Stack: one Next.js 16 app (App Router, TypeScript, Tailwind CSS 4, four shadcn primitives
  in `components/ui/`) at the repo root. npm, with `package-lock.json`. No `.nvmrc`: CI uses
  the default Node version of the workflow.
- The job `code` of the workflow `ci` runs each script that `package.json` names: `lint`
  (ESLint 9, `eslint.config.mjs`, `eslint-config-next/core-web-vitals`), `typecheck`
  (`tsc --noEmit`) and `build` (the answer `code_build: all`). The repo has no `test`
  script yet, and `code.sh` skips it.
- The request button is in `app/layout.tsx` and `app/api/baxter-request/route.ts`. It
  shows only on UAT. Its colours are the `--baxter-*` tokens of `app/globals.css`.
- Checktest accounts: none. The site has no sign-up, no sign-in and no roles, so it has no
  seed script `seed:test-roles` (J, chat, 2026-11-28: "Not applicable").
- The phone number, the WhatsApp link and the email address are in `lib/contact.ts` only.
- The contact form posts to `app/api/contact/route.ts`. It sends the enquiry through Resend
  and stores nothing. The names of its variables are in `.env.example`.
- Database: none (the answer `database: none`). The site stores no data. Adding one needs
  Jamie's word first: the form collects parent data (`AGENTS.md`).
- Brand colours are the `--brand-*` tokens of `app/globals.css`. The semantic tokens map
  onto them.
- The copy is a placeholder until the client confirms it (`DISCOVERY-PROMPT.md`). Do not add
  a business fact: leave a visible placeholder and raise it.
- `v0.app` project `WpseXkkWwTb` once synced this repo. A v0 deploy to `main` undoes the
  rewrite of 2026-10-31. Ask Jamie before you touch the v0 project.
- Tickets: Linear, team `JAM`, project `messy-play`. The markdown stubs of before
  2026-11-28 are history in `.icm/archive/intake-markdown/`.
- `.icm/local/` holds repo-owned pipeline items that are not in the blueprint v1:
  `scripts/worktree-setup.sh` (the dependency install of the legacy goose-task lane).
- Setup items that do not apply (J, chat, 2026-11-28: "Record as N/A"):
  - `gh.ruleset`: the repo is private on the GitHub free plan, which has no rulesets.
  - `gh.turbo-cache`: the repo has no `turbo.json`.
  - `ct.seed`, `ct.baxter`, `ct.seed-run`: the site has no accounts (see Checktest above).
  `setup.sh` still lists them. None blocks.
