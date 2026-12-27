import type { operations } from "./schema.js";

type Operation = keyof operations;

type JsonBody<Name extends Operation> = operations[Name] extends {
  requestBody: { content: { "application/json": infer Body } };
}
  ? Omit<Body, "projectId" | "environment">
  : never;

type Answer<Name extends Operation> = operations[Name]["responses"] extends
  | { 200: { content: { "application/json": infer Body } } }
  | { 201: { content: { "application/json": infer Body } } }
  ? Body
  : never;

type Data<Name extends Operation> = Answer<Name> extends { data: infer Value } ? Value : never;

type Query<Name extends Operation> = Omit<
  NonNullable<operations[Name]["parameters"]["query"]>,
  "projectId" | "environmentId"
>;

type WithOutput<Run, Output> = Omit<Run, "output"> & { output: Output };

export type Page<Item> = {
  data: Item[];
  nextCursor: string | null;
  previousCursor: string | null;
};

export type RequestOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
};

export type ExtractRequest = JsonBody<"postV1Extract">;
export type ExtractFields = ExtractRequest["fields"];
export type ExtractRun<Fields extends ExtractFields = ExtractFields> = WithOutput<
  Data<"postV1Extract">,
  {
    [Name in keyof Fields]: {
      value: (Fields[Name] extends { type: "list" } ? string[] : string) | null;
      confidence?: number;
    };
  }
>;

export type ClassifyRequest = JsonBody<"postV1Classify">;
export type ClassifyLabels = ClassifyRequest["labels"];
export type ChoiceAnswer<Choice extends string = string> = {
  type: "choice";
  choice: Choice;
  probabilities?: Record<string, number>;
};
export type ClassifyRun<Labels extends ClassifyLabels = ClassifyLabels> = WithOutput<
  Data<"postV1Classify">,
  ChoiceAnswer<Extract<keyof Labels, string>>
>;

export type DecideRequest = JsonBody<"postV1Decide">;
export type DecideQuestions = DecideRequest["questions"];
export type DecideAnswer = Data<"postV1Decide">["output"][string];
export type DecideRun<Questions extends DecideQuestions = DecideQuestions> = WithOutput<
  Data<"postV1Decide">,
  {
    [Name in keyof Questions]: Questions[Name] extends { type: "choice"; criteria: infer Criteria }
      ? ChoiceAnswer<Extract<keyof Criteria, string>>
      : Extract<DecideAnswer, { type: Questions[Name]["type"] }>;
  }
>;

export type SummarizeRequest = JsonBody<"postV1Summarize">;
export type GenerateRequest = JsonBody<"postV1Generate">;
export type WrittenFields = SummarizeRequest["fields"];
export type WrittenRun<Fields extends WrittenFields = WrittenFields> = WithOutput<
  Data<"postV1Summarize">,
  { [Name in keyof Fields]: Data<"postV1Summarize">["output"][string] }
>;

export type FunctionSummary = Data<"getV1Functions">[number];
export type FunctionDetail = Data<"getV1FunctionsByName">;
export type RunFunctionRequest = JsonBody<"postV1FunctionsByNameRun">;
export type FunctionRun = Data<"postV1FunctionsByNameRun">;

export type RunSummary = Answer<"getV1Runs">["data"][number];
export type Run = Data<"getV1RunsByRunId">;
export type ListRunsQuery = Query<"getV1Runs">;

export type WorkflowSummary = Data<"getV1Workflows">[number];
export type RunWorkflowRequest = JsonBody<"postV1WorkflowsByWorkflowIdRun">;
export type FinishedWorkflowRun = Data<"postV1WorkflowsByWorkflowIdRun">;
export type WorkflowRun = Data<"getV1WorkflowsRunsByWorkflowRunId">;
export type WorkflowRunSummary = Answer<"getV1WorkflowsByWorkflowIdRuns">["data"][number];
export type ListWorkflowRunsQuery = Query<"getV1WorkflowsByWorkflowIdRuns">;

export type Dataset = Data<"getV1DatasetsByDatasetId">;
export type DatasetSummary = Data<"getV1Datasets">[number];
export type CreateDatasetRequest = JsonBody<"postV1Datasets">;
export type DatasetRows = Data<"getV1DatasetsByDatasetIdRows">;
export type DatasetRowsQuery = Query<"getV1DatasetsByDatasetIdRows">;
export type AddDatasetColumnRequest = JsonBody<"postV1DatasetsByDatasetIdColumns">;
export type RunDatasetColumnRequest = JsonBody<"postV1DatasetsByDatasetIdColumnsByColumnIdRun">;

export type Project = Data<"getV1ProjectsByProjectId">;
export type UpdateProjectRequest = JsonBody<"patchV1ProjectsByProjectId">;
