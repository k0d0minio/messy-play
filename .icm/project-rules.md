# Project rules

This file belongs to the repo. Write the rules that are true for this repo only: the stack,
the conventions of the code, the names of things. Build and the lanes read it.

Keep it short. A rule that is true for all repos belongs in the blueprint, not here.

- Stack: one Next.js 14 app (App Router, TypeScript, Tailwind CSS 4, four shadcn primitives
  in `components/ui/`) at the repo root. npm, with `package-lock.json`. Node from `.nvmrc`.
- The scripts `lint` (ESLint, `eslint.config.mjs`), `typecheck` (`tsc --noEmit`) and `test`
  (Vitest, `tests/*.test.ts`) are the code checks of the workflow `ci`.
- The phone number, the WhatsApp link and the email address are in `lib/contact.ts` only.
- The contact form posts to `app/api/contact/route.ts`. It sends the enquiry through Resend
  and stores nothing. The names of its variables are in `.env.example`.
- Brand colours are the `--brand-*` tokens of `app/globals.css`. The semantic tokens map
  onto them.
- The copy is a placeholder until the client confirms it (`DISCOVERY-PROMPT.md`). Do not add
  a business fact: leave a visible placeholder and raise it.
- `v0.app` project `WpseXkkWwTb` once synced this repo. A v0 deploy to `main` undoes the
  rewrite of 2026-10-31. Ask Jamie before you touch the v0 project.
