const ALLOWED_DOMAINS = [
  'accounts.google.com',
  'support.google.com',
  'www.google.com',
  'myaccount.google.com',
  'samsung.com',
  'www.samsung.com',
  'account.samsung.com',
  'findmymobile.samsung.com',
  'smartthingsfind.samsung.com',
  'mi.com',
  'www.mi.com',
  'po.co',
  'www.po.co',
  'tecno-mobile.com',
  'www.tecno-mobile.com',
  'infinixmobility.com',
  'www.infinixmobility.com',
  'itel-life.com',
  'www.itel-life.com',
  'support.oppo.com',
  'oppo.com',
  'www.oppo.com',
  'vivo.com',
  'www.vivo.com',
  'motorola.com',
  'www.motorola.com',
  'en-us.support.motorola.com',
  'oneplus.com',
  'www.oneplus.com',
  'service.oneplus.com',
  'android.com',
  'www.android.com',
];

export function isSafeOfficialUrl(rawUrl: string): boolean {
  if (!rawUrl || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`));
  } catch {
    return false;
  }
}

export function getDisplayHost(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}
