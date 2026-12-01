export const DEFAULT_LOCALE = 'en-US';
export const DEFAULT_COUNTRY_CODE = '+91';

export function formatPhoneWithCountryCode(mobile?: string | null): string {
  if (!mobile) return '';
  return `${DEFAULT_COUNTRY_CODE} ${mobile}`.trim();
}
