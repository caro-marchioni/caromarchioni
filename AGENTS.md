# Website pull request reviews

- Exclude Netlify statuses, check runs, previews and bot comments from review assessments, counts and recommendations. Inspect individual checks instead of the aggregate status. Report any actual GitHub merge restriction separately.
- For deployment evidence use Cloudflare Workers for `caromarchionireyes`. Run `node scripts/check-cloudflare.mjs <PR-number>` with an authenticated GitHub CLI. Confirm the printed SHA still matches the reviewed head before reporting results. Keep other CI and test results separate.
- A missing PR check means Cloudflare validation is unavailable for that revision. Do not count it as a pass or failure. A successful build on main cannot validate an unmerged PR. Preview URLs are disabled in wrangler.jsonc.
- After merge run `node scripts/check-cloudflare.mjs main`. Verify the SHA and review the linked Cloudflare build, then confirm production smoke checks pass. These GET requests check availability and routing, not email delivery or the exact live revision.
- If the build or live checks fail, report the SHA, check link and affected routes. Inspect Cloudflare Workers build logs and deployment history. With approval, restore the last known good Worker version and repeat the live checks. Record the restored version separately from the main build.
