# @runitive/sdk

TypeScript client for the [Runitive](https://runitive.com) API. Build your own product and call Runitive for the AI parts: group tickets, pull out details, answer yes-or-no questions, draft replies, and run the functions and workflows you made in the dashboard.

Not released yet. The version on npm is a placeholder.

## Set up

Needs Node.js 20.3 or later. Use it on a server, never in a browser: the API key would be public.

```sh
RUNITIVE_API_KEY=rt_...
RUNITIVE_API_URL=https://your-runitive-api
```

```ts
import { Runitive } from "@runitive/sdk";

const runitive = new Runitive();
```

You can also pass `apiKey` and `baseUrl` to the constructor. A key belongs to one project and one environment, so requests never name either.

## Example: a support inbox

```ts
const { output: group } = await runitive.classify({
  input: ticket.body,
  labels: {
    billing: "Payments, charges and refunds",
    shipping: "Delivery and lost parcels",
  },
});

group.choice;
```

`group.choice` is typed as `"billing" | "shipping"`. Extract, Decide, Summarize and Generate are typed from what you ask for in the same way.

```ts
const { output } = await runitive.generate({
  input: ticket.body,
  context: "Order 2041 shipped this morning and arrives on Thursday.",
  fields: { reply: { instructions: "A short, friendly reply", maxWords: 80 } },
});

output.reply.value;
```

## Saved functions

```ts
const run = await runitive.functions.run("refund-fields", { input: ticket.body, version: 3 });

if (run.capability === "extract") {
  run.output.amount?.value;
}
```

Leave out `version` to run the latest one. The fields are set in the dashboard, so check `capability` to narrow the output.

## Workflows

```ts
const run = await runitive.workflows.run(workflowId, { input: { text: ticket.body } });

run.status;
run.output;
```

The [examples](examples) include workflows you can import into your project.

## Everything else

| Group | Methods |
| --- | --- |
| `runitive` | `extract`, `classify`, `decide`, `summarize`, `generate` |
| `runitive.functions` | `list`, `get`, `run` |
| `runitive.workflows` | `list`, `run`, `listRuns`, `listAllRuns`, `getRun` |
| `runitive.runs` | `list`, `listAll`, `get` |
| `runitive.datasets` | `list`, `create`, `get`, `rows`, `addColumn`, `runColumn` |
| `runitive.projects` | `list`, `get`, `update` |

`list` on runs returns one page with `nextCursor`. `listAll` follows the pages for you:

```ts
for await (const run of runitive.runs.listAll({ status: "failed" })) {
  console.log(run.id, run.errorMessage);
}
```

## Errors, retries and timeouts

```ts
import { RunitiveError } from "@runitive/sdk";

try {
  await runitive.functions.run("refund-fields", { input: ticket.body });
} catch (error) {
  if (error instanceof RunitiveError && error.code === "insufficient_credits") {
    await pauseAutomation();
  }
}
```

- A `RunitiveError` has the `status`, `code` and `message` the API answered with. Network errors and timeouts are thrown as they are.
- Reads are retried up to twice after a network or server error. Runs and other writes are retried only when the API turned them away for the rate limit, so a run never happens twice.
- A request may take 120 seconds, retries included. Change it with `timeoutMs`, and retries with `maxRetries`.
- Every method takes `{ signal, timeoutMs }` as its last argument.

## Development

```sh
npm install
npm run typecheck
npm test
npm run build
```

`src/schema.ts` is generated from the API's OpenAPI document. With the API running, `npm run generate` updates it; pass another address with `npm run generate -- <url>`.
