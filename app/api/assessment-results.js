import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email, totalScore, categoryScores, zone } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const zoneMessages = {
    Kritisch: {
      headline: "Deine Beziehung steht auf der Kippe.",
      body: "Ohne Veränderung wird sich die Situation in den nächsten Wochen weiter verschärfen. Aber du bist hier — das zeigt, dass du bereit bist. Jetzt zählt jeder Tag.",
      color: "#DC2626",
    },
    Angespannt: {
      headline: "Es gibt ernste Risse — aber die Grundlage ist noch da.",
      body: "Die Probleme werden sich ohne aktives Handeln nicht von alleine lösen. Du brauchst jetzt einen klaren nächsten Schritt.",
      color: "#D97706",
    },
    "Ausbaufähig": {
      headline: "Eure Beziehung hat Potenzial.",
      body: "Du hast es früh erkannt. Das ist deine Chance. Viele warten, bis es zu spät ist. Du nicht.",
      color: "#2563EB",
    },
    Stark: {
      headline: "Ihr seid auf einem guten Weg!",
      body: "Eure Beziehung zeigt Stärke. Ein Coaching kann euch helfen, das Level zu halten und weiter zu wachsen.",
      color: "#16A34A",
    },
  };

  const zoneInfo = zoneMessages[zone] || zoneMessages.Angespannt;
  const DOMAIN = process.env.DOMAIN || "diebeziehungretten.de";

  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
      <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
        <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Dein Ergebnis</p>
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">Beziehungs-Assessment</h1>
      </div>

      <div style="padding: 40px 30px; background: #FAFAF7;">
        <div style="text-align: center; margin-bottom: 30px;">
          <div style="display: inline-block; width: 100px; height: 100px; line-height: 100px; border-radius: 50%; background: linear-gradient(135deg, #C5A572, #D4B896); color: white; font-size: 32px; font-weight: bold;">
            ${totalScore}%
          </div>
          <h2 style="font-size: 24px; margin: 15px 0 5px; color: ${zoneInfo.color};">${zone}</h2>
        </div>

        <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 15px; border-left: 4px solid #7C6DC0;">
          <strong>Kommunikation:</strong> ${categoryScores.communication}%
        </div>
        <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 15px; border-left: 4px solid #C5A572;">
          <strong>Nähe &amp; Intimität:</strong> ${categoryScores.intimacy}%
        </div>
        <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 30px; border-left: 4px solid #5B8C5A;">
          <strong>Vertrauen &amp; Sicherheit:</strong> ${categoryScores.trust}%
        </div>

        <div style="background: #2C2C2C; border-radius: 12px; padding: 30px; text-align: center; color: white;">
          <h3 style="font-size: 20px; margin: 0 0 10px;">${zoneInfo.headline}</h3>
          <p style="color: #aaa; line-height: 1.6; margin: 0 0 20px;">${zoneInfo.body}</p>
          <a href="https://${DOMAIN}/booking${zone === "Kritisch" ? "?urgency=critical" : ""}"
             style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
            Kostenloses Erstgespräch buchen
          </a>
        </div>
      </div>

      <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
        <p>Die Beziehung retten — mit Christoph Sacher</p>
        <p>${DOMAIN}</p>
      </div>
    </div>
  `;

  try {
    // Send results to user
    await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      to: email,
      subject: `Dein Beziehungs-Assessment Ergebnis: ${zone} (${totalScore}%)`,
      html,
    });

    // Notify Christoph about new lead
    if (NOTIFY_EMAIL) {
      await resend.emails.send({
        from: `Assessment Bot <${FROM_EMAIL}>`,
        to: NOTIFY_EMAIL,
        subject: `Neues Assessment: ${zone} (${totalScore}%) — ${email}`,
        html: `
          <h2>Neues Assessment abgeschlossen</h2>
          <p><strong>E-Mail:</strong> ${email}</p>
          <p><strong>Ergebnis:</strong> ${zone} (${totalScore}%)</p>
          <p><strong>Kommunikation:</strong> ${categoryScores.communication}%</p>
          <p><strong>Nähe &amp; Intimität:</strong> ${categoryScores.intimacy}%</p>
          <p><strong>Vertrauen &amp; Sicherheit:</strong> ${categoryScores.trust}%</p>
        `,
      });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Email send failed:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
}
