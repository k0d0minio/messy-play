# AGENTS.md — Layer 0: Repository Identity & Routing

> This is the **first file any agent session reads.** It says what this repo is and where
> to go for a given task. Keep it short; detail lives in the routed files.

## What this repo is

**messy-play** — the website for **Happy Mess Makers**, messy-play experiences across the
**Lisboa region**: mobile services, pop-up events and drop-off packages, developmentally
focused, using natural and organic materials, for children **aged 6 months to 5 years**.

Next.js (App Router) + TypeScript + Tailwind + shadcn-style primitives, deployed on Vercel.
There is a small admin surface: `app/admin/` reads form submissions through
`app/api/admin/submissions`, gated by `app/api/admin/auth`, and the public forms post to
`app/api/forms/submit`.

### Two things to know before changing anything

1. **This repo is synced from [v0.app](https://v0.app).** Changes deployed from the v0 chat
   are pushed *into* this repository automatically (project `WpseXkkWwTb`). A commit made
   here can be overwritten by a later v0 deploy. Before doing substantial work, check with
   Jamie whether the v0 link is still live — the safe change is a small, reviewed one.
2. **Discovery has not happened yet.** [`DISCOVERY-PROMPT.md`](DISCOVERY-PROMPT.md) is a
   ready-to-run interview that produces the project brief and phased plan, and it has not
   been run — there is no brief and no `.icm/project.md`. Until it is, do not infer scope,
   audience or priorities from the code: the pages present are a v0 first pass, not a
   settled product.

## This site is about young children

The audience is parents of children aged six months to five years, and the forms collect
their details. Treat anything a parent submits as sensitive: never log it, never widen who
can read it, and never add a third-party integration that would receive it without asking
Jamie first. Safety, supervision, allergen and age-suitability claims come from the client
and are never written, softened or inferred by a session.

## Routing — "if the task is… → go to…"

| The task | Go to |
|---|---|
| Home page, metadata, global chrome | [`app/page.tsx`](app/page.tsx) · [`app/layout.tsx`](app/layout.tsx) |
| The other pages | [`app/about/`](app/about/) · [`app/activities/`](app/activities/) · [`app/birthday-parties/`](app/birthday-parties/) · [`app/resources/`](app/resources/) |
| A section's copy or layout | [`components/`](components/) — `hero` · `featured-activities` · `age-groups` · `our-mission` · `our-story` · `meet-the-team` · `booking` · `newsletter` · `contact-details` · `header` · `footer` |
| Form submission | [`app/api/forms/submit/`](app/api/forms/submit/) |
| The admin surface and its gate | [`app/admin/`](app/admin/) + [`app/api/admin/`](app/api/admin/) |
| Theme tokens, global styles | [`app/globals.css`](app/globals.css) · [`styles/`](styles/) |
| shadcn primitives | [`components/ui/`](components/ui/) |
| Run discovery and produce the brief | [`DISCOVERY-PROMPT.md`](DISCOVERY-PROMPT.md) |
| Plan or track work on this repo | [`.icm/intake/`](.icm/intake/) — epics and stubs, contract in its README |

## Standing rules

- **Never invent a business fact.** Prices, packages, ages, locations, staff, allergen and
  safety statements come from the client. A visible placeholder is safer than a plausible
  invention — leave it and raise it.
- **Parent-submitted data is sensitive.** Do not log it, widen access to it, or route it
  through a new third party without asking first.
- **Assume v0 can overwrite this repo.** Prefer small, self-contained commits; flag any
  large refactor to Jamie first.
- **CI is the source of truth.** Never run `build`/`lint`/`typecheck` locally — push and
  read the Vercel deployment check.
- **Planning is tickets.** Any plan or backlog becomes stubs in `.icm/intake/`, never a
  loose `TODO.md`. Ticket-only commits go straight to `main`; everything else through a PR
  on a `claude/` branch.
- **Gates are human checkboxes** — read them, never tick them.
- **No secrets in git, ever.** Env vars only; flag any plaintext credential found.
