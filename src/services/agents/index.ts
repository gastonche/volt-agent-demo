import { VoltAgent } from "@voltagent/core";
import { honoServer } from "@voltagent/server-hono"; // HTTP server
import { createPinoLogger } from "@voltagent/logger";
import { agent as master } from "./agents";

// Create logger (optional but recommended)
const logger = createPinoLogger({
  name: "my-agent",
  level: "info",
});

// Initialize VoltAgent with your agent(s)
new VoltAgent({
  agents: { master },
  server: honoServer(), // Default port: 3141
  logger,
});
