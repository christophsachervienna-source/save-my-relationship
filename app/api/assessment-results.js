import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const AUDIENCE_ID = (process.env.RESEND_AUDIENCE_ID || "").trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const categoryLabels = {
  communication: { label: "Kommunikation", color: "#7C6DC0" },
  intimacy: { label: "Nähe & Intimität", color: "#C5A572" },
  trust: { label: "Vertrauen & Sicherheit", color: "#5B8C5A" },
};

function renderDetailedAnswersHtml(detailedAnswers) {
  if (!detailedAnswers || !detailedAnswers.length) return "";

  const grouped = {};
  for (const a of detailedAnswers) {
    if (!grouped[a.category]) grouped[a.category] = [];
    grouped[a.category].push(a);
  }

  let html = `<div style="margin-top: 30px;">
    <h3 style="font-size: 18px; margin: 0 0 15px; color: #1a1a1a;">Deine Antworten im Detail</h3>`;

  for (const [cat, answers] of Object.entries(grouped)) {
    const info = categoryLabels[cat] || { label: cat, color: "#999" };
    html += `
      <div style="margin-bottom: 20px;">
        <h4 style="font-size: 15px; color: ${info.color}; margin: 0 0 10px; border-bottom: 2px solid ${info.color}; padding-bottom: 6px;">${info.label}</h4>`;

    for (const a of answers) {
      const dots = "●".repeat(a.score) + "○".repeat(a.maxScore - a.score);
      html += `
        <div style="background: white; border-radius: 8px; padding: 14px 16px; margin-bottom: 8px;">
          <p style="font-size: 14px; margin: 0 0 4px; color: #1a1a1a;"><strong>${a.questionText}</strong></p>
          <p style="font-size: 14px; margin: 0; color: #555;">${a.selectedLabel} <span style="color: ${info.color}; margin-left: 8px;">${dots}</span></p>
        </div>`;
    }

    html += `</div>`;
  }

  html += `</div>`;
  return html;
}

function renderNotificationAnswersHtml(detailedAnswers) {
  if (!detailedAnswers || !detailedAnswers.length) return "";

  let html = `<h3>Antworten im Detail</h3><table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
    <tr><th>Frage</th><th>Antwort</th><th>Punkte</th></tr>`;

  for (const a of detailedAnswers) {
    const info = categoryLabels[a.category] || { label: a.category };
    html += `<tr>
      <td><strong>[${info.label}]</strong> ${a.questionText}</td>
      <td>${a.selectedLabel}</td>
      <td>${a.score}/${a.maxScore}</td>
    </tr>`;
  }

  html += `</table>`;
  return html;
}

