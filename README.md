# Rivera Household Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/alexchen950615/household-budget-20261126/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/alexchen950615/household-budget-20261126/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

A household budget site for one family of four — the Riveras, November 2026.
Plain static files under `app/`, no build step, no network requests: open
`app/index.html` in any browser and it just works, on desktop and on a phone.

## What it does

- **Dashboard** (`#/`) — income, spending, money left and savings rate for the
  month, a donut chart of where the money went, budget progress bars and the
  latest transactions.
- **Transactions** (`#/transactions`) — the full income and expenses list.
  Add a transaction with the form, edit or delete any row, filter by category.
- **Budget** (`#/budget`) — a monthly plan per category with progress bars and
  over/almost/on-track pills. Click any budget amount to change it.
- **Savings Goals** (`#/goals`) — four goals (emergency fund, family vacation,
  a replacement car, kitchen refresh) with progress bars; add money to a goal
  or add a new goal.
- **Reports** (`#/reports`) — six months of income vs spending as a bar chart,
  the three biggest costs this month and plain-language takeaways.

Everything is stored in the browser's localStorage, so edits survive a reload
and nothing ever leaves the machine. Figures are realistic for a family of
four: $7,850 monthly income, a $5,550 monthly plan, $1,200 set aside for
savings on payday.

## Run it locally

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080/
```

## Layout

- `app/index.html` — page shell and navigation
- `app/style.css` — the whole design
- `app/data.js` — seed figures and localStorage state
- `app/charts.js` — inline-SVG donut and bar charts
- `app/views.js` — one renderer per page
- `app/main.js` — hash router and all the controls
- `main.ts` — the make.fun entry program (copies `app/` + `screenshots/` and
  writes `dossier.json`)
- `screenshots/` — four real renders of the site (desktop dashboard, budget,
  reports, phone transactions)

MIT licensed.
