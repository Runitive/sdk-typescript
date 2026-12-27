import { readFile } from "node:fs/promises";
import { Runitive } from "@runitive/sdk";
import { z } from "zod";

const invoice = z.discriminatedUnion("complete", [
  z.object({
    complete: z.literal(true),
    vendor: z.string().nullable(),
    invoice_number: z.string(),
    due_date: z.string(),
    total: z.string(),
    lines: z.array(z.string()).nullable(),
  }),
  z.object({
    complete: z.literal(false),
    vendor: z.string().nullable(),
    missing: z.array(z.string()),
    message: z.string(),
  }),
]);

const env = z.object({ RUNITIVE_WORKFLOW_ID: z.string() }).parse(process.env);
const runitive = new Runitive();

const text = await readFile(new URL("invoice.txt", import.meta.url), "utf8");
const run = await runitive.workflows.run(env.RUNITIVE_WORKFLOW_ID, { input: { text } });
if (run.status !== "succeeded") throw new Error(run.error ?? "The workflow failed");

const result = invoice.parse(run.output);
if (result.complete) {
  console.log(`Book ${result.total} from ${result.vendor}, due ${result.due_date}`);
} else {
  console.log(`Missing: ${result.missing.join(", ")}`);
  console.log(`Send to ${result.vendor}: ${result.message}`);
}
