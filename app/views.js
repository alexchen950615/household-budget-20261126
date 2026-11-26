// Rivera Household Budget — page renderers. Each returns an HTML string
// for one hash route; main.js wires up the controls after rendering.

import { CATEGORIES, CATEGORY_COLORS, MONTH, MONTHLY_HISTORY, money, money0, spentByCategory, totals } from './data.js';
import { donutChart, barsChart, legendHTML } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pct(n) { return Math.round(n * 100) + '%'; }

function pillFor(used, budget) {
  const r = budget > 0 ? used / budget : 0;
  if (r > 1) return '<span class="pill red">Over budget</span>';
  if (r === 1) return '<span class="pill amber">Fully spent</span>';
  if (r >= 0.8) return '<span class="pill amber">Almost there</span>';
  return '<span class="pill green">On track</span>';
}

function budgetRowsHTML(state) {
  const spent = spentByCategory(state);
  return CATEGORIES.map((c) => {
    const b = state.budgets[c] || 0;
    const used = spent[c] || 0;
    const ratio = b > 0 ? Math.min(used / b, 1) : 0;
    const cls = used > b ? 'red' : used / b >= 0.8 ? 'amber' : '';
    return `<div class="budget-row">
      <div class="row-top"><span class="cat">${c}</span><span>${pillFor(used, b)}</span></div>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct(ratio)}"></div></div>
      <div class="row-sub"><span>${money(used)} spent of ${money0(b)} budget</span><span>${pct(b > 0 ? used / b : 0)} used · ${money(Math.max(b - used, 0))} left</span></div>
    </div>`;
  }).join('');
}

export function dashboardView(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const totalBudget = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const saving = state.budgets.Savings || 0;
  const rate = t.income > 0 ? (saving / t.income) * 100 : 0;
  const slices = CATEGORIES.filter((c) => c !== 'Savings').map((c) => ({ label: c, value: spent[c] || 0, color: CATEGORY_COLORS[c] }));
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const topOver = CATEGORIES.filter((c) => (spent[c] || 0) > (state.budgets[c] || 0)).map((c) => c);
  return `
  <h1>${MONTH} at a glance</h1>
  <p class="lede">Income, spending and savings for the Rivera household — Sofia and Marco, two kids, one apartment on Maple Street. Figures update the moment you add a transaction.</p>
  <section class="cards">
    <div class="card"><div class="label">Income so far</div><div class="money good">${money(t.income)}</div><div class="sub">Salaries + tutoring</div></div>
    <div class="card"><div class="label">Spent so far</div><div class="money bad">${money(t.spent)}</div><div class="sub">of ${money0(totalBudget)} planned</div></div>
    <div class="card"><div class="label">Left to spend</div><div class="money">${money(t.left)}</div><div class="sub">${t.left < 0 ? 'Over the month\u2019s income — slow down' : 'Comfortable cushion for the last week'}</div></div>
    <div class="card"><div class="label">Savings rate</div><div class="money good">${rate.toFixed(0)}%</div><div class="sub">${money0(saving)} set aside this month</div></div>
  </section>
  ${topOver.length ? `<div class="notice"><strong>Heads up:</strong> ${topOver.join(', ')} ${topOver.length > 1 ? 'are' : 'is'} over budget this month. See the <a href="#/budget">Budget</a> page for the detail.</div>` : `<div class="notice green"><strong>All good:</strong> every category is inside its budget so far this month.</div>`}
  <div class="grid-2">
    <section class="card">
      <h2>Where the money went</h2>
      <div class="chart-wrap">${donutChart(slices)}</div>
      ${legendHTML(slices)}
      <p style="color:var(--muted);font-size:0.9rem;margin-top:8px">The ${money0(saving)} savings transfer is set aside on payday, not spent — so living costs here are ${money(t.spent - saving)} of the ${money(t.spent)} total out.</p>
    </section>
    <section class="card">
      <h2>Budget progress</h2>
      ${budgetRowsHTML(state)}
      <p style="margin-top:12px"><a href="#/budget">Open the full budget →</a></p>
    </section>
  </div>
  <section class="card">
    <h2>Latest transactions</h2>
    ${transactionTableHTML(recent)}
    <p style="margin-top:12px"><a href="#/transactions">See all transactions and add one →</a></p>
  </section>`;
}

