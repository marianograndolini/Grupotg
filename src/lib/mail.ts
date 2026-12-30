import nodemailer from "nodemailer";

export type MailResult =
  | { delivered: true }
  | { delivered: false; localCode: string }
  | { delivered: false; error: string };

function smtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.MAIL_FROM?.trim(),
  );
}

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export async function sendLoginCode(email: string, code: string): Promise<MailResult> {
  if (!smtpConfigured()) {
    if (published()) {
      return {
        delivered: false,
        error: "El envío de correo todavía no está configurado. No se pudo mandar el código.",
      };
    }
    console.info(`[presupuestador] código local para ${email}: ${code}`);
    return { delivered: false, localCode: code };
  }

  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: "Tu código de acceso — Grupo TG",
    text: `Tu código de verificación es ${code}. Vence en 10 minutos.\n\nSi no pediste este acceso, ignorá este mensaje.`,
    html: `<p>Tu código de verificación para el presupuestador de Grupo TG es:</p><p style="font-size:28px;letter-spacing:4px"><strong>${code}</strong></p><p>Vence en 10 minutos. Si no pediste este acceso, ignorá este mensaje.</p>`,
  });

  return { delivered: true };
}
