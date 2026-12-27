# Examples

Small programs you can copy into your own product.

| Example | Shows | Needs |
| --- | --- | --- |
| [comment-check](comment-check/index.ts) | Classify comments and ask a person when the answer is unsure | An API key |
| [support-inbox](support-inbox/index.ts) | Sort messages, find the order and draft the reply | An API key and its workflow |
| [invoice-intake](invoice-intake/index.ts) | Read an invoice and ask the vendor for what is missing | An API key and its workflow |

## Run one

From the root of this repository, with Node.js 24 or later:

```sh
npm install
npm run build
export RUNITIVE_API_KEY=rt_...
export RUNITIVE_API_URL=https://your-runitive-api
node examples/comment-check/index.ts
```

## Import the workflow

`support-inbox` and `invoice-intake` each come with a `workflow.json`:

1. In the dashboard, open your project's **Workflows** page and choose **Import**.
2. Pick the `workflow.json`, then **Publish** the workflow.
3. Copy its ID from the Workflows page and run the example with a key of the same project:

```sh
export RUNITIVE_WORKFLOW_ID=wf_...
node examples/support-inbox/index.ts
```

Change the labels, fields and replies in the studio to fit your own work. Use **Export** there to save your version as a file.
