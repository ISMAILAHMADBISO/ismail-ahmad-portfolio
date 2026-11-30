import { saveContactMessage } from '../server/db';
import { sendContactEmail } from '../server/email';
import { contactSchema } from '../src/shared/validation';

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim() || 'unknown';

  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Too many messages sent recently. Please wait a few minutes and try again.',
    });
    return;
  }

  let bodyObj = req.body;
  if (typeof bodyObj === 'string') {
    try {
      bodyObj = JSON.parse(bodyObj);
    } catch {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
  }

  const parsed = contactSchema.safeParse(bodyObj);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Please check the form fields and try again.',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const stored = await saveContactMessage({ name, email, subject, message });
    const emailResult = await sendContactEmail({ name, email, subject, message });

    res.status(201).json({
      success: true,
      id: stored.id,
      storageMode: stored.storageMode,
      emailMode: emailResult.emailMode,
      message: 'Thank you for reaching out. Your message has been received.',
    });
  } catch (error) {
    console.error('Vercel /api/contact error:', error);
    res.status(500).json({
      error: 'Unable to process your message right now. Please email iamismailahmadbiso@gmail.com directly.',
    });
  }
}
