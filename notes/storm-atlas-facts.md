# Storm Atlas — verified facts

Audited 14 Dec 2026. Every number below was checked in two places:

- **[R]** = technical report, `ct-hurricane-risk/report/report.pdf`. The PDF served by the live app is byte-identical (SHA-256 `c5da4f84…bd2f`).
- **[D]** = model output CSVs, `ct-hurricane-risk/data/processed/*.csv` (file named in brackets).
- **[L]** = live app, https://claude-code-command-center.lovable.app, the view named after it.

Status: ✅ matches · ⚠️ mismatch, flagged below.

## Scope
| Fact | Value | Source |
|---|---|---|
| Title | The Long Island Express, Revisited / Storm Atlas — Connecticut Hurricane Risk | [R] p.1, [L] `<title>` |
| Peril | Wind only. No surge, rain or river flooding | [R] §2, [L] Limitations #1 |
| Exposure | Owner-occupied homes in 1–4 unit buildings, Coverage A only | [R] §2–3 |
| Dollars | 2024 | [R] §2 |
| Towns | All 169 CT towns | [D] replay_1938_towns.csv (169 rows) |
| Homes | 900,580 (ACS B25032); 846,545 insured (6% uninsured, CFA 2024) | [R] §3 |
| Insured value | $249.3B | [R] summary table |
| Deductible | 2% hurricane deductible (NJM CT filing) | [R] App. A |

## Data sources ([R] Appendix A)
NOAA HURDAT2 1851–2025 · Census ACS 2020–24 table B25032 · FHFA Price of Residential Land v4.0 (2024) · NAHB Cost of Constructing a Home 2024 ($204/sq ft) · Consumer Federation of America 2024 · NJM CT filing · NAIC Homeowners Report (2023 data) · Artemis cat bond report Q3 2026 · NWS New York and Boston (1938 obs).

## Methods (six; [R] §3–8, [L] Methods "6 published methods")
1. **Exposure** — ACS tract counts × FHFA home size × $204/sq ft.
2. **Wind field** — Holland (1980) profile, Coriolis kept; Rmax from HURDAT2 or Willoughby et al.; inland decay Kaplan & DeMaria (1995): V(t) = 26.7 + (0.9V₀ − 26.7)e^(−0.095t).
3. **Damage** — Emanuel (2011) curve, V_half = 77.2 m/s base.
4. **Event set & frequency** — 147 storms since 1900 within 330 km × 9 track shifts × 7 intensity scales (0.85–1.15) = 9,261 events. Poisson λ = 147/126 = 1.167/yr. Check: model 0.097 damaging storms/yr vs 0.095 history.
5. **Simulation & metrics** — 500,000 simulated years; OEP/AEP, VaR, TVaR.
6. **Capital & reinsurance** — Nutmeg Mutual ruin test (see below).

## Headline results
| Metric | Report / data | Live app | Status |
|---|---|---|---|
| 1938 replay, insured | $2.03B [R][D replay_1938_sensitivity] | $2.0B [L replay] | ✅ |
| 1938 replay, ground-up on insured homes | $5.97B | $6.0B | ✅ |
| Share kept by homeowners via deductible | 66% | 66% | ✅ |
| Towns with any insured loss | 105 of 169 [D replay_1938_towns] | 105 of 169 | ✅ |
| Replay range (damage curve) | $0.34B (V_half 89.2, Eberenz) to $2.78B (74.7, Sealy & Strobl) [D] | "$300 million to $2.8 billion" | ⚠️ A |
| Worst track shift | $6.06B at 70 km west [D track_shift_state] | $6.1B, 70 km west; 17 runs | ✅ |
| AAL | $35.3M [D stochastic_metrics] | $35 million | ✅ |
| 1-in-100 OEP | $95.4M | $95M | ✅ |
| 1-in-250 OEP | $2.09B | $2.1B | ✅ |
| 1-in-500 OEP | $6.26B | $6.3B | ✅ |
| 250 ÷ 100 ratio | 21.9× | "about 22 times" | ✅ |
| Statewide AAL per $1,000 | $0.14 | $0.14 | ✅ |
| Riskiest town per $1,000 | **Stonington $0.34** [R §6.4] | **New London $0.34** [L town] | ⚠️ B (minor) |
| 1-in-250 sensitivity, V_half | $356M–$2.83B [D tornado] | "$360M to $2.8B" (drivers) / "$0.4B to $2.8B" (limitations) | ✅ (rounding) |
| Stress test V_half 110 kt | $21.1B 1-in-250 [R §7] | $21 billion | ✅ |
| Seed check | 1-in-250 exact = $2.09B [D seed_spread] | — | ✅ |

