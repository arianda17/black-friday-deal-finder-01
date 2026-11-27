// DealScope bootstrap: routing (hash routes), state, search/filter/sort wiring, and the shot-ready flag.
//   #/            the list with search + filters
//   #/deal/<id>   one deal's full detail

import { deals } from './deals.js';
import { selectDeals } from './filters.js';
import { listPage, detailPage, notFoundPage } from './views.js';

const app = document.getElementById('app');

const state = {
  query: '',
  category: '',
  store: '',
  minDiscount: 0,
  sort: 'best',
  verdict: '',   // quick verdict chip filter, '' for none
};

let shotReadyTimer = 0;

function setShotReady(value) {
  window.__shotReady = value;
  if (value) {
    clearTimeout(shotReadyTimer);
  }
}

function render() {
  setShotReady(false);
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | DealScope`;
    app.innerHTML = found ? detailPage(found) : notFoundPage();
    setShotReady(true);
    return;
  }
  document.title = 'DealScope — Black Friday 2026 deal finder';
  const selected = selectDeals(deals, { ...state, query: state.query });
  const verdictFiltered = state.verdict
    ? selected.filter((d) => d.verdict === state.verdict)
    : selected;
  app.innerHTML = listPage(deals, state, verdictFiltered);
  wireList();
  setShotReady(true);
  updateTopbar();
}

function updateTopbar() {
  const stats = document.getElementById('topbar-stats');
  if (stats) {
    stats.textContent = `${deals.length} checked deals · ${new Set(deals.map((d) => d.store)).size} stores`;
  }
  const foot = document.getElementById('foot-meta');
  if (foot) {
    foot.textContent = `Checked 27 Nov 2026 (WIB) · ${deals.length} deals`;
  }
}

function wireList() {
  const q = document.getElementById('q');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minDiscount = document.getElementById('minDiscount');
  const sort = document.getElementById('sort');
  const chips = document.querySelectorAll('#verdictChips .chip');
  const rerender = () => render();

  if (q) q.addEventListener('input', () => { state.query = q.value; rerender(); });
  if (category) category.addEventListener('change', () => { state.category = category.value; rerender(); });
  if (store) store.addEventListener('change', () => { state.store = store.value; rerender(); });
  if (minDiscount) minDiscount.addEventListener('change', () => { state.minDiscount = Number(minDiscount.value) || 0; rerender(); });
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; rerender(); });
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const v = chip.dataset.verdict;
      state.verdict = state.verdict === v ? '' : v;
      chips.forEach((c) => c.classList.toggle('active', c.dataset.verdict === state.verdict));
      rerender();
    });
  });
  chips.forEach((c) => c.classList.toggle('active', c.dataset.verdict === state.verdict));
}

window.addEventListener('hashchange', render);
render();