const formatter = new Intl.NumberFormat('en-BH', {
  style: 'currency',
  currency: 'BHD',
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

/** Formats a number as Bahraini Dinar, e.g. 2.5 → "BHD 2.500". */
export const formatBHD = (value) => formatter.format(Number(value) || 0);

/** Rounds to 3 decimals (fils precision) to avoid floating point drift. */
export const roundBHD = (value) => Math.round((Number(value) || 0) * 1000) / 1000;
