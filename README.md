# US midterms 2026 — live projection

**Live dashboard:** https://juanpintoselso33.github.io/midterms-2026-proyeccion/?lang=en

![Dashboard](docs/screenshot.png)

Live projection of the 3 November 2026 US midterms: **Senate, governorships and the House, all 50 states**, built from AP results (via the NYT feed) at county and district-piece level.

## Method

Each race is modeled between its two leading candidates as the logit of the non-Republican share:

```
logit y[u,t] = logit b[u] + rho0[r] + n_nat + n_state[s] + n_race[r] + d[s,t] + f[s]·bias[s] + e[u]
```

- `b[u]`: historical baseline of the unit (2024 presidential result by county or district piece)
- `rho0[r]`: race prior from its rating (solid / likely / lean / toss-up)
- `n_nat`, `n_state`, `n_race`: national, state and race errors, so what the East reveals is carried to the West
- `d[s,t]`: vote-type effect (early, mail, election day, provisional)
- `bias[s]`: count-order bias of each state, applied only to what is already counted
- Estimated by penalized weighted least squares (priors as pseudo-observations), then simulated with the full posterior covariance plus shocks on pending votes. Outputs: win probabilities, runoff probabilities (50% rule) and **chamber control**, counting seats by caucus.

## Structure

| Folder | What it holds |
|---|---|
| `model/` | NYT/AP fetcher, projection model, live loop, rehearsal and replay of past nights |
| `dash/` | Dashboard (Leaflet + Chart.js, GitHub Pages) |
| `research/` | Notes on state feeds and baseline sources |

`uv run --with numpy --with scipy --with pandas model/project.py --date 2026-11-03`

**Stack:** Python (NumPy, SciPy, pandas), JavaScript (Leaflet, Chart.js), GitHub Pages.

Part of a series of live election projections: [Spain 2026](https://github.com/Juanpintoselso33/espana-2026-proyeccion) · [Brazil 2026 runoff](https://github.com/Juanpintoselso33/brasil-2026-proyeccion) · [Uruguay BPS 2026](https://github.com/Juanpintoselso33/bps-2026-proyeccion).
