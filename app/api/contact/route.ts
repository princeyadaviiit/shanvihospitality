import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email/sendEmail';
import { validateContactForm } from '@/lib/utils/validation';

export async function POST(request: Request) {
  try {
    const formData = await request.json();

    // Validate data
    const errors = validateContactForm(formData);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: 'Validation failed', errors },
        { status: 400 }
      );
    }

    // Send email
    await sendEmail({
      to: 'enquiry@shanvihospitality.in',
      subject: `New Inquiry: ${formData.destination}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px">
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee">Name</td><td style="padding:8px;border-bottom:1px solid #eee">${formData.name}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee">Email</td><td style="padding:8px;border-bottom:1px solid #eee">${formData.email}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee">Phone</td><td style="padding:8px;border-bottom:1px solid #eee">${formData.phone}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee">Destination</td><td style="padding:8px;border-bottom:1px solid #eee">${formData.destination}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee">Travel Dates</td><td style="padding:8px;border-bottom:1px solid #eee">${formData.travel_dates || 'Not specified'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee">Message</td><td style="padding:8px;border-bottom:1px solid #eee">${formData.message || 'No message'}</td></tr>
        </table>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
