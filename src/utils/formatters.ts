import { toPng } from 'html-to-image';

export function formatRM(amount: number): string {
  const rounded = Math.round(amount);
  return `RM ${rounded.toLocaleString('en-MY')}`;
}

export function formatShortRM(amount: number): string {
  if (amount >= 1_000_000) {
    return `RM ${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (amount >= 1_000) {
    return `RM ${Math.round(amount / 1_000)}k`;
  }
  return `RM ${Math.round(amount)}`;
}

export function normalizeMalaysiaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('60')) return digits;
  if (digits.startsWith('0')) return `60${digits.slice(1)}`;
  return `60${digits}`;
}

export function buildWhatsAppUrl(phoneRaw: string, message: string): string {
  const normalized = normalizeMalaysiaPhone(phoneRaw);
  const encoded = encodeURIComponent(message);
  if (normalized) {
    return `https://wa.me/${normalized}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export async function downloadNodeAsPng(
  node: HTMLElement | null,
  filename: string
): Promise<boolean> {
  if (!node) return false;
  try {
    const dataUrl = await toPng(node, {
      cacheBust: true,
      backgroundColor: '#ffffff',
      pixelRatio: 2,
    });
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
    return true;
  } catch (err) {
    console.error('PNG export failed:', err);
    return false;
  }
}
