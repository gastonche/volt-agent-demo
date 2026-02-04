/**
 * Context extracted from Twilio WhatsApp webhook payload.
 * Passed to agents for personalized, conversation-aware replies.
 */
export interface WhatsAppMessageContext {
  /** WhatsApp / Twilio sender ID (e.g. whatsapp:+15551234567). Used as userId and conversationId. */
  from: string;
  /** Recipient number (our bot number). */
  to?: string;
  /** Sender's WhatsApp profile name when available. Use for personalization (e.g. "Hi, Alex!"). */
  profileName?: string | null;
  /** WhatsApp contact ID (WaId) when provided by Twilio. */
  waId?: string | null;
  /** Twilio message SID for tracing. */
  messageSid?: string | null;
  /** Channel identifier for context. */
  channel: "whatsapp";
  /** Number of media attachments in the message. */
  numMedia?: string | null;
}

/** Keys used when passing context to VoltAgent (options.context). */
export const WHATSAPP_CONTEXT_KEYS = {
  FROM: "from",
  TO: "to",
  PROFILE_NAME: "profileName",
  WA_ID: "waId",
  MESSAGE_SID: "messageSid",
  CHANNEL: "channel",
  NUM_MEDIA: "numMedia",
} as const;

/**
 * Build a plain object suitable for agent context from Twilio webhook body.
 * Use this as options.context when calling agent.generateText().
 */
export function buildWhatsAppContextFromPayload(payload: Record<string, unknown>): Record<string, unknown> {
  const from = typeof payload.From === "string" ? payload.From : "";
  return {
    [WHATSAPP_CONTEXT_KEYS.FROM]: from,
    [WHATSAPP_CONTEXT_KEYS.TO]: typeof payload.To === "string" ? payload.To : undefined,
    [WHATSAPP_CONTEXT_KEYS.PROFILE_NAME]:
      typeof payload.ProfileName === "string" && payload.ProfileName.trim()
        ? payload.ProfileName.trim()
        : null,
    [WHATSAPP_CONTEXT_KEYS.WA_ID]: typeof payload.WaId === "string" ? payload.WaId : null,
    [WHATSAPP_CONTEXT_KEYS.MESSAGE_SID]: typeof payload.MessageSid === "string" ? payload.MessageSid : null,
    [WHATSAPP_CONTEXT_KEYS.CHANNEL]: "whatsapp" as const,
    [WHATSAPP_CONTEXT_KEYS.NUM_MEDIA]: payload.NumMedia != null ? String(payload.NumMedia) : null,
  };
}
