# Giacomo Scanavini — personal website

Static HTML/CSS/JavaScript website with three main pages:

- `index.html` — About
- `research.html` — Research and publications
- `projects.html` — Side projects

## Reference guides and problem library

All eleven reference guides and problem libraries are linked from the Side projects page.

- `projects/linear-algebra.html` — Linear Algebra
- `projects/numerical-methods.html` — Numerical Methods
- `projects/statistics.html` — Statistics
- `projects/probability.html` — Probability
- `projects/hypothesis_testing.html` — Hypothesis Testing
- `projects/linear-regression.html` — Linear Regression
- `projects/time-series-analysis.html` — Time Series Analysis
- `projects/stochastic-processes.html` — Stochastic Processes
- `projects/quantitative-finance.html` — Quantitative Finance
- `projects/problems-bank.html` — Problem Library
- `projects/sql-field-notes.html` — SQL Field Notes, including SQL Squid Game solutions

Ten guide files were updated or added from the supplied HTML uploads. SQL Field Notes was preserved unchanged.

## Interactive projects

- `projects/zone_typer/index.html` — Zone Typer browser game
- SQL Squid Game — external DataLemur challenge, public code repository, and a
  'My solutions' deep link to `projects/sql-field-notes.html#squid-game`.
  The deep link is handled by SQL Field Notes' embedded JavaScript router, so
  its target is dynamically inserted rather than a permanent static HTML anchor.

## Preview and publish

Open `website_gs/projects.html`, or start a local HTTP server from the parent folder:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000/website_gs/projects.html`.

To publish at a domain root, upload **the contents of `website_gs/`** rather than
placing the `website_gs` directory itself at the domain root. Preserve the
`projects/`, `css/`, `js/`, and `assets/` directory structure so all relative
links continue to work.

No build process is needed. Embedded guide visuals work without separate asset
files, but MathJax and Google Fonts loaded from CDNs require an internet connection.
