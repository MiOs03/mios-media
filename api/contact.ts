import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";

type SupportedLanguage = "BS" | "EN" | "DE";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const AUTO_RESPONSE_COPY: Record<
  SupportedLanguage,
  { subject: string; greeting: string; body: string; closing: string }
> = {
  BS: {
    subject: "Hvala na javljanju — Mios Media",
    greeting: "Zdravo",
    body: "Hvala na javljanju Mios Media timu. Zaprimili smo vaš upit i javit ćemo vam se u najkraćem mogućem roku.",
    closing: "Srdačan pozdrav,<br/>Mios Media • +387 66 719 333",
  },
  EN: {
    subject: "Thank you for reaching out — Mios Media",
    greeting: "Hi",
    body: "Thank you for contacting Mios Media. We have received your inquiry and will get back to you as soon as possible.",
    closing: "Best regards,<br/>Mios Media • +387 66 719 333",
  },
  DE: {
    subject: "Vielen Dank für Ihre Anfrage — Mios Media",
    greeting: "Hallo",
    body: "Vielen Dank für Ihre Nachricht an Mios Media. Wir haben Ihre Anfrage erhalten und melden uns schnellstmöglich bei Ihnen.",
    closing: "Mit freundlichen Grüßen,<br/>Mios Media • +387 66 719 333",
  },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const body = (req.body ?? {}) as {
    fullName?: string;
    email?: string;
    phone?: string;
    service?: string;
    message?: string;
    language?: SupportedLanguage;
  };

  const fullName = (body.fullName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const service = (body.service ?? "").trim();
  const message = (body.message ?? "").trim();
  const language: SupportedLanguage =
    body.language === "EN" || body.language === "DE" ? body.language : "BS";

  if (!fullName || !email || !service) {
    res.status(400).json({ error: "Missing required fields." });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: "Invalid email address." });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set in environment variables.");
    res.status(500).json({ error: "Email service is not configured on the server." });
    return;
  }

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "N/A");
  const safeService = escapeHtml(service);
  const safeMessage = escapeHtml(message || "N/A").replace(/\n/g, "<br/>");

  const subject =
    language === "EN"
      ? `New Inquiry: ${fullName} (${service})`
      : language === "DE"
        ? `Neue Anfrage: ${fullName} (${service})`
        : `Novi upit: ${fullName} (${service})`;

  const html = `
    <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6;">
      <h2 style="margin-bottom: 16px;">Mios Media — Novi upit (${language})</h2>
      <p><strong>Ime / Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Telefon / Phone:</strong> ${safePhone}</p>
      <p><strong>Usluga / Service:</strong> ${safeService}</p>
      <p><strong>Poruka / Message:</strong></p>
      <p style="padding: 12px; background: #f5f5f5; border-radius: 8px;">${safeMessage}</p>
    </div>
  `;

  try {
    const { error: sendError } = await resend.emails.send({
      from: "Mios Media <system@mios.agency>",
      to: ["it.ostojic@gmail.com", "info@mios.agency"],
      subject,
      html,
      replyTo: email,
    });

    if (sendError) {
      console.error("Resend error:", sendError);
      res.status(502).json({ error: "Failed to deliver email." });
      return;
    }

    const autoCopy = AUTO_RESPONSE_COPY[language];
    try {
      await resend.emails.send({
        from: "Mios Media <system@mios.agency>",
        to: [email],
        subject: autoCopy.subject,
        html: `
          <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6;">
            <p>${autoCopy.greeting} ${safeName},</p>
            <p>${autoCopy.body}</p>
            <p>${autoCopy.closing}</p>
          </div>
        `,
      });
    } catch (autoErr) {
      console.warn("Auto-response email failed:", autoErr);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Error sending contact email", error);
    res.status(500).json({ error: "Failed to send email." });
  }
}
