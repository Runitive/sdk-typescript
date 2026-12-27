import createClient from "openapi-fetch";
import { RunitiveError } from "./errors.js";
import { createRetryingFetch } from "./retry.js";
import type { components, paths } from "./schema.js";
import type {
  AddDatasetColumnRequest,
  ClassifyLabels,
  ClassifyRequest,
  ClassifyRun,
  CreateDatasetRequest,
  DatasetRowsQuery,
  DecideQuestions,
  DecideRequest,
  DecideRun,
  ExtractFields,
  ExtractRequest,
  ExtractRun,
  GenerateRequest,
  ListRunsQuery,
  ListWorkflowRunsQuery,
  Page,
  RequestOptions,
  RunDatasetColumnRequest,
  RunFunctionRequest,
  RunWorkflowRequest,
  SummarizeRequest,
  UpdateProjectRequest,
  WrittenFields,
  WrittenRun,
} from "./types.js";

const DEFAULT_TIMEOUT_MS = 120_000;
const DEFAULT_MAX_RETRIES = 2;

export type RunitiveOptions = {
  apiKey?: string;
  baseUrl?: string;
  timeoutMs?: number;
  maxRetries?: number;
  fetch?: typeof fetch;
};

type Reply<Body> = {
  data?: Body;
  error?: components["schemas"]["Error"];
  response: Response;
};

async function bodyOf<Body>(reply: Promise<Reply<Body>>) {
  const { data, error, response } = await reply;
  if (!response.ok || data === undefined) throw new RunitiveError(response.status, error);
  return data;
}

async function dataOf<Data>(reply: Promise<Reply<{ data: Data }>>) {
  return (await bodyOf(reply)).data;
}

async function* everyItem<Item>(load: (cursor?: string) => Promise<Page<Item>>) {
  let cursor: string | undefined;
  do {
    const page = await load(cursor);
    yield* page.data;
    cursor = page.nextCursor ?? undefined;
  } while (cursor);
}

function required(value: string | undefined, option: string, variable: string) {
  const found = value ?? globalThis.process?.env[variable];
  if (!found) throw new Error(`Pass ${option} or set ${variable}`);
  return found;
}

function connect({
  apiKey,
  baseUrl,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  maxRetries = DEFAULT_MAX_RETRIES,
  fetch: send = globalThis.fetch,
}: RunitiveOptions) {
  const key = required(apiKey, "apiKey", "RUNITIVE_API_KEY");
  const api = createClient<paths>({
    baseUrl: required(baseUrl, "baseUrl", "RUNITIVE_API_URL"),
    headers: { authorization: `Bearer ${key}` },
    fetch: createRetryingFetch(send, maxRetries),
  });
  const limits = (options: RequestOptions = {}) => {
    const deadline = AbortSignal.timeout(options.timeoutMs ?? timeoutMs);
    return { signal: options.signal ? AbortSignal.any([options.signal, deadline]) : deadline };
  };
  return { api, limits };
}

type Connection = ReturnType<typeof connect>;

function createFunctions({ api, limits }: Connection) {
  return {
    list: (options?: RequestOptions) => dataOf(api.GET("/v1/functions", limits(options))),

    get: (name: string, options?: RequestOptions) =>
      dataOf(api.GET("/v1/functions/{name}", { params: { path: { name } }, ...limits(options) })),

    run: (name: string, body: RunFunctionRequest, options?: RequestOptions) =>
      dataOf(
        api.POST("/v1/functions/{name}/run", {
          params: { path: { name } },
          body,
          ...limits(options),
        }),
      ),
  };
}

function createRuns({ api, limits }: Connection) {
  const list = (query: ListRunsQuery = {}, options?: RequestOptions) =>
    bodyOf(api.GET("/v1/runs", { params: { query }, ...limits(options) }));

  return {
    list,

    listAll: (query: Omit<ListRunsQuery, "cursor" | "before"> = {}, options?: RequestOptions) =>
      everyItem((cursor) => list({ ...query, cursor }, options)),

    get: (runId: string, options?: RequestOptions) =>
      dataOf(api.GET("/v1/runs/{runId}", { params: { path: { runId } }, ...limits(options) })),
  };
}

function createWorkflows({ api, limits }: Connection) {
  const listRuns = (
    workflowId: string,
    query: ListWorkflowRunsQuery = {},
    options?: RequestOptions,
  ) =>
    bodyOf(
      api.GET("/v1/workflows/{workflowId}/runs", {
        params: { path: { workflowId }, query },
        ...limits(options),
      }),
    );

  return {
    list: (options?: RequestOptions) => dataOf(api.GET("/v1/workflows", limits(options))),

    run: (workflowId: string, body: RunWorkflowRequest, options?: RequestOptions) =>
      dataOf(
        api.POST("/v1/workflows/{workflowId}/run", {
          params: { path: { workflowId } },
          body,
          ...limits(options),
        }),
      ),

    listRuns,

    listAllRuns: (
      workflowId: string,
      query: Omit<ListWorkflowRunsQuery, "cursor" | "before"> = {},
      options?: RequestOptions,
    ) => everyItem((cursor) => listRuns(workflowId, { ...query, cursor }, options)),

    getRun: (workflowRunId: string, options?: RequestOptions) =>
      dataOf(
        api.GET("/v1/workflows/runs/{workflowRunId}", {
          params: { path: { workflowRunId } },
          ...limits(options),
        }),
      ),
  };
}

