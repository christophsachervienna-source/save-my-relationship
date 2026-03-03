import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const AUDIENCE_ID = (process.env.RESEND_AUDIENCE_ID || "").trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email } = req.body;

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email is required" });
  }

  const DOMAIN = process.env.DOMAIN || "diebeziehungretten.de";
  const errors = [];

  // Step 1: CRITICAL — Save contact to audience (lead capture, never lose this)
  if (AUDIENCE_ID) {
    try {
      await resend.contacts.create({
        audienceId: AUDIENCE_ID,
        email,
        firstName: "assessment-started",
        unsubscribed: false,
      });
    } catch (contactErr) {
      errors.push(`Contact create: ${contactErr.message}`);
    }
  }

  // Step 2: Send confirmation email to USER FIRST (most important)
  try {
    const { error } = await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      replyTo: NOTIFY_EMAIL,
      to: email,
      subject: "Dein Assessment läuft — gleich hast du dein Ergebnis",
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
            <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Beziehungsanalyse</p>
            <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Du bist auf dem richtigen Weg</h1>
          </div>

          <div style="padding: 40px 30px; background: #FAFAF7;">
            <p style="font-size: 16px; line-height: 1.6;">
              Schön, dass du die Beziehungsanalyse machst — das zeigt echte Stärke.
            </p>
            <p style="font-size: 16px; line-height: 1.6;">
              Schließe die letzten Fragen ab, um dein persönliches Ergebnis mit konkreten
              Empfehlungen zu erhalten. Es dauert nur noch 2 Minuten.
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://${DOMAIN}/assessment"
                 style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
                Assessment fortsetzen
              </a>
            </div>
            <p style="font-size: 16px; line-height: 1.6; color: #666;">
              Bis gleich,<br />Christoph
            </p>
          </div>

          <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
            <p>Die Beziehung retten — mit Christoph Sacher</p>
            <p>${DOMAIN}</p>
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
        from: `Assessment Bot <${FROM_EMAIL}>`,
        to: NOTIFY_EMAIL,
        subject: `Neuer Assessment-Lead: ${email} (gestartet, noch nicht abgeschlossen)`,
        html: `
          <h2>Neuer Assessment-Lead</h2>
          <p><strong>E-Mail:</strong> ${email}</p>
          <p><strong>Status:</strong> Assessment gestartet, noch nicht abgeschlossen</p>
          <p><strong>Zeitpunkt:</strong> ${new Date().toLocaleString("de-AT", { timeZone: "Europe/Vienna" })}</p>
        `,
      });
      if (error) errors.push(`Notify: ${error.message}`);
    } catch (notifyErr) {
      errors.push(`Notify: ${notifyErr.message}`);
    }
  }

  // Always return success to frontend — the lead is saved even if emails fail
  if (errors.length) {
    console.error("Email capture partial errors:", errors);
  }
  res.json({ success: true });
}
