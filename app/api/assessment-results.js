import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL;
const AUDIENCE_ID = (process.env.RESEND_AUDIENCE_ID || "").trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const categoryLabels = {
  communication: { label: "Communication", color: "#7C6DC0" },
  intimacy: { label: "Closeness & Intimacy", color: "#C5A572" },
  trust: { label: "Trust & Security", color: "#5B8C5A" },
};

function renderDetailedAnswersHtml(detailedAnswers) {
  if (!detailedAnswers || !detailedAnswers.length) return "";

  const grouped = {};
  for (const a of detailedAnswers) {
    if (!grouped[a.category]) grouped[a.category] = [];
    grouped[a.category].push(a);
  }

  let html = `<div style="margin-top: 30px;">
    <h3 style="font-size: 18px; margin: 0 0 15px; color: #1a1a1a;">Your Answers in Detail</h3>`;

  for (const [cat, answers] of Object.entries(grouped)) {
    const info = categoryLabels[cat] || { label: cat, color: "#999" };
    html += `
      <div style="margin-bottom: 20px;">
        <h4 style="font-size: 15px; color: ${info.color}; margin: 0 0 10px; border-bottom: 2px solid ${info.color}; padding-bottom: 6px;">${info.label}</h4>`;

    for (const a of answers) {
      const dots = "\u25CF".repeat(a.score) + "\u25CB".repeat(a.maxScore - a.score);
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

  let html = `<h3>Answers in Detail</h3><table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
    <tr><th>Question</th><th>Answer</th><th>Score</th></tr>`;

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
  const isUrgent = zone === "Critical" || zone === "Strained";
  return {
    subject: "What most people in your situation get wrong",
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
          <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Save My Relationship</p>
          <h1 style="color: #ffffff; font-size: 24px; margin: 0;">The mistake almost everyone makes</h1>
        </div>

        <div style="padding: 40px 30px; background: #FAFAF7;">
          <p style="font-size: 16px; line-height: 1.7;">Hi there,</p>
          <p style="font-size: 16px; line-height: 1.7;">
            Yesterday you completed your Relationship Assessment. Your result: <strong>${zone} (${totalScore}%)</strong>.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            I want to be honest with you: <strong>Most people in your situation make one critical mistake.</strong>
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            They try to convince their partner. More talking. More explaining. More proving that they'll change. But that creates pressure — and pressure creates resistance.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            ${isUrgent
              ? "With your result, this is especially dangerous because your relationship is already under significant strain. Every additional day without a clear strategy can increase the distance between you."
              : "Even though your foundation is still there — this mistake can slowly but steadily widen the gap between you."
            }
          </p>

          <div style="background: white; border-left: 4px solid #C5A572; padding: 20px; border-radius: 0 8px 8px 0; margin: 25px 0;">
            <p style="font-size: 16px; line-height: 1.7; margin: 0; font-style: italic;">
              <strong>What actually helps:</strong> Stop pushing. Give space. Not out of indifference — but out of strength. It sounds paradoxical, but that's exactly what shifts the dynamic.
            </p>
          </div>

          <p style="font-size: 16px; line-height: 1.7;">
            In a free consultation, I'll show you how to apply this to your specific situation — step by step.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://${DOMAIN}/booking"
               style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Book Free Consultation
            </a>
          </div>

          <p style="font-size: 16px; line-height: 1.7; color: #666;">
            Talk soon,<br />Christoph
          </p>
        </div>

        <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
          <p>Save My Relationship — with Christoph Sacher</p>
          <p>${DOMAIN}</p>
        </div>
      </div>
    `,
  };
}

function followUpEmail2(zone, DOMAIN) {
  return {
    subject: "From the brink of breakup back to closeness — how Marco did it",
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
          <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Client Story</p>
          <h1 style="color: #ffffff; font-size: 24px; margin: 0;">"I thought it was over."</h1>
        </div>

        <div style="padding: 40px 30px; background: #FAFAF7;">
          <p style="font-size: 16px; line-height: 1.7;">Hi there,</p>
          <p style="font-size: 16px; line-height: 1.7;">
            I want to share a story with you today. About a man who, a few months ago, was standing exactly where you might be right now.
          </p>

          <div style="background: white; border-radius: 12px; padding: 25px; margin: 25px 0; border: 1px solid #eee;">
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 12px;">
              <strong>Marco (38)</strong> came to me when his wife had already packed her bags. "She says she doesn't feel anything anymore," he wrote to me. He was desperate.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 12px;">
              In the first few weeks, we didn't work on the relationship — we worked on <strong>him</strong>. On how he reacted to the pain. On his communication. On his self-worth.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 12px;">
              The result? His wife unpacked her bags. Not because he talked her into it — but because he changed. And she could feel it.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0; font-style: italic; color: #666;">
              "Christoph showed me that I didn't need to save my wife — I needed to save myself first." — Marco
            </p>
          </div>

          <p style="font-size: 16px; line-height: 1.7;">
            Marco's story isn't an isolated case. But it's not a coincidence either. It takes the courage to seek help — and the right timing.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            <strong>Your assessment showed: ${zone}.</strong> That means now is the right time.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://${DOMAIN}/booking"
               style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Book Free Consultation
            </a>
          </div>

          <p style="font-size: 16px; line-height: 1.7; color: #666;">
            Looking forward to hearing from you,<br />Christoph
          </p>
        </div>

        <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
          <p>Save My Relationship — with Christoph Sacher</p>
          <p>${DOMAIN}</p>
        </div>
      </div>
    `,
  };
}

function followUpEmail3(zone, totalScore, DOMAIN) {
  return {
    subject: "Last question: Do you want things to change?",
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
        <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
          <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">An Honest Question</p>
          <h1 style="color: #ffffff; font-size: 24px; margin: 0;">Do you want things to change?</h1>
        </div>

        <div style="padding: 40px 30px; background: #FAFAF7;">
          <p style="font-size: 16px; line-height: 1.7;">Hi there,</p>
          <p style="font-size: 16px; line-height: 1.7;">
            5 days ago you took your Relationship Assessment. Your result was <strong>${zone} (${totalScore}%)</strong>.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            Some time has passed since then. And I want to ask you an honest question:
          </p>

          <div style="background: #2C2C2C; border-radius: 12px; padding: 30px; margin: 25px 0; text-align: center;">
            <p style="color: #ffffff; font-size: 20px; line-height: 1.5; margin: 0; font-weight: bold;">
              Has anything in your relationship<br />changed since the assessment?
            </p>
          </div>

          <p style="font-size: 16px; line-height: 1.7;">
            If the answer is "No" — then it won't get better in the coming weeks either. Not on its own. That's not criticism. That's the reality I've seen with hundreds of couples.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            <strong>The good news:</strong> You don't have to figure it all out alone. A single conversation can be enough to gain clarity — about your situation, your options, and your next step.
          </p>
          <p style="font-size: 16px; line-height: 1.7;">
            The initial consultation is free, takes about 20 minutes, and comes with zero obligation. No sales pitch. Just you, me, and your situation.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://${DOMAIN}/booking"
               style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Book Free Consultation Now
            </a>
            <p style="font-size: 13px; color: #999; margin-top: 10px;">Free · 20 min · No obligation</p>
          </div>

          <p style="font-size: 16px; line-height: 1.7; color: #666;">
            All the best for you and your relationship,<br />Christoph
          </p>

          <p style="font-size: 13px; line-height: 1.6; color: #999; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
            P.S. If you don't need help right now — no worries at all. I sincerely hope things are going well for you. This is the last automated email from me.
          </p>
        </div>

        <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
          <p>Save My Relationship — with Christoph Sacher</p>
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
    Critical: {
      headline: "Your relationship is at a tipping point.",
      body: "Without change, things will continue to deteriorate in the coming weeks. But you're here — that shows you're ready. Every day counts now.",
      color: "#DC2626",
    },
    Strained: {
      headline: "There are serious cracks — but the foundation is still there.",
      body: "These problems won't resolve themselves without active effort. You need a clear next step right now.",
      color: "#D97706",
    },
    Shaky: {
      headline: "Your relationship has potential.",
      body: "You caught it early. That's your advantage. Many people wait until it's too late. You didn't.",
      color: "#2563EB",
    },
    Stable: {
      headline: "Strong foundation — but don't stop here.",
      body: "Your relationship shows real strength. Coaching can help you maintain this level and continue to grow together.",
      color: "#16A34A",
    },
  };

  const zoneInfo = zoneMessages[zone] || zoneMessages.Strained;
  const DOMAIN = process.env.DOMAIN || "savemyrelationship.org";
  const detailedHtml = renderDetailedAnswersHtml(detailedAnswers);

  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
      <div style="background: #2C2C2C; padding: 40px 30px; text-align: center;">
        <p style="color: #C5A572; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin: 0 0 10px;">Your Results</p>
        <h1 style="color: #ffffff; font-size: 28px; margin: 0;">Relationship Assessment</h1>
      </div>

      <div style="padding: 40px 30px; background: #FAFAF7;">
        <div style="text-align: center; margin-bottom: 30px;">
          <div style="display: inline-block; width: 100px; height: 100px; line-height: 100px; border-radius: 50%; background: linear-gradient(135deg, #C5A572, #D4B896); color: white; font-size: 32px; font-weight: bold;">
            ${totalScore}%
          </div>
          <h2 style="font-size: 24px; margin: 15px 0 5px; color: ${zoneInfo.color};">${zone}</h2>
        </div>

        <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 15px; border-left: 4px solid #7C6DC0;">
          <strong>Communication:</strong> ${categoryScores.communication}%
        </div>
        <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 15px; border-left: 4px solid #C5A572;">
          <strong>Closeness &amp; Intimacy:</strong> ${categoryScores.intimacy}%
        </div>
        <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 30px; border-left: 4px solid #5B8C5A;">
          <strong>Trust &amp; Security:</strong> ${categoryScores.trust}%
        </div>

        ${detailedHtml}

        <div style="background: #2C2C2C; border-radius: 12px; padding: 30px; text-align: center; color: white; margin-top: 30px;">
          <h3 style="font-size: 20px; margin: 0 0 10px;">${zoneInfo.headline}</h3>
          <p style="color: #aaa; line-height: 1.6; margin: 0 0 20px;">${zoneInfo.body}</p>
          <a href="https://${DOMAIN}/booking${zone === "Critical" ? "?urgency=critical" : ""}"
             style="display: inline-block; background: linear-gradient(135deg, #C5A572, #D4B896); color: #1a1a1a; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold;">
            Book Free Consultation
          </a>
        </div>
      </div>

      <div style="padding: 20px 30px; text-align: center; color: #999; font-size: 12px;">
        <p>Save My Relationship — with Christoph Sacher</p>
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
      subject: `Your Relationship Assessment Result: ${zone} (${totalScore}%)`,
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
        subject: `New Assessment: ${zone} (${totalScore}%) — ${email}`,
        html: `
          <h2>New Assessment Completed</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Result:</strong> ${zone} (${totalScore}%)</p>
          <p><strong>Communication:</strong> ${categoryScores.communication}%</p>
          <p><strong>Closeness &amp; Intimacy:</strong> ${categoryScores.intimacy}%</p>
          <p><strong>Trust &amp; Security:</strong> ${categoryScores.trust}%</p>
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
