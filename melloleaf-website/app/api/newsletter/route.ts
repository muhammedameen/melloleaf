import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email } = body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    const fromEmail = process.env.FROM_EMAIL || 'noreply@melloleaf.in';

    if (!apiKey || apiKey === 'your_resend_api_key_here') {
      console.log('Newsletter signup (no API key):', { name, email });
      return NextResponse.json({ success: true });
    }

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const tasks: Promise<unknown>[] = [];

    if (audienceId && audienceId !== 'your_audience_id_here') {
      tasks.push(
        resend.contacts.create({
          email,
          firstName: name || undefined,
          audienceId,
        })
      );
    }

    const welcomeHtml = `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0B1E; color: #F5F3FF; padding: 32px; border-radius: 16px;">
        <h2 style="color: #C084FC; font-family: Nunito, sans-serif; margin-top: 0;">Welcome to MelloLeaf 🌙</h2>
        <p style="color: #9B8EC4; line-height: 1.6;">Hi${name ? ' ' + name : ''},</p>
        <p style="color: #9B8EC4; line-height: 1.6;">You are now subscribed to weekly sleep tips from MelloLeaf Wellness. Every week we send science-backed sleep tips, ingredient guides, and wellness insights directly to your inbox. No spam. Ever.</p>
        <p style="color: #9B8EC4; line-height: 1.6;">Your first tip arrives next week. Until then, explore our sleep science:</p>
        <a href="https://melloleaf.in/sleep-science" style="display: inline-block; background: #C084FC; color: #0A0B1E; padding: 12px 24px; border-radius: 999px; text-decoration: none; font-family: Nunito, sans-serif; font-weight: 700; margin-top: 8px;">Explore Sleep Science →</a>
        <p style="color: #5B5280; font-size: 12px; margin-top: 32px; margin-bottom: 0;">Sleep well, The MelloLeaf Team · melloleaf.in</p>
      </div>
    `;

    tasks.push(
      resend.emails.send({
        from: fromEmail,
        to: email,
        subject: 'Welcome to MelloLeaf sleep tips ✨',
        html: welcomeHtml,
      })
    );

    await Promise.all(tasks);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Newsletter signup error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
