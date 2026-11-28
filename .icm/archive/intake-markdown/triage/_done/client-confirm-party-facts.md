# Stub: Floriane to confirm the party-page facts the site now states

- lane: chore
- found-by: contact-page session (claude/contact-page-integration-mobile), 2026-10-03
- priority: P1
- sources: components/party-packages.tsx · components/party-booking.tsx · components/birthday-hero.tsx · components/booking.tsx · app/contact/page.tsx

## Why

Making the wording consistent across pages surfaced facts that only the client can
settle. The contact-page PR made the smallest consistent choice and left the rest
untouched; each needs a yes or a correction from Floriane.

- **Currency.** Package prices were `$200 / $300 / $350 / $450` with a `$100` deposit on
  the party page, while the home page said "Packages from €200". The PR switched the
  party page to euros. Confirm the amounts are right in EUR.
- **Age ranges.** The site serves children 6 months to 5 years, but the party page says
  "Perfect for Ages 1-6", THE MUD is "2-6 years", THE SLIME "3-12 years", THE LITTLE MESS
  and THE BIG MESS "1-6 years". Age-suitability claims are the client's, so these were
  left as they were. Confirm each range.
- **Booking terms.** €100 non-refundable deposit, balance due on the day, 10% Sunday
  surcharge, travel fees may apply — all inherited from the v0 draft. Confirm.
- **"Nursery visit".** The hero said "kinder incursion" (Australian for a visit to a
  kindergarten); the PR localised it to "nursery visit". Confirm this is a service offered,
  or drop it.
- **Voucher.** Every package promises a "free future Messy Play voucher for the birthday
  child". Confirm.
- **Response time.** The old forms promised a reply "within 24 hours". The contact page
  makes no response-time promise. Say if one should be stated.

## Prompt

Read this stub, then `AGENTS.md`. Send the bullet list above to Floriane via Jamie and
apply the answers in one small PR on a `claude/` branch — change only what she confirms
or corrects, and keep the wording identical wherever the same fact appears
(`components/party-packages.tsx`, `components/party-booking.tsx`,
`components/booking.tsx`, `app/contact/page.tsx`).

> Dropped: the 2026-10-31 rewrite removed the party, booking and contact pages, so none of these facts is stated on the site any more. Floriane still has to confirm them before any of that content returns (claude/single-page-landing, 2026-10-31).
