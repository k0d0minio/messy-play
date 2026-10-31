# Happy Mess Makers

The one-page website for Happy Mess Makers, Floriane's messy-play sessions for children
aged 6 months to 5 years across the Lisboa region. Live at https://happymessmakers.com.

## What is on the page

- A tagline and a short summary of the business.
- WhatsApp, phone and email links, all read from `lib/contact.ts`.
- A contact form. It posts to `app/api/contact`, which emails the enquiry to Floriane
  through [Resend](https://resend.com) and stores nothing.

## Stack

Next.js 14 (App Router), TypeScript, Tailwind CSS 4, four shadcn primitives. Deployed on
Vercel from this repository; every push to `main` goes to production.

## Environment

The names are in `.env.example`. The values live in Vercel.

| Name | Purpose |
|---|---|
| `RESEND_API_KEY` | Sends the enquiry email. Without it the form answers 503 and points to WhatsApp. |
| `CONTACT_FROM_EMAIL` | Sender address. Its domain must be verified in Resend. |
| `CONTACT_TO_EMAIL` | Optional. Overrides the inbox, which defaults to the address in `lib/contact.ts`. |

## Working on it

Read `AGENTS.md` first. CI is the source of truth: do not run `build`, `lint` or
`typecheck` locally, push and read the Vercel check.
