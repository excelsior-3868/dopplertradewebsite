// Sends a WhatsApp alert (CallMeBot) when someone submits the website inquiry form.
// Failures are logged and never block saving the inquiry.
const API = 'https://api.callmebot.com/whatsapp.php';

const INTEREST: Record<string, string> = {
  products: 'Products',
  software: 'Software or apps',
  network: 'Network integration',
  other: 'Something else',
};

const clip = (v: unknown, n: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export default {
  async afterCreate(event: { result: Record<string, unknown> }) {
    const phone = process.env.WHATSAPP_ALERT_PHONE;
    const key = process.env.CALLMEBOT_APIKEY;
    if (!phone || !key) {
      strapi.log.warn('WhatsApp alert skipped: WHATSAPP_ALERT_PHONE or CALLMEBOT_APIKEY is not set.');
      return;
    }

    const r = event.result;
    const lines = [
      'New website inquiry',
      `Name: ${clip(r.name, 80)}`,
      `Phone: ${clip(r.phone, 40)}`,
      r.email ? `Email: ${clip(r.email, 80)}` : '',
      `Need: ${INTEREST[String(r.interest)] ?? 'Other'}`,
      r.productName ? `Product: ${clip(r.productName, 100)}` : '',
      `Message: ${clip(r.message, 400)}`,
    ].filter(Boolean);

    const url = `${API}?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(lines.join('\n'))}&apikey=${encodeURIComponent(key)}`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) strapi.log.warn(`WhatsApp alert failed: HTTP ${res.status}`);
    } catch (err) {
      strapi.log.warn(`WhatsApp alert failed: ${(err as Error).message}`);
    }
  },
};
