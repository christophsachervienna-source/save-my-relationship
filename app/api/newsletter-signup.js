import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email is required" });
  }

  try {
    // Welcome email to subscriber FIRST (most important)
    const { error: userErr } = await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      replyTo: NOTIFY_EMAIL,
      to: email,
      subject: "Willkommen — dein erster Beziehungsimpuls kommt am Montag",
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Schön, dass du dabei bist!</h1>
          </div>
          <div style="padding: 40px 30px; background: #FAFAF7;">
            <p style="font-size: 16px; line-height: 1.6;">
              Ab jetzt bekommst du jeden Montag einen konkreten Impuls für deine
              Beziehung — kein Blabla, sondern etwas, das du sofort umsetzen kannst.
            </p>
            <p style="font-size: 16px; line-height: 1.6;">
              In der Zwischenzeit: Wenn du gerade in einer schwierigen Situation
              steckst, mach das kostenlose
              <a href="https://${process.env.DOMAIN || "diebeziehungretten.de"}/assessment"
                 style="color: #C5A572; text-decoration: underline;">Beziehungs-Assessment</a>
              — es dauert nur 3 Minuten.
            </p>
            <p style="font-size: 16px; line-height: 1.6; color: #666;">
              Bis Montag,<br />Christoph
            </p>
          </div>
          <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
            <p>Die Beziehung retten — mit Christoph Sacher</p>
          </div>
        </div>
      `,
    });
    if (userErr) console.error("Newsletter welcome email failed:", userErr);

    // Notify Christoph about new subscriber
    if (NOTIFY_EMAIL) {
      const { error: notifyErr } = await resend.emails.send({
        from: `Newsletter Bot <${FROM_EMAIL}>`,
        to: NOTIFY_EMAIL,
        subject: `Neuer Newsletter-Abonnent: ${email}`,
        html: `
          <h2>Neuer Newsletter-Abonnent</h2>
          <p><strong>E-Mail:</strong> ${email}</p>
          <p><strong>Zeitpunkt:</strong> ${new Date().toLocaleString("de-AT", { timeZone: "Europe/Vienna" })}</p>
        `,
      });
      if (notifyErr) console.error("Newsletter notify failed:", notifyErr);
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Newsletter signup failed:", err);
    res.status(500).json({ error: "Failed to process signup" });
  }
}
