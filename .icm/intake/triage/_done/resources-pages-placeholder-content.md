# Stub: Decide what to do with the orphaned /resources pages

- lane: tweak
- found-by: contact-page session (claude/contact-page-integration-mobile), 2026-10-03
- priority: P2
- sources: app/resources/activity-guides/page.tsx · app/resources/community/page.tsx · app/resources/video-tutorials/page.tsx · app/resources/safety-checklists/page.tsx · app/resources/safety-checklists/[slug]/page.tsx

## Why

The four `/resources/*` routes are v0 scaffolding that nothing on the site links to (their
"Back to Resources" buttons pointed at a `/#resources` section that is not rendered). They
describe products that do not exist yet: six downloadable activity guides (the download
produced a three-line text file), a twelve-video tutorial library with running times, and
a parent community with forums and virtual events. The contact-page PR kept the routes
live, removed the email-capture forms and the fabricated "recent community topics", and
pointed every button at `/contact` — but the page copy still promises guides, videos and a
community.

The safety-checklist pages are different: their content is real and the downloads work.
Their safety and allergen wording was written by v0, not the client, and has never been
reviewed.

## Prompt

Read this stub, then `AGENTS.md`. Put the question to Jamie and Floriane: for each of
activity guides, video tutorials and community — remove the page, or supply the real
material and keep it? Do not invent content either way. Separately, ask Floriane to read
the six safety checklists under `app/resources/safety-checklists/` and confirm or correct
every supervision, material and allergen line — those claims come from the client, never
from a session. Apply whatever is decided in a small PR on a `claude/` branch.

> Dropped: the 2026-10-31 rewrite deleted every resources page; there is no placeholder content left to replace (claude/single-page-landing, 2026-10-31).
