/**
 * Twilio configuration from environment.
 * SID and Auth Token are required for sending messages.
 */
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_WHATSAPP_FROM = process.env.TWILIO_WHATSAPP_FROM ?? 'whatsapp:+14155238886';

export function getTwilioConfig(): {
  accountSid: string;
  authToken: string;
  whatsappFrom: string;
} {
  if (!TWILIO_ACCOUNT_SID?.trim()) {
    throw new Error('TWILIO_ACCOUNT_SID is required. Set it in .env');
  }
  if (!TWILIO_AUTH_TOKEN?.trim()) {
    throw new Error('TWILIO_AUTH_TOKEN is required. Set it in .env');
  }
  return {
    accountSid: TWILIO_ACCOUNT_SID.trim(),
    authToken: TWILIO_AUTH_TOKEN.trim(),
    whatsappFrom: TWILIO_WHATSAPP_FROM.trim(),
  };
}

let _config: ReturnType<typeof getTwilioConfig> | null = null;

/** Lazy-loaded config; throws when SID/TOKEN are missing. */
export function getTwilioConfigInstance(): ReturnType<typeof getTwilioConfig> {
  if (!_config) _config = getTwilioConfig();
  return _config;
}
