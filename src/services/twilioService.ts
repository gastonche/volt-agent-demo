import twilio, { Twilio } from 'twilio';
import { getTwilioConfigInstance } from '../config/twilio';

/**
 * Twilio client singleton. Initialized on first use.
 */
let client: Twilio | null = null;

/**
 * Get or create the Twilio client using SID and Auth Token from config.
 */
export function getTwilioClient(): Twilio {
  if (!client) {
    const config = getTwilioConfigInstance();
    client = twilio(config.accountSid, config.authToken);
  }
  return client;
}

/**
 * Options for sending a WhatsApp message.
 */
export interface SendWhatsAppOptions {
  /** Recipient number in E.164 format, e.g. +15551234567 */
  to: string;
  /** Message body (text). */
  body: string;
  /** Optional media URL(s) for images, audio, etc. */
  mediaUrl?: string | string[];
}

/**
 * Send a WhatsApp message via Twilio.
 * "to" should be E.164; we prefix with "whatsapp:" for the API.
 */
export async function sendWhatsAppMessage(
  options: SendWhatsAppOptions
): Promise<{ sid: string; status: string }> {
  const config = getTwilioConfigInstance();
  const twilioClient = getTwilioClient();
  const to = options.to.startsWith('whatsapp:') ? options.to : `whatsapp:${options.to}`;

  const params: Parameters<Twilio['messages']['create']>[0] = {
    from: config.whatsappFrom,
    to,
    body: options.body,
  };

  if (options.mediaUrl) {
    params.mediaUrl = Array.isArray(options.mediaUrl) ? options.mediaUrl : [options.mediaUrl];
  }

  const message = await twilioClient.messages.create(params);
  return { sid: message.sid, status: message.status };
}

export { getTwilioConfigInstance } from '../config/twilio';
