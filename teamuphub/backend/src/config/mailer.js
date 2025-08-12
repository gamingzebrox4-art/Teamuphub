import nodemailer from 'nodemailer';
import { env } from './env.js';

export const mailer = nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  secure: env.smtp.port === 465,
  auth: env.smtp.user && env.smtp.pass ? { user: env.smtp.user, pass: env.smtp.pass } : undefined,
});

export async function sendMail({ to, subject, html }) {
  if (!env.smtp.host) {
    console.log('SMTP not configured. Email to be sent:', { to, subject });
    return { mocked: true };
  }
  return mailer.sendMail({ from: env.smtp.from, to, subject, html });
}