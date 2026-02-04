import { Agent, Memory } from "@voltagent/core";
import { PostgreSQLMemoryAdapter } from "@voltagent/postgres";
import {
  getMasterAgentInstructions,
  getMathAgentInstructions,
  getBiologyAgentInstructions,
  getEnglishAgentInstructions,
} from "./prompts";
import { mathAgentTools, biologyAgentTools, englishAgentTools } from "./tools";

const databaseUrl = process.env.DATABASE_URL ?? "postgresql://localhost:5432/volt_agent_demo";

const sharedMemory = new Memory({
  storage: new PostgreSQLMemoryAdapter({
    connection: databaseUrl,
    tablePrefix: "voltagent_memory",
  }),
});

const mathAgent = new Agent({
  name: "math-agent",
  instructions: getMathAgentInstructions,
  model: "openai/gpt-4o-mini",
  tools: mathAgentTools,
  memory: sharedMemory,
});

const biologyAgent = new Agent({
  name: "biology-agent",
  instructions: getBiologyAgentInstructions,
  model: "openai/gpt-4o-mini",
  tools: biologyAgentTools,
  memory: sharedMemory,
});

const englishAgent = new Agent({
  name: "english-agent",
  instructions: getEnglishAgentInstructions,
  model: "openai/gpt-4o-mini",
  tools: englishAgentTools,
  memory: sharedMemory,
});

/** Master agent: orchestrator only. Routes to math, biology, or english; never answers requests itself. */
export const agent = new Agent({
  name: "study-buddy-master",
  instructions: getMasterAgentInstructions,
  model: "openai/gpt-4o-mini",
  memory: sharedMemory,
  subAgents: [mathAgent, biologyAgent, englishAgent],
});