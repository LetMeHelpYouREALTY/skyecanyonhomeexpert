# AGENTS.md — skyecanyonhomeexpert.com

Next.js 15 App Router (TypeScript). Vercel runs `next build` and deploys `main` to Production at https://www.skyecanyonhomeexpert.com/ (the apex redirects to `www`). npm only; `package-lock.json` is the lockfile, and `.npmrc` sets `engine-strict=true`. `app/api/contact` sends form leads to Follow Up Boss; `npm test` covers the lead payload in `lib/fub.test.ts`.

## Build and live checks

```bash
npm ci
npm test
npm run build
npx next start -p 4173 &                                    # production server
node scripts/live-checks.mjs --base http://localhost:4173   # before pushing
node scripts/live-checks.mjs                                # production
```

`scripts/live-checks.mjs` crawls every sitemap URL and fails on: a non-200 or redirected URL, anything but one H1, JSON-LD that does not parse or holds a raw `<`, AggregateRating or Review markup, FAQ JSON-LD that is not visible on the page, a phone number missing from `scripts/live-checks.config.json`, a page without 702-500-1955, and a broken `llms.txt`. Long titles and metas, canonical mismatches, and dead Calendly links are warnings only.

`.github/workflows/live-checks.yml` runs the production check after every successful Production deployment. Run it by hand from the Actions tab, with an optional public `base` URL.

## Ship rules

- Before pushing, run `git fetch origin main`. If `main` moved since you started, rebase, rebuild, and re-run live checks. Where you and another agent changed the same lines, keep theirs and re-plan yours. Never force-push `main`.
- Every new fact (price, count, date, ZIP, HOA fee, builder, statistic) needs a source. Put the source sentence, URL, and the date you read it in the commit message. ZIP claims need an MLS number or the builder's sales-office address.
- 702-500-1955 is this site's line (`AGENT` in `lib/site.ts`). 702-786-0207 appears on the community, amenities, and Skye Fitness pages. Phone changes need Dr. Jan Duffy's approval. When she approves one, update `allowedPhones` in `scripts/live-checks.config.json` in the same commit.
- `/century-communities` and `/paloma-collection` are Dr. Jan's buyer-representation pages. Date every builder price and status ("checked <date>") and cite the builder's page. Never use a builder's sales phone, license numbers, promotions, or award and review badges. No buyer-agent compensation claims. Toll Brothers' Paloma Collection is sold out (Toll Brothers, checked Dec 1, 2026).
- Local listings (restaurants, services): give the street address of the nearest open location and a dated "checked" line. No star ratings.
- The home FAQ lives in `lib/home-faqs.ts`. Render the visible FAQ and the FAQPage JSON-LD (`components/HomeJsonLd.tsx`) from that one module. No visible FAQ, no FAQPage markup.
- Escape `<` as `\u003c` inside JSON-LD strings. No AggregateRating or Review markup.
- Schools: name them without ratings or rankings. Check every public school against the NCES directory for Clark County (`https://educationdata.urban.org/api/v1/schools/ccd/directory/2024/?leaid=3200060`) before listing it, and keep the "check each address's CCSD school zone" note. Charter schools sit outside CCSD; say they enroll by application.
- Fair Housing: no protected-class references or proxies (family-friendly, safe or secure neighborhood, good schools, exclusive or established community). Describe square footage, amenities, school names, and commute times instead.
- Do not modify `components/idx/*` without explicit approval.
