import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = (process.env.FROM_EMAIL || "onboarding@resend.dev").trim();

export default async function handler(req, res) {
  const results = {};

  // Show what FROM_EMAIL looks like
  results.from_email = FROM_EMAIL;
  results.from_email_length = FROM_EMAIL.length;
  results.from_header = `Christoph Sacher <${FROM_EMAIL}>`;

  // Try sending one email to an external address
  try {
    const response = await resend.emails.send({
      from: `Christoph Sacher <${FROM_EMAIL}>`,
      to: "cris.sacher@gmail.com",
      subject: "Debug Test — from serverless function",
      html: "<p>This was sent from the Vercel serverless function, not from curl.</p>",
    });
    results.send_result = response;
  } catch (err) {
    results.send_error = {
      message: err.message,
      name: err.name,
      statusCode: err.statusCode,
      full: JSON.stringify(err),
    };
  }

  res.json(results);
}