## Nutmeg Mutual (fictional)
| Fact | Report / data | Live app | Status |
|---|---|---|---|
| Share | 5% of each town: 42,327 homes, $12.47B TIV | 5%, 42,327 homes | ✅ |
| Premium | $2,063/home (NAIC 2023 CT HO-3) = $87.3M | $87 million | ✅ |
| Surplus (P:S 1:1) | $87.3M | $87 million | ✅ |
| Hurricane premium | $16.3M gross; $12.0M after expenses | — | ✅ |
| Can absorb | $87.3M + $12.0M = $99.4M | $99.4 million | ✅ |
| 1-in-250 Nutmeg loss | $104.5M [D nutmeg_summary] | $105 million | ✅ |
| Ruin, no reinsurance | 0.4232% [D nutmeg_ruin] = 1 in 236 | 0.42%, "about 1 in 236" | ✅ |
| Test | ≤ 0.40% (1-in-250) | 0.40% | ✅ |
| Cheapest fix at 1:1 | $6M xs $10M, $0.11M/yr → 0.39% | slider | ✅ |
| Base tower | $90M xs $10M, $1.13M/yr → 0.30% | — | ✅ |
| At 2:1 / 3:1 | needs $50M / $65M xs $10M | — | ✅ |
| Ruin never reaches 0 | $400M limit still 0.12% | "ruin never reaches zero" | ✅ |

## Limitations (live app, Limitations view, "10 things this model leaves out or gets wrong" — summary, app's wording paraphrased)
1. Wind only: no surge, rain or river flooding (1938 storm tide 14–18 ft on CT coast).
2. One damage curve for every home; its parameter moves 1-in-250 from $0.4B to $2.8B.
3. Moderate storms (Gloria, Bob, Irene, Sandy) model near $0 insured; Irene actually paid $161M in CT (all lines, ~2 months).
4. Event set is real history nudged: 147 storms since 1900; tail is mostly 1938 and Carol (1954) variants.
5. Residential only: owner-occupied 1–4 units. No renters, condos, businesses, cars, infrastructure.
6. No demand surge.
7. No loss adjustment expense.
8. No climate trend; 1900–2025 frequency held constant.
9. Weak validation: no CT-only insured loss published for 1938, Carol, Gloria or Bob. KCC $35B / AIR $33B (2013 $) 1938-repeat estimates are multi-state, all lines, with surge.
10. Nutmeg Mutual is made up.

## What I'd do next ([R] §10 — proposals, not built)
Hurricane-deductible trigger · tree-fall/power-loss component · surge layer · calibrate damage curve to CT claims.

## How it was built (as currently stated)
[R] App. B and [L] About: "I built this project with AI coding assistance (Claude Code). I designed the analysis, made the assumptions and can explain every component." The interactive app is hosted on Lovable. Aaron's spec says "Lovable + AI coding" → see TODO.

## Mismatches
- **A. Replay low end.** The live app says $300M; the report says $0.34B. Rounding $340M down to "$300 million" is wrong. Fix the app copy to "$340 million". Aaron's spec says "$103M–$2.8B". That figure appears nowhere in the report, data or app. Don't use it. (103 is the number of towns with insured loss ≥ $0.5M, which may be where it came from.)
- **B. Riskiest town (minor).** `stochastic_towns.csv` ranks Stonington first at $0.3395 per $1,000, then Groton at $0.3391 and New London at $0.3360. The report names Stonington. The app's town chart labels New London at $0.34, which may just be its default selection. The case study will say "Stonington" or "eastern shoreline".
- **C. Broken link.** The app and report link to github.com/aaron3rodrigues/ct-hurricane-risk. That repo doesn't exist yet. Aaron has said he'll create it himself.
