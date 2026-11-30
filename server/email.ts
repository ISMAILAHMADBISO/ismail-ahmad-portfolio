import { Resend } from 'resend';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function sendContactEmail(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ emailMode: 'live' | 'preview' }> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL || 'iamismailahmadbiso@gmail.com';

  if (!apiKey) {
    return { emailMode: 'preview' };
  }

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeSubject = escapeHtml(input.subject);
  const safeMessage = escapeHtml(input.message).replaceAll('\n', '<br />');

  const { error } = await resend.emails.send({
    from: 'Portfolio Contact <onboarding@resend.dev>',
    to: [recipient],
    replyTo: input.email,
    subject: `[Portfolio Inquiry] ${input.subject}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #18181b;">
        <h2 style="margin: 0 0 16px; font-size: 20px; border-bottom: 1px solid #e4e4e7; padding-bottom: 12px;">
          New Portfolio Contact Inquiry
        </h2>
        <p style="margin: 8px 0;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
        <p style="margin: 8px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <div style="margin-top: 16px; padding: 16px; background: #f4f4f5; border-radius: 8px; line-height: 1.6;">
          ${safeMessage}
        </div>
      </div>
    `,
  });

  if (error) {
    throw new Error(`Resend delivery error: ${error.message}`);
  }

  return { emailMode: 'live' };
}
