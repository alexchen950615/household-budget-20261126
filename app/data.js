// Rivera Household Budget — seed data and state.
// One family of four (Sofia and Marco Rivera, two children), November 2026.
// All figures are realistic monthly household numbers in US dollars.
// State is kept in localStorage; the seed below is only the first-run default.

export const MONTH = 'November 2026';
export const STORAGE_KEY = 'rivera-budget-v1';

export const CATEGORIES = [
  'Housing', 'Groceries', 'Utilities', 'Transport', 'Dining Out',
  'Entertainment', 'Health', 'Clothing', 'Savings', 'Miscellaneous',
];

export const CATEGORY_COLORS = {
  Housing: '#1d6b4f', Groceries: '#2f9e6e', Utilities: '#7fb069',
  Transport: '#d97706', 'Dining Out': '#e07a5f', Entertainment: '#6d28d9',
  Health: '#0284c7', Clothing: '#db2777', Savings: '#ca8a04', Miscellaneous: '#6b7280',
};

// Monthly budget targets per category (dollars).
export const DEFAULT_BUDGETS = {
  Housing: 1850, Groceries: 720, Utilities: 310, Transport: 480,
  'Dining Out': 260, Entertainment: 180, Health: 220, Clothing: 150,
  Savings: 1200, Miscellaneous: 180,
};

export const DEFAULT_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6450, note: 'Six months of essentials, kept in a high-yield savings account.' },
  { id: 'g2', name: 'Family vacation — Oregon coast', target: 3200, saved: 1850, note: 'Summer road trip: cabin, fuel, food and one whale-watching tour.' },
  { id: 'g3', name: 'Replace the old sedan', target: 15000, saved: 4200, note: 'Down payment for a reliable used car before the sedan gives up.' },
  { id: 'g4', name: 'Kitchen refresh', target: 8000, saved: 1100, note: 'New counters and a dishwasher that does not leak.' },
];

// November 2026 transactions so far. Positive = money in, negative = money out.
export const DEFAULT_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Sofia — salary (school district)', category: 'Income', amount: 4600 },
  { id: 't02', date: '2026-11-01', desc: 'Marco — salary (warehouse supervisor)', category: 'Income', amount: 2900 },
  { id: 't03', date: '2026-11-01', desc: 'Rent — Maple Street apartment', category: 'Housing', amount: -1850 },
  { id: 't04', date: '2026-11-02', desc: 'Green Market weekly shop', category: 'Groceries', amount: -142.60 },
  { id: 't05', date: '2026-11-03', desc: 'Electric bill — City Power', category: 'Utilities', amount: -118.40 },
  { id: 't06', date: '2026-11-04', desc: 'Fuel — Shell, Marco commutes', category: 'Transport', amount: -52.10 },
  { id: 't07', date: '2026-11-05', desc: 'Internet + phone bundle', category: 'Utilities', amount: -129.00 },
  { id: 't08', date: '2026-11-06', desc: 'Pizza night with the kids', category: 'Dining Out', amount: -38.75 },
  { id: 't09', date: '2026-11-07', desc: 'Green Market weekly shop', category: 'Groceries', amount: -167.30 },
  { id: 't10', date: '2026-11-08', desc: 'Movie tickets — family of four', category: 'Entertainment', amount: -54.00 },
  { id: 't11', date: '2026-11-09', desc: 'Pharmacy — allergy medicine', category: 'Health', amount: -42.90 },
  { id: 't12', date: '2026-11-10', desc: 'Marco — weekend tutoring', category: 'Income', amount: 350 },
  { id: 't13', date: '2026-11-11', desc: 'Bus passes — two children', category: 'Transport', amount: -96.00 },
  { id: 't14', date: '2026-11-12', desc: 'Winter coats — two children', category: 'Clothing', amount: -128.40 },
  { id: 't15', date: '2026-11-13', desc: 'Green Market weekly shop', category: 'Groceries', amount: -155.85 },
  { id: 't16', date: '2026-11-14', desc: 'Water bill', category: 'Utilities', amount: -46.20 },
  { id: 't17', date: '2026-11-15', desc: 'Transfer to emergency fund', category: 'Savings', amount: -1200 },
  { id: 't18', date: '2026-11-16', desc: 'Dentist check-up — Sofia', category: 'Health', amount: -85.00 },
  { id: 't19', date: '2026-11-17', desc: 'Fuel — Shell', category: 'Transport', amount: -48.60 },
  { id: 't20', date: '2026-11-18', desc: 'Takeout — Thai, late work night', category: 'Dining Out', amount: -46.20 },
  { id: 't21', date: '2026-11-19', desc: 'Streaming subscriptions', category: 'Entertainment', amount: -32.90 },
  { id: 't22', date: '2026-11-20', desc: 'Green Market weekly shop', category: 'Groceries', amount: -138.40 },
  { id: 't23', date: '2026-11-21', desc: 'School fundraiser — bake sale', category: 'Miscellaneous', amount: -25.00 },
  { id: 't24', date: '2026-11-22', desc: 'Car insurance — monthly premium', category: 'Transport', amount: -142.00 },
  { id: 't25', date: '2026-11-23', desc: 'Birthday gift — grandmother', category: 'Miscellaneous', amount: -60.00 },
  { id: 't26', date: '2026-11-24', desc: 'Green Market weekly shop', category: 'Groceries', amount: -149.10 },
  { id: 't27', date: '2026-11-25', desc: 'Lunch out — Sofia and Marco', category: 'Dining Out', amount: -34.50 },
];

// Past six months, for the Reports page (income vs spending).
export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 7850, spent: 5240 },
  { month: 'Jul', income: 7850, spent: 5610 },
  { month: 'Aug', income: 8200, spent: 5980 },
  { month: 'Sep', income: 7850, spent: 5120 },
  { month: 'Oct', income: 7850, spent: 5470 },
  { month: 'Nov', income: 7850, spent: 0 }, // filled in from live data
];

export function defaultState() {
  return {
    budgets: { ...DEFAULT_BUDGETS },
    goals: DEFAULT_GOALS.map((g) => ({ ...g })),
    transactions: DEFAULT_TRANSACTIONS.map((t) => ({ ...t })),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return defaultState();
    return {
      budgets: { ...DEFAULT_BUDGETS, ...(parsed.budgets || {}) },
      goals: Array.isArray(parsed.goals) && parsed.goals.length ? parsed.goals : defaultState().goals,
      transactions: parsed.transactions,
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function money(n) {
  const sign = n < 0 ? '−$' : '$';
  return sign + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function spentByCategory(state) {
  const spent = {};
  for (const c of CATEGORIES) spent[c] = 0;
  for (const t of state.transactions) {
    if (t.amount < 0 && t.category in spent) spent[t.category] += -t.amount;
  }
  return spent;
}

export function totals(state) {
  let income = 0, spent = 0;
  for (const t of state.transactions) {
    if (t.amount > 0) income += t.amount;
    else spent += -t.amount;
  }
  return { income, spent, left: income - spent };
}

export function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
}
