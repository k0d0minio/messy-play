# Setup: the Neon projects

- setup-slug: neon-projects
- needs: database neon
- where: the Neon console → the organisation

## Why

Production's data lives in `messy-play`. Every other deployment reads `uat-messy-play`, so
production's data never reaches a preview.

## Steps

1. In the Neon console, open the client's organisation.
2. Make the project `messy-play` for production, in the region nearest to the Vercel functions.
3. Make the project `uat-messy-play` for UAT, in the same region.
4. Put test data only in `uat-messy-play`. Never copy production's rows into it.
5. Compare the project names with the column `Database` of `.icm/environments.md`.
   If a name is different, correct the column.

## Done when

- [ ] The project `messy-play` exists.
- [ ] The project `uat-messy-play` exists, with test data only.
- [ ] The column `Database` of `.icm/environments.md` names `messy-play` and `uat-messy-play`.
