/**
 * Email Sending Utility
 *
 * Handles sending emails via Resend or falls back gracefully.
 * Requires RESEND_API_KEY environment variable for production use.
 */

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // In development, log the email instead of sending
    console.log('=== EMAIL (No RESEND_API_KEY configured) ===');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('HTML:', html);
    console.log('===========================================');
    return;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: 'noreply@shanvihospitality.in',
        to,
        subject,
        html,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Email sending failed:', error);
      throw new Error(`Email sending failed: ${error}`);
    }
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
}