function scheduleDate(daysFromNow, hour = 9) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function followUpEmail1(zone, totalScore, DOMAIN) {
  const isUrgent = zone === "Kritisch" || zone === "Angespannt";
  return {
    subject: "Was die meisten in deiner Situation falsch machen",
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
          <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Die Beziehung retten</p>
          <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Der Fehler, den fast alle machen</h1>
        </div>

        <div style="padding: 40px 30px; background: #FAFAF7;">
          <p style="font-size: 16px; line-height: 1.7;">Hallo,</p>
          <p style="font-size: 16px; line-height: 1.7;">
            gestern hast du dein Beziehungs-Assessment gemacht. Dein Ergebnis: <strong>${zone} (${totalScore}%)</strong>.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            Ich möchte ehrlich mit dir sein: <strong>Die meisten Menschen in deiner Situation machen einen entscheidenden Fehler.</strong>
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            Sie versuchen, ihren Partner zu überzeugen. Mehr reden. Mehr erklären. Mehr beweisen, dass sie sich ändern. Aber das erzeugt Druck — und Druck erzeugt Gegendruck.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            ${isUrgent
              ? "Bei deinem Ergebnis ist das besonders gefährlich, weil die Beziehung bereits unter starkem Druck steht. Jeder weitere Tag ohne klare Strategie kann die Distanz vergrößern."
              : "Auch wenn eure Basis noch da ist — dieser Fehler kann die Distanz langsam, aber stetig vergrößern."
            }
          </p>

          <div style="background: white; border-left: 4px solid #C5A572; padding: 20px; border-radius: 0 8px 8px 0; margin: 25px 0;">
            <p style="font-size: 16px; line-height: 1.7; margin: 0; font-style: italic;">
              <strong>Was stattdessen hilft:</strong> Hör auf zu drängen. Gib Raum. Nicht aus Gleichgültigkeit — sondern aus Stärke. Das klingt paradox, aber genau das verändert die Dynamik.
            </p>
          </div>

          <p style="font-size: 16px; line-height: 1.7;">
            In einem kostenlosen Erstgespräch zeige ich dir, wie du das in deiner konkreten Situation umsetzt — Schritt für Schritt.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://${DOMAIN}/booking"
               style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Kostenloses Erstgespräch buchen
            </a>
          </div>

          <p style="font-size: 16px; line-height: 1.7; color: #666;">
            Bis bald,<br />Christoph
          </p>
        </div>

        <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
          <p>Die Beziehung retten — mit Christoph Sacher</p>
          <p>${DOMAIN}</p>
        </div>
      </div>
    `,
  };
}

function followUpEmail2(zone, DOMAIN) {
  return {
    subject: "Von der Trennung zurück zur Nähe — wie Marco es geschafft hat",
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
          <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Klienten-Geschichte</p>
          <h1 style="color: #ffffff; font-size: 24px; margin: 0;">„Ich dachte, es ist vorbei."</h1>
        </div>

        <div style="padding: 40px 30px; background: #FAFAF7;">
          <p style="font-size: 16px; line-height: 1.7;">Hallo,</p>
          <p style="font-size: 16px; line-height: 1.7;">
            ich möchte dir heute eine Geschichte erzählen. Von einem Mann, der vor ein paar Monaten genau da stand, wo du vielleicht gerade stehst.
          </p>

          <div style="background: white; border-radius: 12px; padding: 25px; margin: 25px 0; border: 1px solid #eee;">
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 12px;">
              <strong>Marco (38)</strong> kam zu mir, als seine Frau bereits die Koffer gepackt hatte. „Sie sagt, sie fühlt nichts mehr", hat er mir geschrieben. Er war verzweifelt.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 12px;">
              In den ersten Wochen haben wir <strong>nicht</strong> an der Beziehung gearbeitet — sondern an ihm. An seiner Reaktion auf den Schmerz. An seiner Kommunikation. An seinem Selbstwert.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 12px;">
              Das Ergebnis? Seine Frau hat die Koffer wieder ausgepackt. Nicht weil er sie überredet hat — sondern weil er sich verändert hat. Und sie hat es gespürt.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0; font-style: italic; color: #666;">
              „Christoph hat mir gezeigt, dass ich nicht meine Frau retten muss — sondern zuerst mich selbst." — Marco
            </p>
          </div>

          <p style="font-size: 16px; line-height: 1.7;">
            Marcos Geschichte ist kein Einzelfall. Aber sie ist auch kein Zufall. Es braucht den Mut, sich Hilfe zu holen — und den richtigen Zeitpunkt.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            <strong>Dein Assessment hat gezeigt: ${zone}.</strong> Das heißt, jetzt ist der richtige Zeitpunkt.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://${DOMAIN}/booking"
               style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Kostenloses Erstgespräch buchen
            </a>
          </div>

          <p style="font-size: 16px; line-height: 1.7; color: #666;">
            Ich freue mich auf dich,<br />Christoph
          </p>
        </div>

        <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
          <p>Die Beziehung retten — mit Christoph Sacher</p>
          <p>${DOMAIN}</p>
        </div>
      </div>
    `,
  };
}

