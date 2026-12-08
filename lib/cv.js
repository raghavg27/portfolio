// Handles one CV request: send the PDF to the visitor, then record who asked.
const API = "https://api.resend.com";
const FROM = "Raghav Gupta <hire@raghavbuilds.online>";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function resend(path, apiKey, body) {
  const res = await fetch(API + path, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Resend ${path} ${res.status}: ${await res.text()}`);
}

export async function requestCv(input, { apiKey, ownerEmail, ownerPhone, pdf }) {
  const name = String(input?.name ?? "").trim();
  const email = String(input?.email ?? "").trim().toLowerCase();

  // `website` is a hidden field. Only a bot fills it, so report success and stop.
  if (input?.website) return { status: 200 };
  if (!name || name.length > 80 || email.length > 254 || !EMAIL.test(email)) {
    return { status: 400, error: "Please enter your name and a valid email address." };
  }
  const failed = { status: 502, error: "The email could not be sent. Please try again later." };
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return failed;
  }

  try {
    await resend("/emails", apiKey, {
      from: FROM,
      to: [email],
      reply_to: ownerEmail,
      subject: "Resume - Raghav Gupta",
      // The typed name is left out on purpose: anyone can enter any address here.
      text: `Hello,\n\nThank you for your interest. My resume is attached.\n\nYou can reach me by email at ${ownerEmail} or by phone at ${ownerPhone}.\n\nRaghav`,
      attachments: [{ filename: "Raghav-Gupta-Resume.pdf", content: pdf.toString("base64") }],
    });
  } catch (err) {
    console.error(err);
    return failed;
  }

  // The visitor has the CV now, so a failure below must not show them an error.
  let saved = "Saved to Resend contacts.";
  try {
    await resend("/contacts", apiKey, { email, first_name: name });
  } catch (err) {
    console.error(err);
    saved = "NOT saved to Resend contacts. Check the server log.";
  }
  try {
    await resend("/emails", apiKey, {
      from: FROM,
      to: [ownerEmail],
      reply_to: email,
      subject: `Resume request: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${saved}`,
    });
  } catch (err) {
    console.error(err);
  }
  return { status: 200 };
}
