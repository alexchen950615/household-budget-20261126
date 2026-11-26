// Rivera Household Budget — router and interactions.
// Hash routes: #/ dashboard, #/transactions, #/budget, #/goals, #/reports.
// All edits (add / edit / delete transactions, edit budgets, add to goals)
// write through to localStorage via data.js and re-render in place.

import { CATEGORIES, loadState, saveState, uid } from './data.js';
import { dashboardView, transactionsView, budgetView, goalsView, reportsView } from './views.js';

const app = document.getElementById('app');
let state = loadState();
let filter = 'All';

function setActiveNav(route) {
  document.querySelectorAll('.main-nav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === route);
  });
}

function render() {
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\/?/, '').split('/')[0] || '';
  setActiveNav(route);
  if (route === 'transactions') app.innerHTML = transactionsView(state, filter);
  else if (route === 'budget') app.innerHTML = budgetView(state);
  else if (route === 'goals') app.innerHTML = goalsView(state);
  else if (route === 'reports') app.innerHTML = reportsView(state);
  else app.innerHTML = dashboardView(state);
  wire();
}

function wire() {
  const addForm = document.getElementById('add-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const desc = document.getElementById('f-desc').value.trim();
      const date = document.getElementById('f-date').value;
      const category = document.getElementById('f-cat').value;
      const amount = Number(document.getElementById('f-amount').value);
      if (!desc || !date || !Number.isFinite(amount) || amount === 0) return;
      state.transactions.push({ id: uid('t'), date, desc, category, amount });
      saveState(state);
      render();
    });
  }
  const filterSel = document.getElementById('f-filter');
  if (filterSel) {
    filterSel.addEventListener('change', () => { filter = filterSel.value; render(); });
  }
  const goalForm = document.getElementById('goal-form');
  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('g-name').value.trim();
      const target = Number(document.getElementById('g-target').value);
      const saved = Number(document.getElementById('g-saved').value) || 0;
      if (!name || !Number.isFinite(target) || target <= 0) return;
      state.goals.push({ id: uid('g'), name, target, saved, note: 'Added by the family this month.' });
      saveState(state);
      render();
    });
  }
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delete;
      const t = state.transactions.find((x) => x.id === id);
      if (t && window.confirm(`Delete "${t.desc}" (${t.amount})?`)) {
        state.transactions = state.transactions.filter((x) => x.id !== id);
        saveState(state);
        render();
      }
    });
  });
  app.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = state.transactions.find((x) => x.id === btn.dataset.edit);
      if (!t) return;
      const desc = window.prompt('Description:', t.desc);
      if (desc === null) return;
      const amount = window.prompt('Amount ($, negative = spending):', String(t.amount));
      if (amount === null || !Number.isFinite(Number(amount)) || Number(amount) === 0) return;
      t.desc = desc.trim() || t.desc;
      t.amount = Number(amount);
      saveState(state);
      render();
    });
  });
  app.querySelectorAll('[data-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.budget;
      const current = state.budgets[cat] || 0;
      const next = window.prompt(`Monthly budget for ${cat} ($):`, String(current));
      if (next === null || !Number.isFinite(Number(next)) || Number(next) < 0) return;
      state.budgets[cat] = Math.round(Number(next));
      saveState(state);
      render();
    });
  });
  app.querySelectorAll('[data-add-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = state.goals.find((x) => x.id === btn.dataset.addGoal);
      if (!g) return;
      const input = app.querySelector(`[data-add-amount="${g.id}"]`);
      const amount = Number(input && input.value);
      if (!Number.isFinite(amount) || amount <= 0) {
        if (input) input.focus();
        return;
      }
      g.saved = Math.round((g.saved + amount) * 100) / 100;
      saveState(state);
      render();
    });
  });
}

window.addEventListener('hashchange', render);
render();
