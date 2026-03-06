import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const AUDIENCE_ID = (process.env.RESEND_AUDIENCE_ID || "").trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const timeLabels = {
  asap: "As soon as possible",
  "this-week": "This week",
  "next-week": "Next week",
  morning: "Morning (9am-12pm)",
  afternoon: "Afternoon (12-5pm)",
  evening: "Evening (5-8pm)",
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, preferredTime, message, urgent } = req.body;

  if (!name || !email || !preferredTime) {
    return res.status(400).json({ error: "Name, email, and preferred time are required" });
  }

  const urgentTag = urgent ? "\ud83d\udd34 URGENT \u2014 " : "";
  const timeLabel = timeLabels[preferredTime] || preferredTime;
  const errors = [];

  // Step 1: CRITICAL — Save booking lead to audience
  if (AUDIENCE_ID) {
    try {
      await resend.contacts.create({
        audienceId: AUDIENCE_ID,
        email,
        firstName: `booking-${urgent ? "urgent" : "normal"}`,
        lastName: name,
        unsubscribed: false,
      });
    } catch (contactErr) {
      errors.push(`Contact save: ${contactErr.message}`);
    }
  }

  // Step 2: Confirmation to USER FIRST (most important)
  try {
    const { error } = await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      replyTo: NOTIFY_EMAIL,
      to: email,
      subject: "Your consultation request has been received",
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Thank you for reaching out, ${name.split(" ")[0]}!</h1>
          </div>
          <div style="padding: 40px 30px; background: #FAFAF7;">
            <p style="font-size: 16px; line-height: 1.6;">
              I've received your request and will get back to you ${urgent ? "as quickly as possible" : "shortly"}
              to find a suitable time for our 15-minute initial consultation.
            </p>
            <p style="font-size: 16px; line-height: 1.6;">
              <strong>Your preferred time:</strong> ${timeLabel}
            </p>
            <p style="font-size: 16px; line-height: 1.6; color: #666;">
              Talk soon,<br />Christoph
            </p>
          </div>
          <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
            <p>Save My Relationship — with Christoph Sacher</p>
          </div>
        </div>
      `,
    });
    if (error) errors.push(`User email: ${error.message}`);
  } catch (userEmailErr) {
    errors.push(`User email: ${userEmailErr.message}`);
  }

  // Rate limit: Resend allows 2 requests/second — wait before 3rd call
  await sleep(1000);

  // Step 3: Notify Christoph (lower priority than user email)
  if (NOTIFY_EMAIL) {
    try {
      const { error } = await resend.emails.send({
        from: `Booking Bot <${FROM_EMAIL}>`,
        to: NOTIFY_EMAIL,
        subject: `${urgentTag}New consultation request: ${name}`,
        html: `
          <h2>${urgentTag}New Consultation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone:</strong> ${phone || "\u2014"}</p>
          <p><strong>Preferred time:</strong> ${timeLabel}</p>
          <p><strong>Message:</strong> ${message || "\u2014"}</p>
          ${urgent ? '<p style="color: red; font-weight: bold;">\u26a0\ufe0f This person scored "Critical" on the assessment. Quick response recommended.</p>' : ""}
        `,
      });
      if (error) errors.push(`Notify: ${error.message}`);
    } catch (notifyErr) {
      errors.push(`Notify: ${notifyErr.message}`);
    }
  }

  // Always return success — lead is saved even if some emails fail
  if (errors.length) {
    console.error("Booking partial errors:", errors);
  }
  res.json({ success: true });
}
