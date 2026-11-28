# AGENTS.md — Layer 0: Repository Identity & Routing

> This is the **first file any agent session reads.** It says what this repo is and where
> to go for a given task. Keep it short; detail lives in the routed files.

## What this repo is

**messy-play** — the website for **Happy Mess Makers**, Floriane's messy-play sessions for
children **aged 6 months to 5 years** across the **Lisboa region**. Live at
https://happymessmakers.com.

The site is one landing page: a tagline, a short summary, WhatsApp / phone / email links and
a contact form. Next.js (App Router) + TypeScript + Tailwind + four shadcn primitives,
deployed on Vercel. The form posts to `app/api/contact/`, which emails the enquiry to
Floriane through Resend and stores nothing.

### Two things to know before changing anything

1. **The copy is a placeholder until Floriane confirms it.** Discovery has not been run
   ([`DISCOVERY-PROMPT.md`](DISCOVERY-PROMPT.md) is the ready-to-run interview). The
   facts on the page — age range, region, what a session is — were carried over from the
   earlier v0 draft, not confirmed by the client. Do not add facts; raise them.
2. **This repo was once synced from v0.app** (project `WpseXkkWwTb`). The 2026-10-31
   rewrite replaced every v0 page. If a v0 deploy ever lands on `main` again, it will undo
   that rewrite: check with Jamie before touching the v0 project.

## This site is about young children

The audience is parents of children aged six months to five years, and the form collects
their name, email, phone and message. Treat anything a parent submits as sensitive: never
log it, never store it, never widen who receives it, and never add a third-party integration
that would receive it without asking Jamie first. Safety, supervision, allergen and
age-suitability claims come from the client and are never written, softened or inferred by
a session.

## Routing — "if the task is… → go to…"

| The task | Go to |
|---|---|
| The page, its copy and layout | [`app/page.tsx`](app/page.tsx) · age cards in [`components/age-groups.tsx`](components/age-groups.tsx) · activity cards in [`components/activities.tsx`](components/activities.tsx) |
| Metadata, fonts, analytics | [`app/layout.tsx`](app/layout.tsx) |
| Phone number, WhatsApp link, email address | [`lib/contact.ts`](lib/contact.ts) — the one place they live |
| The contact form (client) | [`components/contact-form.tsx`](components/contact-form.tsx) |
| Sending the enquiry (Resend) | [`app/api/contact/route.ts`](app/api/contact/route.ts) · env names in [`.env.example`](.env.example) |
| Theme tokens, global styles | [`app/globals.css`](app/globals.css) — brand paint colours from the logo (`--brand-*`) and the semantic tokens mapped onto them |
| Logo, favicon | [`public/mark.webp`](public/mark.webp) (character mark, header and footer) · [`app/icon.png`](app/icon.png) · [`app/apple-icon.png`](app/apple-icon.png) |
| shadcn primitives | [`components/ui/`](components/ui/) — `button` · `input` · `label` · `textarea` |
| Run discovery and produce the brief | [`DISCOVERY-PROMPT.md`](DISCOVERY-PROMPT.md) |
| Plan or track work on this repo | Linear, team `JAM`, project `messy-play` — rules in `.icm/_system/rules/ticket.md` |
| Where the build runs | [`.icm/environments.md`](.icm/environments.md) |

## Standing rules

- **Never invent a business fact.** Prices, packages, ages, locations, staff, allergen and
  safety statements come from the client. A visible placeholder is safer than a plausible
  invention — leave it and raise it.
- **Parent-submitted data is sensitive.** Do not log it, store it, widen access to it, or
  route it through a new third party without asking first.
- **CI is the source of truth.** Never run `build`/`lint`/`typecheck` locally — push and
  read the workflow `ci` and the Vercel deployment check.
- **Planning is tickets.** Any plan or backlog becomes JAM tickets in the Linear project
  `messy-play`, never a loose `TODO.md` (`.icm/_system/rules/ticket.md`).
- **Gates are human checkboxes** — read them, never tick them.
- **No secrets in git, ever.** Env vars only; flag any plaintext credential found.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
