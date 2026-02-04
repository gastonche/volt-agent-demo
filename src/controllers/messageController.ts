import type { Request, Response } from "express";
import { agent } from "../services/agents/agents";
import { sendWhatsAppMessage } from "../services/twilioService";
import { buildWhatsAppContextFromPayload } from "../types/whatsapp";
import { markdownToWhatsApp } from "../utils/markdownToWhatsApp";

/**
 * Handles incoming WhatsApp messages from Twilio webhook.
 * Twilio sends POST with application/x-www-form-urlencoded.
 * Passes full WhatsApp context and conversationId so the agent can personalize
 * replies and use conversation memory (previous messages).
 */
export async function handleWhatsAppIncoming(
  req: Request,
  res: Response
): Promise<void> {
  const payload = req.body as Record<string, unknown>;
  const from = typeof payload.From === "string" ? payload.From : "";
  const body = (payload.Body as string) ?? "";

  console.log(
    "[WhatsApp webhook] Incoming payload:",
    JSON.stringify(payload, null, 2)
  );

  const context = buildWhatsAppContextFromPayload(payload);

  const response = await agent.generateText(body, {
    userId: from,
    conversationId: from,
    context,
  });

  const formattedBody = markdownToWhatsApp(response.text);
  console.log("[WhatsApp webhook] Response:", response.text);

  await sendWhatsAppMessage({
    to: from,
    body: formattedBody,
  });

  res.status(200).send();
}
