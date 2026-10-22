import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL || 'noreply@melloleaf.in';

    if (!apiKey || apiKey === 'your_resend_api_key_here') {
      console.log('Launch notify signup (no API key):', { email });
      return NextResponse.json({ success: true });
    }

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const confirmHtml = `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0B1E; color: #F5F3FF; padding: 32px; border-radius: 16px;">
        <h2 style="color: #C084FC; font-family: Nunito, sans-serif; margin-top: 0;">You are on the Melly launch list 🌙</h2>
        <p style="color: #9B8EC4; line-height: 1.6;">Hi there,</p>
        <p style="color: #9B8EC4; line-height: 1.6;">You are on the list. When Melly launches on Amazon, Flipkart, Blinkit, Zepto, and Swiggy, you will be the first to know - along with an exclusive early-bird discount.</p>
        <p style="color: #9B8EC4; line-height: 1.6;">In the meantime, learn more about what is in every Melly:</p>
        <a href="https://melloleaf.in/ingredients" style="display: inline-block; background: #C084FC; color: #0A0B1E; padding: 12px 24px; border-radius: 999px; text-decoration: none; font-family: Nunito, sans-serif; font-weight: 700; margin-top: 8px;">Explore Ingredients →</a>
        <p style="color: #5B5280; font-size: 12px; margin-top: 32px; margin-bottom: 0;">Sleep well, The MelloLeaf Team · melloleaf.in</p>
      </div>
    `;

    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'You are on the Melly launch list 🌙',
      html: confirmHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Notify signup error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
