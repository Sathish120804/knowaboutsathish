// Vercel Serverless Function for Contact Enquiries
// Requires environment variables:
//   RESEND_API_KEY       - API key from resend.com
//   CONTACT_TO_EMAIL     - Destination email (e.g. sathisharunachalam1208@gmail.com)
//   CONTACT_FROM_EMAIL   - Verified sender address (e.g. Portfolio <onboarding@resend.dev>)

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before trying again.'
    });
  }

  const {
    fullName,
    email,
    company,
    projectType,
    subject,
    description,
    budget,
    timeline,
    website // honeypot field
  } = req.body || {};

  // Honeypot spam check
  if (website) {
    return res.status(200).json({ ok: true });
  }

  if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
    return res.status(400).json({ error: 'Please provide your full name.' });
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
    return res.status(400).json({ error: 'Please provide a subject.' });
  }

  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    return res.status(400).json({ error: 'Please describe your project (at least 10 characters).' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Enquiry <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return res.status(503).json({
      error:
        'Email delivery is not configured yet on the server (missing RESEND_API_KEY or CONTACT_TO_EMAIL). Please reach out directly via email or WhatsApp.'
    });
  }

  const textBody = [
    `New Portfolio Enquiry`,
    `---------------------`,
    `Full Name: ${fullName.trim()}`,
    `Email: ${email.trim()}`,
    `Company / Organization: ${company?.trim() || 'Not specified'}`,
    `Project Type: ${projectType || 'Not specified'}`,
    `Subject: ${subject.trim()}`,
    `Budget: ${budget?.trim() || 'Not specified'}`,
    `Expected Timeline: ${timeline?.trim() || 'Not specified'}`,
    ``,
    `Project Description:`,
    description.trim()
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email.trim(),
        subject: `[Portfolio Enquiry] ${subject.trim()} — ${fullName.trim()}`,
        text: textBody
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      return res.status(502).json({
        error: errData.message || 'Email provider rejected the request.'
      });
    }

    return res.status(200).json({
      ok: true,
      message: 'Your enquiry has been sent successfully.'
    });
  } catch {
    return res.status(500).json({
      error: 'Unable to send email at the moment. Please try again or contact directly.'
    });
  }
}
