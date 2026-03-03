import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const AUDIENCE_ID = (process.env.RESEND_AUDIENCE_ID || "").trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const timeLabels = {
  asap: "So bald wie möglich",
  "this-week": "Diese Woche",
  "next-week": "Nächste Woche",
  morning: "Morgens (9-12 Uhr)",
  afternoon: "Nachmittags (12-17 Uhr)",
  evening: "Abends (17-20 Uhr)",
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, preferredTime, message, urgent } = req.body;

  if (!name || !email || !preferredTime) {
    return res.status(400).json({ error: "Name, email, and preferred time are required" });
  }

  const urgentTag = urgent ? "\ud83d\udd34 DRINGEND \u2014 " : "";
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
      subject: "Deine Gesprächsanfrage ist eingegangen",
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Danke für deine Anfrage, ${name.split(" ")[0]}!</h1>
          </div>
          <div style="padding: 40px 30px; background: #FAFAF7;">
            <p style="font-size: 16px; line-height: 1.6;">
              Ich habe deine Anfrage erhalten und melde mich ${urgent ? "so schnell wie möglich" : "in Kürze"} bei dir,
              um einen passenden Termin für unser 15-minütiges Erstgespräch zu finden.
            </p>
            <p style="font-size: 16px; line-height: 1.6;">
              <strong>Dein Wunschtermin:</strong> ${timeLabel}
            </p>
            <p style="font-size: 16px; line-height: 1.6; color: #666;">
              Bis bald,<br />Christoph
            </p>
          </div>
          <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
            <p>Die Beziehung retten — mit Christoph Sacher</p>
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
        subject: `${urgentTag}Neue Gesprächsanfrage: ${name}`,
        html: `
          <h2>${urgentTag}Neue Gesprächsanfrage</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>E-Mail:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Telefon:</strong> ${phone || "\u2014"}</p>
          <p><strong>Wunschtermin:</strong> ${timeLabel}</p>
          <p><strong>Nachricht:</strong> ${message || "\u2014"}</p>
          ${urgent ? '<p style="color: red; font-weight: bold;">\u26a0\ufe0f Diese Person hat im Assessment "Kritisch" erzielt. Schnelle Reaktion empfohlen.</p>' : ""}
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
