# Happy Mess Makers — messy-play

The website of Happy Mess Makers: Floriane's messy-play sessions for children aged 6 months
to 5 years in the Lisboa region. Live at https://happymessmakers.com. One landing page with
a contact form. One Next.js app on Vercel (project `happymessmakers`), with no database. The
form posts to `app/api/contact/`, which sends the enquiry to Floriane through Resend and
stores nothing.

The work pipeline is the BAXTER blueprint (`.icm/_system/`, version in
`.icm/_system/VERSION`, answers in `.icm/.copier-answers.yml`). This file is identity and
routing only. The rules live once, in the files it points at.

## Read first

@AGENTS.md

`AGENTS.md` has the identity of the site, the rules about parent data and client facts, and
the routing to the code. Where it and the blueprint disagree on the pipeline, the blueprint
wins.

## Routing

@.icm/_system/ROUTER.md

The router has the commands, the stages and the lanes. A ticket is a Linear issue of the team
`JAM`, project `messy-play`. The client's requests are JAM triage tickets with the label
`source/client` (`.icm/_system/features/requests.md`). The files below belong to this repo.

| You are asked to | Go to |
|---|---|
| read the stack and the conventions of the code | `.icm/project-rules.md` |
| read where the build runs | `.icm/environments.md`, the one home of the addresses |
| read the UAT batch, record the client's sign-off, promote, roll back | `.icm/_system/features/uat.md`, then `.icm/_system/scripts/promote.sh` |
| do a setup act in Vercel or GitHub | `.icm/setup/`: one file for each act. A person ticks its boxes |
| change what CI checks or how a release is cut | the blueprint. `ci.yml`, `promote.yml` and `icm.yml` come from it |

## Release

`ci.yml` runs the checks on each push to `main` and on each pull request that is ready. Its
job `release` keeps the release-please pull request open on `main`, with
`release-please-config.json` and `.release-please-manifest.json` of this repo (the answer
`release_config: true`: the repo had no tag at its first render). The tags are `v*`.
