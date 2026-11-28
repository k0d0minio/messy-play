# Setup: the checks of the workflow ci

- where: the repo, and GitHub → the repo → Settings → Rules

## Steps

1. Delete each workflow that calls `legible-consulting/.github`, for example
   `.github/workflows/gate.yml`. The workflow `icm` has the gate. The workflow `ci` of the
   blueprint has the code checks.
2. Optional: the operator decides for each repo. To make the checks necessary, require
   `secrets`, `workflows`, `code` and `icm-check` in a ruleset of the default branch. The
   job `code` is slow. With no ruleset, the setup monitor flags `gh.ruleset`, and the work
   continues (1.0.0-rc38).
3. If the repo has secrets in its history, remove them and rotate them. `secrets` reads
   the full history.
4. Optional, for a repo with `turbo.json`: the remote cache of turbo for the job `code`.
   Set the Actions secret `TURBO_TOKEN` and the Actions variable `TURBO_TEAM` (the slug of
   the Vercel team). With no value, turbo runs with no remote cache (1.0.0-rc40).
5. The step `build` of the job `code` is the copier answer `code_build` (1.0.0-rc40). `all`
   (the default) builds each package. `none` builds nothing: use it when the Vercel
   previews of each ready pull request build each app. A list of packages builds only
   those: for example the apps that Vercel builds only on the default branch. The
   operator gives the answer to the update of the blueprint:
   `bin/update-repo.sh <repo> --data "code_build=docs help-centre"`.
   The check that each `vercel-build` runs `db.sh build` stays in each mode.

## Done when

- [ ] `grep -r legible-consulting .github` finds nothing.
- [ ] Optional: the ruleset requires the four checks, or the operator decided on no ruleset.
- [ ] Optional: `TURBO_TOKEN` and `TURBO_TEAM` are set, or the repo has no `turbo.json`.
- [ ] `code_build` of `.icm/.copier-answers.yml` is the build that this repo needs in CI.
