// Search, filter and sort logic for DealScope, kept apart from rendering so each file has one job.
// All functions are pure: they take the deals and the current filter state and return a new array.

import { percentOff } from './format.js';

/** The distinct categories present in the deals, in a stable order. */
export function categoriesOf(deals) {
  const seen = new Set();
  for (const d of deals) seen.add(d.category);
  return [...seen].sort();
}

/** The distinct stores present in the deals, in a stable order. */
export function storesOf(deals) {
  const seen = new Set();
  for (const d of deals) seen.add(d.store);
  return [...seen].sort();
}

/** Whether a deal matches the free-text query (title, store, category, verdict). */
function matchesQuery(d, q) {
  if (q === '') return true;
  const hay = `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase();
  return hay.includes(q);
}

/**
 * Filter and sort the deals.
 * state = { query, category, store, minDiscount, sort }
 *   query       free text, lowercased and trimmed
 *   category    '' for any, else an exact category
 *   store       '' for any, else an exact store
 *   minDiscount minimum whole percent off (0 for any)
 *   sort        'best' (verdict then discount), 'discount', 'price', 'newest'
 */
export function selectDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  const filtered = deals.filter((d) => {
    if (!matchesQuery(d, q)) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (percentOff(d) < state.minDiscount) return false;
    return true;
  });
  const rank = { 'TRUE LOW': 0, 'STRONG DEAL': 1, 'ROUTINE SALE': 2, 'INFLATED': 3 };
  const sorted = filtered.slice();
  switch (state.sort) {
    case 'discount':
      sorted.sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
      break;
    case 'price':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'newest':
      sorted.sort((a, b) => new Date(b.checked) - new Date(a.checked));
      break;
    case 'best':
    default:
      sorted.sort((a, b) => (rank[a.verdict] - rank[b.verdict]) || percentOff(b) - percentOff(a) || a.price - b.price);
      break;
  }
  return sorted;
}