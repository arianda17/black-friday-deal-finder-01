// HTML rendering for DealScope: the toolbar, the deal grid, and the deal-detail page.
// Every value is escaped; nothing here touches the DOM directly.

import { esc, usd, percentOff, checkLabel, verdictClass } from './format.js';
import { categoriesOf, storesOf } from './filters.js';

/** One deal card in the grid. */
function card(d) {
  const pct = percentOff(d);
  const cls = verdictClass(d.verdict);
  return `<article class="deal-card" data-id="${esc(d.id)}">
  <a class="title" href="#/deal/${encodeURIComponent(d.id)}">${esc(d.title)}</a>
  <div class="deal-meta"><span>${esc(d.store)}</span><span>${esc(d.category)}</span></div>
  <div class="price-row">
    <span class="price-now">${usd(d.price)}</span>
    <span class="price-was">${usd(d.was)}</span>
    <span class="discount">-${pct}%</span>
  </div>
  <div><span class="verdict ${cls}">${esc(d.verdict)}</span></div>
  <div class="card-foot">
    <a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">Shop at ${esc(d.store)}</a>
    <span class="checked">Checked ${esc(checkLabel(d.checked))}</span>
  </div>
</article>`;
}

/** The toolbar: search box, category/store selects, min-discount, sort, and verdict chips. */
function toolbar(deals, state) {
  const cats = categoriesOf(deals);
  const stores = storesOf(deals);
  const catOpts = ['<option value="">All categories</option>']
    .concat(cats.map((c) => `<option value="${esc(c)}"${state.category === c ? ' selected' : ''}>${esc(c)}</option>`))
    .join('');
  const storeOpts = ['<option value="">All stores</option>']
    .concat(stores.map((s) => `<option value="${esc(s)}"${state.store === s ? ' selected' : ''}>${esc(s)}</option>`))
    .join('');
  const sortOpts = [
    ['best', 'Best deals first'],
    ['discount', 'Biggest discount'],
    ['price', 'Lowest price'],
    ['newest', 'Newest check'],
  ]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${label}</option>`)
    .join('');
  return `<section class="toolbar" aria-label="Search and filters">
  <div class="searchbox">
    <input id="q" type="search" placeholder="Search products, stores, categories…" value="${esc(state.query)}" aria-label="Search deals">
  </div>
  <div class="filter-row">
    <label>Category<select id="category">${catOpts}</select></label>
    <label>Store<select id="store">${storeOpts}</select></label>
    <label>Min discount
      <input id="minDiscount" type="number" min="0" max="90" step="5" value="${state.minDiscount}" aria-label="Minimum discount percent">
    </label>
    <label>Sort<select id="sort">${sortOpts}</select></label>
  </div>
  <div class="chip-row" id="verdictChips" aria-label="Quick verdict filters">
    ${['TRUE LOW', 'STRONG DEAL', 'ROUTINE SALE', 'INFLATED']
      .map((v) => `<span class="chip" data-verdict="${esc(v)}">${esc(v)}</span>`)
      .join('')}
  </div>
</section>`;
}

/** The list page: hero, toolbar, result count, and the deal grid container. */
export function listPage(deals, state, shown) {
  return `<div class="hero">
  <h1>Black Friday &amp; Cyber Monday 2026 deals</h1>
  <p>Every price below was read from the named store or a named deals source on 27 Nov 2026 (WIB). Each card shows the sale price, the usual price, the discount, the store link and when it was checked — with an honest verdict on whether it is really a deal.</p>
</div>
${toolbar(deals, state)}
<div class="results-meta">
  <span id="resultCount">${shown.length} of ${deals.length} deals shown</span>
  <span id="activeFilters"></span>
</div>
<div class="deal-grid" id="results">
  ${shown.length === 0 ? '<p class="empty">No deals match these filters. Try clearing the search or lowering the minimum discount.</p>' : shown.map(card).join('')}
</div>`;
}

/** The deal-detail page: full facts, the verdict reasoning, and the store link. */
export function detailPage(d) {
  const pct = percentOff(d);
  const cls = verdictClass(d.verdict);
  return `<article class="detail">
  <a class="back" href="#/">&larr; Back to all deals</a>
  <h1>${esc(d.title)}</h1>
  <div class="deal-meta"><span>${esc(d.store)}</span><span>${esc(d.category)}</span></div>
  <div class="price-row" style="margin:12px 0">
    <span class="price-now">${usd(d.price)}</span>
    <span class="price-was">${usd(d.was)}</span>
    <span class="discount">-${pct}%</span>
    <span class="verdict ${cls}">${esc(d.verdict)}</span>
  </div>
  <dl class="detail-grid">
    <dt>Store</dt><dd>${esc(d.store)}</dd>
    <dt>Category</dt><dd>${esc(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${pct}% off</dd>
    <dt>Checked</dt><dd>${esc(checkLabel(d.checked))} (WIB)</dd>
    <dt>Price read in</dt><dd>${esc(d.source)}</dd>
  </dl>
  <h3>Why this verdict</h3>
  <p class="reason">${esc(d.note)}</p>
  <div class="detail-actions">
    <a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">Shop at ${esc(d.store)}</a>
  </div>
</article>`;
}

/** The not-found page for an unknown deal id. */
export function notFoundPage() {
  return `<div class="empty">
  <h1>Deal not found</h1>
  <p>There is no deal at this address. <a href="#/">See all deals</a>.</p>
</div>`;
}