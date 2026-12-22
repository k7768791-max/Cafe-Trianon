import { getLang } from '../i18n';

const options = {
  style: 'currency',
  currency: 'BHD',
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
};

const formatters = {
  en: new Intl.NumberFormat('en-BH', options),
  // Arabic currency sign (د.ب.) with Western digits, as used on Bahraini menus.
  ar: new Intl.NumberFormat('ar-BH-u-nu-latn', options),
};

/** Formats a number as Bahraini Dinar in the current language, e.g. "BHD 2.500" / "‏2.500 د.ب.‏". */
export const formatBHD = (value) => (formatters[getLang()] ?? formatters.en).format(Number(value) || 0);

/** Rounds to 3 decimals (fils precision) to avoid floating point drift. */
export const roundBHD = (value) => Math.round((Number(value) || 0) * 1000) / 1000;
