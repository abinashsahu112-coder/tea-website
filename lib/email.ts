import { Resend } from 'resend';

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey && apiKey !== 'mock' && apiKey !== '') {
    try {
      const resend = new Resend(apiKey);
      const data = await resend.emails.send({
        from: 'TEA Admissions <admissions@theexecutionacademy.com>',
        to: [to],
        subject: subject,
        html: html,
      });
      console.log('Email sent via Resend:', data);
      return data;
    } catch (error) {
      console.error('Failed to send email via Resend:', error);
    }
  }
  
  // Mock fallback
  console.log(`[MOCK EMAIL SENT]
To: ${to}
Subject: ${subject}
Body: HTML content logged to console.
`);
  return { id: 'mock-email-id-' + Math.random().toString(36).substring(2, 9) };
}