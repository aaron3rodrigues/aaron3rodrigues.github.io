# Phase 5 QA — 14 Dec 2026

Lighthouse 13.8.0, mobile preset, local `astro preview` build.

| Page | Perf | A11y | Best practices | SEO |
|---|---:|---:|---:|---:|
| / | 100 | 100 | 100 | 100 |
| /projects/ | 100 | 100 | 100 | 100 |
| /projects/storm-atlas/ | 100 | 100 | 100 | 100 |
| /projects/spacex-bear-case/ | 100 | 100 | 100 | 100 |
| /projects/insurance-pricing/ | 100 | 100 | 100 | 100 |
| /projects/portfolio-risk/ | 100 | 100 | 100 | 100 |
| /about/ | 100 | 100 | 100 | 100 |
| /articles/ | 100 | 100 | 100 | 100 |
| /404.html | 100 | 100 | 100 | 100 |

Other checks (puppeteer, 375 × 812):
- No horizontal overflow on any page. The insurance pricing table overflowed by 48 px; fixed by tightening table cells under 30rem.
- Keyboard: Tab order is skip link > brand > Projects > Articles > About > Résumé on every page, with a visible focus outline (signal red, 5.8:1 on paper).
- Every `<img>` has alt text; one `<h1>` per page.
- Contrast (computed): ink 15.6:1, muted 6.2:1, small red text (#b3220f) 5.8:1, white on red button 5.1:1. Big red metrics (#d32d17, 4.4:1) are large text only (≥ 24 px), where AA needs 3:1. Dark mode: 15.2 / 9.5 / 6.7 / 5.5:1.
- Internal links: all return 200.
- External links not checkable from the build machine (network allowlist): Google Sheets ×3, Medium, GitHub. `storm-atlas-ct.lovable.app` will 404 until the Lovable subdomain is renamed. `github.com/aaron3rodrigues/ct-hurricane-risk` now exists.
- OG images: generated at build time in `/og/<slug>.png` (satori + resvg). Storm Atlas uses the replay map. Default image for non-project pages.
- Fonts: the subset lacks α θ λ ÷ √. Those glyphs fall back to the system serif on two project pages.
- Mobile screenshots of the Storm Atlas app (390 px) could not be captured: the browser window would not go below desktop width and the sandbox cannot reach lovable.app. The case study uses desktop captures, served responsively.