export function transactionTableHTML(list) {
  if (!list.length) return '<p class="empty">No transactions match this filter yet.</p>';
  return `<table>
    <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${list.map((t) => `<tr>
      <td>${esc(t.date)}</td><td>${esc(t.desc)}</td><td><span class="tag">${esc(t.category)}</span></td>
      <td class="num"><span class="${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</span></td>
      <td class="num"><button class="small ghost" data-edit="${t.id}">Edit</button> <button class="small danger" data-delete="${t.id}">Delete</button></td>
    </tr>`).join('')}</tbody></table>`;
}

export function transactionsView(state, filter) {
  const cats = ['All', 'Income', ...CATEGORIES];
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  if (filter && filter !== 'All') list = list.filter((t) => t.category === filter);
  const spentCount = state.transactions.filter((t) => t.amount < 0).length;
  return `
  <h1>Income &amp; expenses</h1>
  <p class="lede">${state.transactions.length} entries this month — ${spentCount} purchases and bills. Add a new one below; it appears on the dashboard and in the budget totals immediately.</p>
  <form class="add-form" id="add-form">
    <div class="field"><label for="f-date">Date</label><input id="f-date" type="date" value="2026-11-26" required></div>
    <div class="field"><label for="f-desc">Description</label><input id="f-desc" type="text" placeholder="e.g. Green Market weekly shop" maxlength="80" required></div>
    <div class="field"><label for="f-cat">Category</label><select id="f-cat">${['Income', ...CATEGORIES].map((c) => `<option>${c}</option>`).join('')}</select></div>
    <div class="field"><label for="f-amount">Amount ($, negative = spending)</label><input id="f-amount" type="number" step="0.01" placeholder="-45.00" required></div>
    <button type="submit">Add transaction</button>
  </form>
  <div class="toolbar">
    <label for="f-filter">Show:</label>
    <select id="f-filter">${cats.map((c) => `<option ${c === filter ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <span class="sub" style="color:var(--muted)">${list.length} shown</span>
  </div>
  ${transactionTableHTML(list)}
  <p style="margin-top:14px"><a href="#/reports">How does this month compare? See Reports →</a></p>`;
}

export function budgetView(state) {
  const spent = spentByCategory(state);
  const totalBudget = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
  return `
  <h1>Monthly budget — ${MONTH}</h1>
  <p class="lede">A plan the whole family agreed on at the start of the month. ${money(totalSpent)} spent of a ${money0(totalBudget)} plan. Click any budget amount to change it — the bars and the dashboard update at once.</p>
  <section class="card">
    <h2>By category</h2>
    ${CATEGORIES.map((c) => {
      const b = state.budgets[c] || 0;
      const used = spent[c] || 0;
      const ratio = b > 0 ? Math.min(used / b, 1) : 0;
      const cls = used > b ? 'red' : used / b >= 0.8 ? 'amber' : '';
      return `<div class="budget-row">
        <div class="row-top"><span class="cat">${c}</span><span>${pillFor(used, b)}</span></div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct(ratio)}"></div></div>
        <div class="row-sub"><span>${money(used)} spent</span><span>Budget: <button class="small ghost" data-budget="${c}">${money0(b)} — edit</button> · ${money(Math.max(b - used, 0))} left</span></div>
      </div>`;
    }).join('')}
  </section>
  <section class="card" style="margin-top:14px">
    <h2>How the plan was set</h2>
    <p>Housing is fixed at ${money0(state.budgets.Housing)} (rent). Groceries get ${money0(state.budgets.Groceries)} for four weekly shops. ${money0(state.budgets.Savings)} goes straight to savings on payday, before anything else — pay yourself first, then live on the rest.</p>
    <p><a href="#/goals">Where the savings go →</a></p>
  </section>`;
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede">${money0(totalSaved)} saved toward ${money0(totalTarget)} of goals — ${Math.round((totalSaved / totalTarget) * 100)}% of the way there. Add money to a goal whenever there is cash left over at the end of a week.</p>
  <div class="goal-grid">
    ${state.goals.map((g) => {
      const r = Math.min(g.saved / g.target, 1);
      return `<section class="card">
        <div class="goal-head"><h2>${esc(g.name)}</h2><span class="pill ${r >= 1 ? 'green' : 'amber'}">${pct(r)}</span></div>
        <div class="bar-track" style="margin:10px 0 6px"><div class="bar-fill" style="width:${pct(r)}"></div></div>
        <p><strong>${money0(g.saved)}</strong> of ${money0(g.target)} · ${money0(Math.max(g.target - g.saved, 0))} to go</p>
        <p style="color:var(--muted)">${esc(g.note)}</p>
        <div class="toolbar">
          <input type="number" min="1" step="1" placeholder="Amount $" data-add-amount="${g.id}" style="max-width:150px">
          <button data-add-goal="${g.id}">Add to goal</button>
        </div>
      </section>`;
    }).join('')}
  </div>
  <section class="card" style="margin-top:14px">
    <h2>Add a new goal</h2>
    <form class="add-form" id="goal-form" style="grid-template-columns:2fr 1fr 1fr auto">
      <div class="field"><label for="g-name">Goal name</label><input id="g-name" type="text" placeholder="e.g. New washing machine" maxlength="60" required></div>
      <div class="field"><label for="g-target">Target ($)</label><input id="g-target" type="number" min="1" step="1" placeholder="1200" required></div>
      <div class="field"><label for="g-saved">Already saved ($)</label><input id="g-saved" type="number" min="0" step="1" value="0"></div>
      <button type="submit">Add goal</button>
    </form>
  </section>`;
}

export function reportsView(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const history = MONTHLY_HISTORY.map((m) => m.month === 'Nov' ? { ...m, spent: Math.round(t.spent) } : m);
  const top = [...CATEGORIES].filter((c) => c !== 'Savings').sort((a, b) => (spent[b] || 0) - (spent[a] || 0)).slice(0, 3);
  const avgSpent = Math.round(history.slice(0, 5).reduce((a, m) => a + m.spent, 0) / 5);
  const saving = state.budgets.Savings || 0;
  const rate = t.income > 0 ? ((saving / t.income) * 100).toFixed(0) : '0';
  return `
  <h1>Reports — ${MONTH}</h1>
  <p class="lede">Six months of income against spending, the three biggest costs this month, and what the numbers say about next month.</p>
  <section class="cards">
    <div class="card"><div class="label">This month spent</div><div class="money bad">${money(t.spent)}</div><div class="sub">5-month average: ${money0(avgSpent)}</div></div>
    <div class="card"><div class="label">This month income</div><div class="money good">${money(t.income)}</div><div class="sub">Steady at ${money0(7850)} a month</div></div>
    <div class="card"><div class="label">Savings rate</div><div class="money good">${rate}%</div><div class="sub">Target: 15% — ${Number(rate) >= 15 ? 'met' : 'just short'}</div></div>
    <div class="card"><div class="label">Biggest cost</div><div class="money">${top[0]}</div><div class="sub">${money(spent[top[0]] || 0)} — mostly fixed rent</div></div>
  </section>
  <section class="card">
    <h2>Income vs spending — last six months</h2>
    <div class="chart-wrap">${barsChart(history)}</div>
    <div class="legend"><span><span class="swatch" style="background:#1d6b4f"></span>Income</span><span><span class="swatch" style="background:#d97706"></span>Spending</span></div>
    <p style="margin-top:10px">August was the most expensive month (${money0(5980)}) — back-to-school costs and a car repair. November is tracking below average so far.</p>
  </section>
  <section class="card" style="margin-top:14px">
    <h2>What the numbers say</h2>
    <p class="insight"><strong>Top costs this month:</strong> ${top.map((c) => `${c} (${money(spent[c] || 0)})`).join(', ')}.</p>
    <p class="insight"><strong>Groceries are steady:</strong> four weekly shops came to ${money(spent.Groceries || 0)} against a ${money0(state.budgets.Groceries)} budget — the meal plan is working.</p>
    <p class="insight"><strong>Next month:</strong> keep dining out under ${money0(200)} and the family clears ${money0(1500)} toward the emergency fund by New Year.</p>
    <p><a href="#/transactions">Review the transactions behind these numbers →</a></p>
  </section>`;
}
