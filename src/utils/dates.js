// Reaches: moment(userString) (CVE-2022-31129 RFC2822 ReDoS),
//          moment.locale(userLocale) (CVE-2022-24785 path traversal)
import moment from 'moment';
import { withCache } from './hof.js';

export function setLocale(locale) {
  return moment.locale(locale);
}

export const parseUserDate = withCache((input) => {
  const m = moment(input);
  return m.isValid() ? m.toISOString() : null;
});

export function formatRelative(input) {
  const m = moment(input);
  return m.isValid() ? m.fromNow() : 'unknown date';
}

export function formatDate(input, format = 'LLL') {
  return moment(input).format(format);
}
