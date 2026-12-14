# Phase 1 audit — aaron3rodrigues.github.io

Audited 14 Dec 2026, repo at commit `1ca1d75` (main). No code changed.

## Stack and deploy
- **One file.** The repo holds only `index.html` (1.5 MB) and has 12 commits, all GitHub web uploads ("Add files via upload"). Last change: 18 Nov 2026.
- **What the file is.** A self-unpacking bundle with the title "Bundled Page". Every asset sits inside it as base64 JSON: headshot JPEG, article PNG, résumé PDF, 12 font files, React 18.3.1 and a template runtime. On load, JavaScript decodes them into blob URLs and swaps in the real page. Without JS, visitors see an SVG reading "DRL" and "Unpacking…".
- **Deploy.** GitHub Pages "Deploy from a branch" (the legacy `pages-build-deployment` workflow), main, root, public repo. No custom domain. The Phase 6 switch to an Actions workflow changes Pages settings, so it needs your yes.

## Pages (one route; a click on a nav link only changes React state)
| View | Content |
|---|---|
| Home | Eyebrow "Actuarial Science & Finance · Fairfield University", hero paragraph, headshot captioned "Aaron Rodrigues — Easton, Connecticut", buttons View projects and Download résumé, four skill cards |
| About | 3 paragraphs plus cards: Education (GPA 3.50, Dean's List ×3, May 2027), Exams (P Jan 2027, Coaching Actuaries), Leadership (Finance Club, Student Investment Portfolio, Math Club) |
| Projects | 3 collapsible cards, each with 2 stats and an "Open the model" Google Sheets link |
| Articles | **One real article**: "We May Have Unlocked the Key to the Universe's Greatest Mystery" (dark matter, Medium @ARod3) |
| Contact | Email and **phone number 203-218-7078** |

## Assets
- Headshot 1109×1419 JPEG, 331 KB. A CSS sepia filter is applied on the page.
- Article illustration 666×443 PNG, 357 KB.
- Résumé: 1-page PDF, text-searchable, tagged, PDF title "Rodrigues_Aaron_Resume". **It has no URL.** It exists only as a blob inside the bundle. The fallback path `assets/Aaron_Rodrigues_Resume.pdf` isn't in the repo, so that path 404s. No old résumé link can be preserved, which means a new `/resume.pdf` breaks nothing.
- Fonts: Cormorant Garamond (headings), Lora (body).

## Where the numbers live
The numbers are hard-coded in the template. I compared each one with its Google Sheets workbook (all three are readable):

| Project | Site says | Workbook says | Verdict |
|---|---|---|---|
| SpaceX | Sell at $135; Starlink DCF $2–$57/share | Same. Base ~$12/share; 1,000-run MC, 100% below $135, median ~$6, p99 ~$30. "All per-share figures use 12,963mm implied shares (= $1.75T / $135)" | ✅ Share count already corrected in the workbook |
| Insurance pricing | $279M losses modeled; premium range $2,142–$3,978 | Total book expected loss $278,865,000; 99% VaR $290.5M. **$2,142–$3,978 is the Auto Liability line only** (±30% λ or severity). Combined ratios 93–96% by line, measured from components | ⚠️ The range needs the "Auto Liability" label |
| Portfolio | Alpha 1.3%, beta 1.05; "active return came **primarily from its beta** rather than security selection" | Return 14.9% vs SPY 13.0%, active 1.9%, alpha 1.3%, beta 1.05, **vol 12.9%**, Sharpe 0.97 vs 0.89. Résumé: 0.6% from beta, 1.3% from alpha | ❌ **The site copy is backwards.** Most of the 1.9% came from alpha |

## Broken or weak
1. Crawlers, LinkedIn previews and ATS scrapers see "Bundled Page" and "Unpacking…". No meta description, no OG tags, no favicon.
2. No page has its own URL.
3. **Contrast fails WCAG AA.** Gold #b68235 on #f3f2f2 is 3.02:1; on cards, 2.78:1. It's used on 13px uppercase labels and on primary button text. Muted text (55% ink) is 3.63:1, used on the 13px skill cards, captions and footer. AA needs 4.5:1. Body text passes at 14.7:1.
4. Every grid is fixed-width (`1.35fr 1fr`, `repeat(4,1fr)`, `1fr 220px`). No media queries, so it won't reflow on a phone.
5. Justified body text leaves rivers at narrow widths.
6. The headshot's alt text is fine ("Aaron Rodrigues"). The article image alt is generic.
7. External links open with `target=_blank` and no `rel=noopener`. Low risk on modern browsers, but Lighthouse flags it.
8. The site says "preparing for SOA Exams P and FM". The résumé lists only P.

## Storm Atlas live app (Lovable)
- **It's partly crawlable, which corrects spec §9.** The app is server-rendered (TanStack Start). Raw HTML already has a `<title>` ("Storm Atlas — Connecticut Hurricane Risk"), a meta description, og:title/description/type/image, twitter:card summary_large_image, an author meta and about 800 characters of nav and heading text. **Missing:** the results text (every number renders client-side), og:url, canonical, og:image alt, robots.txt and sitemap. Every `?view=` URL shares the same title and description. View URLs: `?view=replay | slider | town | how-often | survive | drivers` plus 1938 storm, methods, limitations, about.
- My fetch tool got an error from the site, though Chrome loaded it fine. Some link-preview bots may also fail. I'll re-check with LinkedIn Post Inspector in Phase 5.
- **Design vs Phase 6 tokens.** Same fonts: Archivo (variable width) and Source Serif 4, the same subset files. Colors are close but not exact. The app uses OKLCH tokens:

| Role | Lovable app | Phase 6 tokens.css |
|---|---|---|
| Paper | oklch(95.5% .014 91) ≈ #F3F0E6 | #F2F0E9 |
| Ink | oklch(20.5% .018 157) ≈ #101A14 | #141614 |
| Signal red | oklch(56.5% .205 31) ≈ #D32D17 | #D2261B |
| Muted text | oklch(46% .025 165) ≈ #4B5D55 | #4C534E |
| Sidebar / dark | storm-night oklch(21.5% .032 222) ≈ #061D24 | (none) |

  The app adds a dark navy sidebar, which Phase 6 lacked. Per the spec, I'll match the live app's values in Phase 2.
- **Subdomain.** `claude-code-command-center` has nothing to do with the project. Rename it before the portfolio links to it.
- **Badge.** An "Edit with Lovable" badge is visible bottom right.

## Suggested tags to add in Lovable (for the app's <head>)
```html
<link rel="canonical" href="https://<new-subdomain>.lovable.app/">
<meta property="og:url" content="https://<new-subdomain>.lovable.app/">
<meta property="og:site_name" content="Storm Atlas">
<meta property="og:image:alt" content="Map of modeled 1938 hurricane insured wind loss by Connecticut town">
<meta name="description" content="Wind-only catastrophe model for Connecticut homes: a 1938 hurricane replay costs about $2.0B insured; 1-in-250 year loss $2.1B; 500,000 simulated years.">
```
Also put the headline sentence ("1938 wind on today's homes: $2.0 billion insured loss…") in a `<noscript>` block or the SSR shell, so crawlers see at least one result.
