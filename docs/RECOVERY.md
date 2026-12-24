# When something breaks

The portfolio is plain files with no database or accounts, so there is no data to lose.

1. **Undo a bad update.** Cloudflare dashboard > Workers & Pages > karthik-guduri-portfolio > Deployments > pick the last good one > Rollback. Then run `git revert <commit>` and `git push origin main`, or the next push brings the problem back.
2. **Site down?** Check https://www.cloudflarestatus.com, then the latest run under the Actions tab. The uptime check runs every six hours and GitHub emails you if it fails.
3. **Something new will not load** (a font, video or script from another site)? `public/_headers` only allows known sources. Add the new one there.
4. **Cloudflare token leaked?** Delete it in Cloudflare > My Profile > API Tokens, make a new one, and update `CLOUDFLARE_API_TOKEN` in this repo's Actions secrets.
