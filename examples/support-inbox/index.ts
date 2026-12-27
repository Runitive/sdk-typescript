import { Runitive } from "@runitive/sdk";
import { z } from "zod";

const support = z.object({
  topic: z.string(),
  urgent: z.number(),
  order_id: z.string().nullish(),
  request: z.string().nullish(),
  reply: z.string().optional(),
});

const env = z.object({ RUNITIVE_WORKFLOW_ID: z.string() }).parse(process.env);
const runitive = new Runitive();

const messages = [
  "Hi, my card was charged twice for order 48213. Please send the second payment back today.",
  "The desk I ordered was meant to arrive on Tuesday. Could you tell me where it is?",
];

async function handle(text: string) {
  const run = await runitive.workflows.run(env.RUNITIVE_WORKFLOW_ID, { input: { text } });
  if (run.status !== "succeeded") throw new Error(run.error ?? "The workflow failed");

  const ticket = support.parse(run.output);
  return {
    queue: ticket.topic,
    priority: ticket.urgent > 0.7 ? "high" : "normal",
    order: ticket.order_id ?? "not given",
    draft: ticket.reply ?? "none, a person sorts this one",
  };
}

for (const ticket of await Promise.all(messages.map(handle))) console.log(ticket);
