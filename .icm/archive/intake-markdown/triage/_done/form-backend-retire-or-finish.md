# Stub: Retire or finish the untested form backend

- lane: chore
- found-by: contact-page session (claude/contact-page-integration-mobile), 2026-10-03
- priority: P1
- sources: app/api/forms/submit/route.ts · app/api/admin/auth/route.ts · app/api/admin/submissions/route.ts · app/admin/page.tsx · lib/db.ts · lib/types.ts · components/newsletter.tsx · components/resources.tsx

## Why

The contact-page PR removed every form on the site (contact, party booking, newsletter,
activity-guide / safety-checklist email capture, community sign-up) in favour of
WhatsApp, phone and email links on `/contact`. Nothing posts to `POST /api/forms/submit`
any more, so the Postgres table, the admin page behind `ADMIN_PASSWORD` and the two
admin routes are dead weight — but the submit endpoint is still publicly reachable and
will still create the table and insert arbitrary JSON into it. `components/newsletter.tsx`
(carries a made-up "25,000+ parents" claim) and `components/resources.tsx` were already
unused before the PR.

Parent-submitted data is sensitive (AGENTS.md), so the decision is Jamie's: delete the
backend, or finish and test it properly.

## Prompt

Read this stub, then `AGENTS.md`. Ask Jamie which way to go:

1. **Retire** — delete `app/api/`, `app/admin/`, `lib/db.ts`, `lib/types.ts`,
   `components/newsletter.tsx`, `components/resources.tsx`; drop `@vercel/postgres`,
   `react-hook-form`, `@hookform/resolvers`, `zod` and `sonner` (plus the `<Toaster>` in
   `app/layout.tsx`) if nothing else imports them; strip the `ADMIN_PASSWORD` and
   Postgres entries from `.env.example`; update the routing table in `AGENTS.md`.
2. **Finish** — only if a form is wanted back: add server-side validation, rate limiting,
   a real auth session for `/admin` (not a password compared in a route handler), notify
   Floriane on submission, and test it end to end on a preview deploy.

Small PR on a `claude/` branch either way; CI is the verdict.

> Done: retired. The 2026-10-31 rewrite deleted app/api/forms, app/api/admin, app/admin, lib/db.ts, lib/types.ts and the unused components, and dropped @vercel/postgres, react-hook-form, zod and sonner. The new form in app/api/contact emails Floriane through Resend and stores nothing (claude/single-page-landing, 2026-10-31).
