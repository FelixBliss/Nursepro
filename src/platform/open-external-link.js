import { Capacitor } from '@capacitor/core';
import { AppLauncher } from '@capacitor/app-launcher';
import { Browser } from '@capacitor/browser';

export async function openExternalLink(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  let parsed;
  try { parsed = new URL(url); } catch { return false; }
  if (!['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol)) return false;

  if (!Capacitor.isNativePlatform()) {
    if (parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') window.location.href = url;
    else window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }

  if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
    try {
      await Browser.open({ url: parsed.toString() });
      return true;
    } catch { /* Fall back to the installed browser or matching Android app. */ }
  }

  try {
    await AppLauncher.openUrl({ url: parsed.toString() });
    return true;
  } catch {
    try {
      window.location.href = parsed.toString();
      return true;
    } catch {
      return false;
    }
  }
}
