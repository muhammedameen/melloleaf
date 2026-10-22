import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json({ error: 'Name must be at least 2 characters.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!message || message.trim().length < 20) {
      return NextResponse.json({ error: 'Message must be at least 20 characters.' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || 'hello@melloleaf.in';
    const fromEmail = process.env.FROM_EMAIL || 'noreply@melloleaf.in';

    if (!apiKey || apiKey === 'your_resend_api_key_here') {
      // Dev mode: log and return success
      console.log('Contact form submission (no API key):', { name, email, subject, message });
      return NextResponse.json({ success: true });
    }

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const notificationHtml = `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0B1E; color: #F5F3FF; padding: 32px; border-radius: 16px;">
        <h2 style="color: #C084FC; font-family: Nunito, sans-serif; margin-top: 0;">New Contact Message - MelloLeaf</h2>
        <div style="background: #111236; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
          <p style="margin: 0 0 8px; color: #9B8EC4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em;">From</p>
          <p style="margin: 0; font-size: 16px;">${name} &lt;${email}&gt;</p>
        </div>
        <div style="background: #111236; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
          <p style="margin: 0 0 8px; color: #9B8EC4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em;">Subject</p>
          <p style="margin: 0; font-size: 16px;">${subject || '(no subject)'}</p>
        </div>
        <div style="background: #111236; border-radius: 12px; padding: 20px;">
          <p style="margin: 0 0 8px; color: #9B8EC4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em;">Message</p>
          <p style="margin: 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="color: #5B5280; font-size: 12px; margin-top: 24px; margin-bottom: 0;">Sent via melloleaf.in contact form</p>
      </div>
    `;

    const confirmationHtml = `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0B1E; color: #F5F3FF; padding: 32px; border-radius: 16px;">
        <h2 style="color: #C084FC; font-family: Nunito, sans-serif; margin-top: 0;">We got your message, ${name} 🌙</h2>
        <p style="color: #9B8EC4; line-height: 1.6;">Thanks for reaching out to MelloLeaf Wellness. We have received your message and will get back to you within 24 hours.</p>
        <p style="color: #9B8EC4; line-height: 1.6;">In the meantime, explore our sleep science resources:</p>
        <a href="https://melloleaf.in/sleep-science" style="display: inline-block; background: #C084FC; color: #0A0B1E; padding: 12px 24px; border-radius: 999px; text-decoration: none; font-family: Nunito, sans-serif; font-weight: 700; margin-top: 8px;">Explore Sleep Science →</a>
        <p style="color: #5B5280; font-size: 12px; margin-top: 32px; margin-bottom: 0;">The MelloLeaf Team · melloleaf.in</p>
      </div>
    `;

    await Promise.all([
      resend.emails.send({
        from: fromEmail,
        to: contactEmail,
        replyTo: email,
        subject: `New contact: ${subject || 'General'} from ${name}`,
        html: notificationHtml,
      }),
      resend.emails.send({
        from: fromEmail,
        to: email,
        subject: `We got your message, ${name} - MelloLeaf`,
        html: confirmationHtml,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
