import nodemailer from 'nodemailer';

export const sendEmail = async ({ to, subject, text, html }) => {
  if (process.env.NODE_ENV === 'development' || process.env.SMTP_HOST === 'localhost') {
    // eslint-disable-next-line no-console
    console.log('[DEV EMAIL]', { to, subject, text });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({ from: 'no-reply@teamuphub.app', to, subject, text, html });
};