function createDatasets({ api, limits }: Connection) {
  return {
    list: (options?: RequestOptions) => dataOf(api.GET("/v1/datasets", limits(options))),

    create: (body: CreateDatasetRequest, options?: RequestOptions) =>
      dataOf(api.POST("/v1/datasets", { body, ...limits(options) })),

    get: (datasetId: string, options?: RequestOptions) =>
      dataOf(
        api.GET("/v1/datasets/{datasetId}", {
          params: { path: { datasetId } },
          ...limits(options),
        }),
      ),

    rows: (datasetId: string, query: DatasetRowsQuery = {}, options?: RequestOptions) =>
      dataOf(
        api.GET("/v1/datasets/{datasetId}/rows", {
          params: { path: { datasetId }, query },
          ...limits(options),
        }),
      ),

    addColumn: (datasetId: string, body: AddDatasetColumnRequest, options?: RequestOptions) =>
      dataOf(
        api.POST("/v1/datasets/{datasetId}/columns", {
          params: { path: { datasetId } },
          body,
          ...limits(options),
        }),
      ),

    runColumn: (
      datasetId: string,
      columnId: string,
      body: RunDatasetColumnRequest,
      options?: RequestOptions,
    ) =>
      dataOf(
        api.POST("/v1/datasets/{datasetId}/columns/{columnId}/run", {
          params: { path: { datasetId, columnId } },
          body,
          ...limits(options),
        }),
      ),
  };
}

function createProjects({ api, limits }: Connection) {
  return {
    list: (options?: RequestOptions) => dataOf(api.GET("/v1/projects", limits(options))),

    get: (projectId: string, options?: RequestOptions) =>
      dataOf(
        api.GET("/v1/projects/{projectId}", {
          params: { path: { projectId } },
          ...limits(options),
        }),
      ),

    update: (projectId: string, body: UpdateProjectRequest, options?: RequestOptions) =>
      dataOf(
        api.PATCH("/v1/projects/{projectId}", {
          params: { path: { projectId } },
          body,
          ...limits(options),
        }),
      ),
  };
}

export class Runitive {
  readonly #connection: Connection;
  readonly functions: ReturnType<typeof createFunctions>;
  readonly runs: ReturnType<typeof createRuns>;
  readonly workflows: ReturnType<typeof createWorkflows>;
  readonly datasets: ReturnType<typeof createDatasets>;
  readonly projects: ReturnType<typeof createProjects>;

  constructor(options: RunitiveOptions = {}) {
    this.#connection = connect(options);
    this.functions = createFunctions(this.#connection);
    this.runs = createRuns(this.#connection);
    this.workflows = createWorkflows(this.#connection);
    this.datasets = createDatasets(this.#connection);
    this.projects = createProjects(this.#connection);
  }

  extract<const Fields extends ExtractFields>(
    body: ExtractRequest & { fields: Fields },
    options?: RequestOptions,
  ): Promise<ExtractRun<Fields>>;
  extract(body: ExtractRequest, options?: RequestOptions) {
    const { api, limits } = this.#connection;
    return dataOf(api.POST("/v1/extract", { body, ...limits(options) }));
  }

  classify<const Labels extends ClassifyLabels>(
    body: ClassifyRequest & { labels: Labels },
    options?: RequestOptions,
  ): Promise<ClassifyRun<Labels>>;
  classify(body: ClassifyRequest, options?: RequestOptions) {
    const { api, limits } = this.#connection;
    return dataOf(api.POST("/v1/classify", { body, ...limits(options) }));
  }

  decide<const Questions extends DecideQuestions>(
    body: DecideRequest & { questions: Questions },
    options?: RequestOptions,
  ): Promise<DecideRun<Questions>>;
  decide(body: DecideRequest, options?: RequestOptions) {
    const { api, limits } = this.#connection;
    return dataOf(api.POST("/v1/decide", { body, ...limits(options) }));
  }

  summarize<const Fields extends WrittenFields>(
    body: SummarizeRequest & { fields: Fields },
    options?: RequestOptions,
  ): Promise<WrittenRun<Fields>>;
  summarize(body: SummarizeRequest, options?: RequestOptions) {
    const { api, limits } = this.#connection;
    return dataOf(api.POST("/v1/summarize", { body, ...limits(options) }));
  }

  generate<const Fields extends WrittenFields>(
    body: GenerateRequest & { fields: Fields },
    options?: RequestOptions,
  ): Promise<WrittenRun<Fields>>;
  generate(body: GenerateRequest, options?: RequestOptions) {
    const { api, limits } = this.#connection;
    return dataOf(api.POST("/v1/generate", { body, ...limits(options) }));
  }
}
