// POST /api/request-access
// Posts a Managed WebRouter access request to Slack through an incoming webhook.
// Needs SLACK_WEBHOOK_URL (from the "WebRouter Access Requests" Slack app) in the Vercel project env.

const MENTIONS = '<@U0BFZ9T2YF3> <@U0C0762589E> <@U09304FJBTQ> <@U0A026HT8E6>'; // Yaniv, Idan, Rob, Charlie
const clean = (v, max = 300) =>
  String(v ?? '').trim().slice(0, max).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Honeypot: bots fill every field. Pretend it worked.
  if (body.website) return res.status(200).json({ ok: true });

  const name = clean(body.name, 120);
  const email = String(body.email ?? '').trim().slice(0, 200);
  const company = clean(body.company, 160);
  const notes = clean(body.notes, 1500);
  const page = clean(body.page, 300);
  if (!name || !company || !EMAIL.test(email)) {
    return res.status(400).json({ ok: false, error: 'missing_fields' });
  }

  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return res.status(503).json({ ok: false, error: 'not_configured' });

  const fields = [
    `*Name:* ${name}`,
    `*Email:* ${clean(email, 200)}`,
    `*Company:* ${company}`,
  ];
  if (notes) fields.push(`*What they're building:* ${notes}`);
  if (page) fields.push(`*Page:* ${page}`);

  const payload = {
    text: `New Managed WebRouter access request from ${name} (${company})`,
    blocks: [
      { type: 'section', text: { type: 'mrkdwn', text: `:inbox_tray: *New Managed WebRouter access request* ${MENTIONS}` } },
      { type: 'section', text: { type: 'mrkdwn', text: fields.join('\n') } },
    ],
  };

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: 'slack_error' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false, error: 'slack_unreachable' });
  }
}
