// Formatting helpers for DealScope: money, discount, dates, and the verdict labels.
// Every value that reaches the DOM is escaped first; every number is formatted for display only.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape a value for safe insertion into HTML text or attributes. */
export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ESC[c]);
}

/** Format a number as US dollars without cents when it is whole, with cents otherwise. */
export function usd(n) {
  const whole = Number.isInteger(n);
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
}

/** The discount as a whole percent, rounded from the two prices (matches arithmetically). */
export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

/** A human date+time for a deal's check time, rendered in WIB (UTC+7) from the stored UTC timestamp. */
export function checkLabel(iso) {
  const when = new Date(iso);
  return when.toLocaleString('en-US', {
    timeZone: 'Asia/Jakarta',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

/** The verdict class name for a verdict string (TRUE LOW, STRONG DEAL, ROUTINE SALE, INFLATED). */
export function verdictClass(verdict) {
  switch (verdict) {
    case 'TRUE LOW': return 'v-true';
    case 'STRONG DEAL': return 'v-strong';
    case 'ROUTINE SALE': return 'v-routine';
    case 'INFLATED': return 'v-inflated';
    default: return 'v-routine';
  }
}