function followUpEmail3(zone, totalScore, DOMAIN) {
  return {
    subject: "Letzte Frage: Willst du, dass sich etwas ändert?",
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
          <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Eine ehrliche Frage</p>
          <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Willst du, dass sich etwas ändert?</h1>
        </div>

        <div style="padding: 40px 30px; background: #FAFAF7;">
          <p style="font-size: 16px; line-height: 1.7;">Hallo,</p>
          <p style="font-size: 16px; line-height: 1.7;">
            vor 5 Tagen hast du dein Beziehungs-Assessment gemacht. Dein Ergebnis war <strong>${zone} (${totalScore}%)</strong>.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            Seitdem ist etwas Zeit vergangen. Und ich möchte dir eine ehrliche Frage stellen:
          </p>

          <div style="background: #2C2C2C; border-radius: 12px; padding: 30px; margin: 25px 0; text-align: center;">
            <p style="color: #ffffff; font-size: 20px; line-height: 1.5; margin: 0; font-weight: bold;">
              Hat sich seit dem Assessment<br />etwas in deiner Beziehung verändert?
            </p>
          </div>

          <p style="font-size: 16px; line-height: 1.7;">
            Wenn die Antwort „Nein" ist — dann wird es auch in den nächsten Wochen nicht besser. Nicht von alleine. Das ist keine Kritik. Das ist die Realität, die ich bei hunderten Paaren gesehen habe.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            <strong>Die gute Nachricht:</strong> Du musst nicht alles alleine lösen. Ein einziges Gespräch kann reichen, um Klarheit zu bekommen — über deine Situation, deine Optionen, und deinen nächsten Schritt.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            Das Erstgespräch ist kostenlos, dauert ca. 20 Minuten und ist komplett unverbindlich. Kein Verkaufsgespräch. Nur du, ich, und deine Situation.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://${DOMAIN}/booking"
               style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Jetzt Erstgespräch buchen
            </a>
            <p style="font-size: 13px; color: #999; margin-top: 10px;">Kostenlos · 20 min · Unverbindlich</p>
          </div>

          <p style="font-size: 16px; line-height: 1.7; color: #666;">
            Alles Gute für dich und deine Beziehung,<br />Christoph
          </p>

          <p style="font-size: 13px; line-height: 1.6; color: #999; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
            P.S. Falls du gerade keine Hilfe brauchst — kein Problem. Ich wünsche dir von Herzen, dass es euch gut geht. Diese E-Mail ist die letzte automatische Nachricht von mir.
          </p>
        </div>

        <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
          <p>Die Beziehung retten — mit Christoph Sacher</p>
          <p>${DOMAIN}</p>
        </div>
      </div>
    `,
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email, totalScore, categoryScores, zone, detailedAnswers } = req.body;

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
    "Wackelig": {
      headline: "Eure Beziehung hat Potenzial.",
      body: "Du hast es früh erkannt. Das ist deine Chance. Viele warten, bis es zu spät ist. Du nicht.",
      color: "#2563EB",
    },
    Stabil: {
      headline: "Gute Grundlage — aber bleibt nicht stehen.",
      body: "Eure Beziehung zeigt Stärke. Ein Coaching kann euch helfen, das Level zu halten und weiter zu wachsen.",
      color: "#16A34A",
    },
  };

  const zoneInfo = zoneMessages[zone] || zoneMessages.Angespannt;
  const DOMAIN = process.env.DOMAIN || "diebeziehungretten.de";
  const detailedHtml = renderDetailedAnswersHtml(detailedAnswers);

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

        ${detailedHtml}

        <div style="background: #2C2C2C; border-radius: 12px; padding: 30px; text-align: center; color: white; margin-top: 30px;">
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

  const errors = [];

  // Step 1: CRITICAL — Update contact with assessment data (never lose this)
  // + Send results to user (most important email — prioritize within rate limit)
  if (AUDIENCE_ID) {
    try {
      await resend.contacts.create({
        audienceId: AUDIENCE_ID,
        email,
        firstName: `${zone} (${totalScore}%)`,
        unsubscribed: false,
      });
    } catch (contactErr) {
      errors.push(`Contact save: ${contactErr.message}`);
    }
  }

  // Step 2: Send results to USER FIRST (most important — prioritize over notification)
  try {
    const { error } = await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      replyTo: NOTIFY_EMAIL,
      to: email,
      subject: `Dein Beziehungs-Assessment Ergebnis: ${zone} (${totalScore}%)`,
      html,
    });
    if (error) errors.push(`User results email: ${error.message}`);
  } catch (userEmailErr) {
    errors.push(`User results email: ${userEmailErr.message}`);
  }

  // Rate limit: Resend allows 2 requests/second — wait before next batch
  await sleep(1000);

  // Step 3: Notify Christoph
  if (NOTIFY_EMAIL) {
    try {
      const notificationAnswersHtml = renderNotificationAnswersHtml(detailedAnswers);
      const { error } = await resend.emails.send({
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
          ${notificationAnswersHtml}
        `,
      });
      if (error) errors.push(`Notify: ${error.message}`);
    } catch (notifyErr) {
      errors.push(`Notify: ${notifyErr.message}`);
    }
  }

  // Step 4: Schedule follow-up emails (with rate limit pauses)
  try {
    const e1 = followUpEmail1(zone, totalScore, DOMAIN);
    const e2 = followUpEmail2(zone, DOMAIN);
    const e3 = followUpEmail3(zone, totalScore, DOMAIN);

    // Send follow-up 1 (2nd call this second, after notify)
    const { error: err1 } = await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      replyTo: NOTIFY_EMAIL,
      to: email,
      subject: e1.subject,
      html: e1.html,
      scheduledAt: scheduleDate(1, 9),
    });
    if (err1) errors.push(`Follow-up 1: ${err1.message}`);

    await sleep(1000);

    // Send follow-ups 2 and 3 (2 calls in next second)
    const [r2, r3] = await Promise.allSettled([
      resend.emails.send({
        from: `Christoph Sacher <${FROM_EMAIL}>`,
        replyTo: NOTIFY_EMAIL,
        to: email,
        subject: e2.subject,
        html: e2.html,
        scheduledAt: scheduleDate(3, 9),
      }),
      resend.emails.send({
        from: `Christoph Sacher <${FROM_EMAIL}>`,
        replyTo: NOTIFY_EMAIL,
        to: email,
        subject: e3.subject,
        html: e3.html,
        scheduledAt: scheduleDate(5, 9),
      }),
    ]);
    if (r2.status === "fulfilled" && r2.value.error) errors.push(`Follow-up 2: ${r2.value.error.message}`);
    if (r3.status === "fulfilled" && r3.value.error) errors.push(`Follow-up 3: ${r3.value.error.message}`);
  } catch (scheduleErr) {
    errors.push(`Follow-ups: ${scheduleErr.message}`);
  }

  // Always return success — lead is saved even if some emails fail
  if (errors.length) {
    console.error("Assessment results partial errors:", errors);
  }
  res.json({ success: true });
}
