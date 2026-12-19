import http from 'node:http';

const PORT = Number(process.env.PORT || 3001);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';
const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL || '';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map();

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
  });
  res.end(JSON.stringify(payload));
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) return true;
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS' && req.url === '/api/contact') {
    sendJson(res, 204, {});
    return;
  }

  if (req.method === 'GET' && req.url === '/api/health') {
    sendJson(res, 200, { ok: true, webhookConfigured: Boolean(CONTACT_WEBHOOK_URL) });
    return;
  }

  if (req.method !== 'POST' || req.url !== '/api/contact') {
    sendJson(res, 404, { error: 'Not found' });
    return;
  }

  const clientIp = req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    sendJson(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });
    return;
  }

  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16_384) {
      sendJson(res, 413, { error: 'Payload too large.' });
      return;
    }
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request body.' });
    return;
  }

  // Reject honeypot spam silently
  if (typeof data?._gotcha === 'string' && data._gotcha.trim() !== '') {
    sendJson(res, 200, { ok: true });
    return;
  }

  const name = typeof data?.name === 'string' ? data.name.trim() : '';
  const email = typeof data?.email === 'string' ? data.email.trim() : '';
  const subject = typeof data?.subject === 'string' ? data.subject.trim() : '';
  const message = typeof data?.message === 'string' ? data.message.trim() : '';

  if (name.length < 2 || !EMAIL_REGEX.test(email) || subject.length < 3 || message.length < 15) {
    sendJson(res, 400, { error: 'Please complete all required fields accurately.' });
    return;
  }

  if (!CONTACT_WEBHOOK_URL) {
    sendJson(res, 503, {
      error:
        'CONTACT_WEBHOOK_URL is not configured on the server yet. Set it in your environment to enable live message delivery.',
    });
    return;
  }

  try {
    const forwardRes = await fetch(CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, subject, message, submittedAt: new Date().toISOString() }),
    });

    if (!forwardRes.ok) {
      sendJson(res, 502, { error: 'Upstream mail relay rejected the submission.' });
      return;
    }

    sendJson(res, 200, { ok: true });
  } catch {
    sendJson(res, 502, { error: 'Failed to reach upstream contact relay.' });
  }
});

server.listen(PORT, () => {
  console.log(`Portfolio contact server listening on http://localhost:${PORT}`);
});
