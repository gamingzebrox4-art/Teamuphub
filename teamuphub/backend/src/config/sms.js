import { env } from './env.js';
import twilio from 'twilio';

let client = null;
if (env.twilio.sid && env.twilio.token) {
  client = twilio(env.twilio.sid, env.twilio.token);
}

export async function sendSMS(to, body) {
  if (!client || !env.twilio.from) {
    console.log('Twilio not configured. SMS to be sent:', { to, body });
    return { mocked: true };
  }
  return client.messages.create({ from: env.twilio.from, to, body });
}