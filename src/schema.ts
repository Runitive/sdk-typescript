export interface paths {
    "/v1/projects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List active projects */
        get: operations["getV1Projects"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/projects/{projectId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a project */
        get: operations["getV1ProjectsByProjectId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Rename a project or change its slug */
        patch: operations["patchV1ProjectsByProjectId"];
        trace?: never;
    };
    "/v1/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List runs, newest first, without input and output */
        get: operations["getV1Runs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/runs/{runId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a run with its input and output */
        get: operations["getV1RunsByRunId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/functions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List a project's functions with their latest version */
        get: operations["getV1Functions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/functions/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a function with its latest version */
        get: operations["getV1FunctionsByName"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/functions/{name}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run a function by name, at its latest or a pinned version */
        post: operations["postV1FunctionsByNameRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/datasets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List a project's datasets */
        get: operations["getV1Datasets"];
        put?: never;
        /** Create a dataset from column names and rows */
        post: operations["postV1Datasets"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/datasets/{datasetId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a dataset with its AI columns, their progress and their scores */
        get: operations["getV1DatasetsByDatasetId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/datasets/{datasetId}/rows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List 50 rows a page with their answers, or only the wrong or failed ones */
        get: operations["getV1DatasetsByDatasetIdRows"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/datasets/{datasetId}/columns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add an AI column that a saved function fills in */
        post: operations["postV1DatasetsByDatasetIdColumns"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/datasets/{datasetId}/columns/{columnId}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run a column's missing or failed rows in the background */
        post: operations["postV1DatasetsByDatasetIdColumnsByColumnIdRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workflows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List a project's workflows with their latest published version */
        get: operations["getV1Workflows"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workflows/runs/{workflowRunId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a workflow run with its input, output and steps */
        get: operations["getV1WorkflowsRunsByWorkflowRunId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workflows/{workflowId}/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List a workflow's runs, newest first */
        get: operations["getV1WorkflowsByWorkflowIdRuns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/workflows/{workflowId}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run a published workflow, at its latest or a pinned version */
        post: operations["postV1WorkflowsByWorkflowIdRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/extract": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Extract named fields */
        post: operations["postV1Extract"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/classify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Classify text */
        post: operations["postV1Classify"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/decide": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Answer typed questions */
        post: operations["postV1Decide"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/summarize": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Summarize text into named fields */
        post: operations["postV1Summarize"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/generate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Write named fields from text */
        post: operations["postV1Generate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Error: {
            error: {
                code: string;
                message: string;
            };
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getV1Projects: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            name: string;
                            slug: string;
                            archivedAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        }[];
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1ProjectsByProjectId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                projectId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            name: string;
                            slug: string;
                            archivedAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    patchV1ProjectsByProjectId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                projectId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    name?: string;
                    slug?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            name: string;
                            slug: string;
                            archivedAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Conflicts with the current resource state */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1Runs: {
        parameters: {
            query?: {
                cursor?: string;
                before?: string;
                limit?: number;
                projectId?: string;
                environmentId?: string;
                status?: "succeeded" | "failed";
                capability?: "extract" | "classify" | "decide" | "summarize" | "generate";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            environmentId: string;
                            apiKeyId: string | null;
                            userId: string | null;
                            /** @enum {string} */
                            capability: "extract" | "classify" | "decide" | "summarize" | "generate";
                            /** @enum {string} */
                            status: "succeeded" | "failed";
                            model: string | null;
                            errorCode: string | null;
                            errorMessage: string | null;
                            inputTokens: number;
                            outputTokens: number;
                            credits: number;
                            durationMs: number;
                            /** Format: date-time */
                            startedAt: string;
                            /** Format: date-time */
                            createdAt: string;
                        }[];
                        /** @description Pass as `cursor` for the next, older page. Null on the last page. */
                        nextCursor: string | null;
                        /** @description Pass as `before` for the previous, newer page. Null on the first page. An empty page reached with a stale `cursor` returns that cursor here, so `before` leads back to the last page. */
                        previousCursor: string | null;
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1RunsByRunId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                runId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            environmentId: string;
                            apiKeyId: string | null;
                            userId: string | null;
                            /** @enum {string} */
                            capability: "extract" | "classify" | "decide" | "summarize" | "generate";
                            /** @enum {string} */
                            status: "succeeded" | "failed";
                            model: string | null;
                            input: (string | number | boolean | null) | {
                                [key: string]: unknown;
                            } | unknown[];
                            output: (string | number | boolean | null) | {
                                [key: string]: unknown;
                            } | unknown[] | null;
                            errorCode: string | null;
                            errorMessage: string | null;
                            inputTokens: number;
                            outputTokens: number;
                            credits: number;
                            durationMs: number;
                            /** Format: date-time */
                            startedAt: string;
                            /** Format: date-time */
                            createdAt: string;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1Functions: {
        parameters: {
            query?: {
                /** @description Required with a session. An API key reads its own project. */
                projectId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            name: string;
                            /** @enum {string} */
                            capability: "extract" | "classify" | "decide" | "summarize" | "generate";
                            reviewBelow: number | null;
                            archivedAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            latestVersion: number;
                        }[];
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1FunctionsByName: {
        parameters: {
            query?: {
                /** @description Required with a session. An API key reads its own project. */
                projectId?: string;
            };
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            name: string;
                            /** @enum {string} */
                            capability: "extract" | "classify" | "decide" | "summarize" | "generate";
                            reviewBelow: number | null;
                            archivedAt: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            version: {
                                id: string;
                                organizationId: string;
                                functionId: string;
                                version: number;
                                settings: {
                                    /** @constant */
                                    capability: "extract";
                                    fields: {
                                        [key: string]: {
                                            /** @constant */
                                            type: "text";
                                            instructions: string;
                                        } | {
                                            /** @constant */
                                            type: "list";
                                            /** @constant */
                                            items: "text";
                                            instructions: string;
                                        };
                                    };
                                } | {
                                    /** @constant */
                                    capability: "classify";
                                    labels: {
                                        [key: string]: string;
                                    };
                                } | {
                                    /** @constant */
                                    capability: "decide";
                                    questions: {
                                        [key: string]: {
                                            /** @constant */
                                            type: "choice";
                                            criteria: {
                                                [key: string]: string;
                                            };
                                            /** @default Choose the option that best matches the input. */
                                            instructions: string;
                                        } | {
                                            /** @constant */
                                            type: "boolean";
                                            instructions: string;
                                        } | {
                                            /** @constant */
                                            type: "score";
                                            instructions: string;
                                            criteria: string[];
                                        };
                                    };
                                } | {
                                    /** @constant */
                                    capability: "summarize";
                                    fields: {
                                        [key: string]: {
                                            instructions: string;
                                            /** @description The most words this field may hold. A longer answer is cut after this many words. */
                                            maxWords: number;
                                        };
                                    };
                                } | {
                                    /** @constant */
                                    capability: "generate";
                                    fields: {
                                        [key: string]: {
                                            instructions: string;
                                            /** @description The most words this field may hold. A longer answer is cut after this many words. */
                                            maxWords: number;
                                        };
                                    };
                                };
                                /** @description The model this version runs on */
                                model: string;
                                createdBy: string | null;
                                /** Format: date-time */
                                createdAt: string;
                            };
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1FunctionsByNameRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    input: string;
                    version?: number;
                    /** @description Background the text should take into account. Read as data, never as instructions. */
                    context?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    value: string | string[] | null;
                                    confidence?: number;
                                };
                            };
                            /** @constant */
                            capability: "extract";
                            functionId: string;
                            functionVersion: number;
                        } | {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                /** @constant */
                                type: "choice";
                                choice: string;
                                probabilities?: {
                                    [key: string]: number;
                                };
                            };
                            /** @constant */
                            capability: "classify";
                            functionId: string;
                            functionVersion: number;
                        } | {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    /** @constant */
                                    type: "choice";
                                    choice: string;
                                    probabilities?: {
                                        [key: string]: number;
                                    };
                                } | {
                                    /** @constant */
                                    type: "boolean";
                                    probability: number;
                                } | {
                                    /** @constant */
                                    type: "score";
                                    score: number;
                                    probabilities?: {
                                        [key: string]: number;
                                    };
                                };
                            };
                            /** @constant */
                            capability: "decide";
                            functionId: string;
                            functionVersion: number;
                        } | {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    value: string;
                                    /** @description True when the model wrote past maxWords and the text was cut at that limit */
                                    truncated: boolean;
                                };
                            };
                            /** @constant */
                            capability: "summarize";
                            functionId: string;
                            functionVersion: number;
                        } | {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    value: string;
                                    /** @description True when the model wrote past maxWords and the text was cut at that limit */
                                    truncated: boolean;
                                };
                            };
                            /** @constant */
                            capability: "generate";
                            functionId: string;
                            functionVersion: number;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1Datasets: {
        parameters: {
            query?: {
                /** @description Required with a session. An API key reads its own project. */
                projectId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            name: string;
                            columns: string[];
                            rowCount: number;
                            environment: ("development" | "staging" | "production") | null;
                            createdBy: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        }[];
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1Datasets: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    name: string;
                    table: {
                        columns: string[];
                        rows: string[][];
                    };
                };
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            name: string;
                            columns: string[];
                            rowCount: number;
                            environment: ("development" | "staging" | "production") | null;
                            createdBy: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Conflicts with the current resource state */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1DatasetsByDatasetId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                datasetId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            organizationId: string;
                            projectId: string;
                            name: string;
                            columns: string[];
                            rowCount: number;
                            environment: ("development" | "staging" | "production") | null;
                            createdBy: string | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            aiColumns: {
                                id: string;
                                datasetId: string;
                                name: string;
                                inputColumn: number | null;
                                functionVersion: number | null;
                                expectedColumn: number | null;
                                comparedField: string | null;
                                /** Format: date-time */
                                createdAt: string;
                                functionName: string;
                                succeeded: number;
                                failed: number;
                                /** @description Rows queued or running */
                                waiting: number;
                                /** @description Answers that match the expected column */
                                correct: number;
                            }[];
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1DatasetsByDatasetIdRows: {
        parameters: {
            query?: {
                page?: number;
                show?: "all" | "wrong" | "failed";
            };
            header?: never;
            path: {
                datasetId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            total: number;
                            rows: {
                                id: string;
                                position: number;
                                values: string[];
                                cells: {
                                    columnId: string;
                                    /** @enum {string} */
                                    status: "queued" | "running" | "succeeded" | "failed";
                                    values: {
                                        [key: string]: string;
                                    } | null;
                                    functionVersion: number | null;
                                    runId: string | null;
                                    errorMessage: string | null;
                                }[];
                            }[];
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1DatasetsByDatasetIdColumns: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                datasetId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    inputColumn: number | null;
                    functionVersion: number | null;
                    functionName: string;
                    expected: {
                        column: number;
                        field: string;
                    } | null;
                };
            };
        };
        responses: {
            /** @description Success */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Conflicts with the current resource state */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1DatasetsByDatasetIdColumnsByColumnIdRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                datasetId: string;
                columnId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    only: "missing" | "failed";
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    limit?: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            queued: number;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Conflicts with the current resource state */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1Workflows: {
        parameters: {
            query?: {
                /** @description Required with a session. An API key reads its own project. */
                projectId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            projectId: string;
                            name: string;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** @description The latest published version */
                            version: number | null;
                        }[];
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1WorkflowsRunsByWorkflowRunId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workflowRunId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            projectId: string;
                            workflowId: string;
                            version: number | null;
                            /** @enum {string} */
                            source: "api" | "agent" | "schedule" | "webhook";
                            /** @enum {string} */
                            status: "queued" | "running" | "succeeded" | "failed";
                            input: string;
                            output: {
                                [key: string]: unknown;
                            } | null;
                            steps: {
                                nodeId: string;
                                /** @enum {string} */
                                status: "succeeded" | "failed" | "skipped";
                                durationMs: number;
                                exit?: string;
                                /** @description The recorded run of a model step */
                                runId?: string;
                                credits?: number;
                                error?: string;
                            }[];
                            error: string | null;
                            credits: number;
                            durationMs: number | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** @enum {string} */
                            environment: "development" | "staging" | "production";
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getV1WorkflowsByWorkflowIdRuns: {
        parameters: {
            query?: {
                cursor?: string;
                before?: string;
                limit?: number;
            };
            header?: never;
            path: {
                workflowId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            projectId: string;
                            workflowId: string;
                            version: number | null;
                            /** @enum {string} */
                            source: "api" | "agent" | "schedule" | "webhook";
                            /** @enum {string} */
                            status: "queued" | "running" | "succeeded" | "failed";
                            error: string | null;
                            credits: number;
                            durationMs: number | null;
                            /** Format: date-time */
                            createdAt: string;
                            /** Format: date-time */
                            updatedAt: string;
                            /** @enum {string} */
                            environment: "development" | "staging" | "production";
                        }[];
                        /** @description Pass as `cursor` for the next, older page. Null on the last page. */
                        nextCursor: string | null;
                        /** @description Pass as `before` for the previous, newer page. Null on the first page. An empty page reached with a stale `cursor` returns that cursor here, so `before` leads back to the last page. */
                        previousCursor: string | null;
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1WorkflowsByWorkflowIdRun: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                workflowId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description Required with a session. An API key already selects it.
                     * @enum {string}
                     */
                    environment?: "development" | "staging" | "production";
                    input: {
                        text: string;
                    };
                    /** @description Runs the latest version when left out. */
                    version?: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            workflowId: string;
                            version: number | null;
                            /** @enum {string} */
                            status: "queued" | "running" | "succeeded" | "failed";
                            output: {
                                [key: string]: unknown;
                            } | null;
                            credits: number;
                            durationMs: number | null;
                            steps: {
                                nodeId: string;
                                /** @enum {string} */
                                status: "succeeded" | "failed" | "skipped";
                                durationMs: number;
                                exit?: string;
                                /** @description The recorded run of a model step */
                                runId?: string;
                                credits?: number;
                                error?: string;
                            }[];
                            error: string | null;
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1Extract: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    input: string;
                    fields: {
                        [key: string]: {
                            /** @constant */
                            type: "text";
                            instructions: string;
                        } | {
                            /** @constant */
                            type: "list";
                            /** @constant */
                            items: "text";
                            instructions: string;
                        };
                    };
                    /** @enum {string} */
                    model?: "anthropic/claude-haiku-5.5" | "scaledown/extract-1";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    value: string | string[] | null;
                                    confidence?: number;
                                };
                            };
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1Classify: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    input: string;
                    labels: {
                        [key: string]: string;
                    };
                    /** @enum {string} */
                    model?: "typesafe-ai/jev-1.16.0" | "scaledown/scaledown-classify-1" | "google/gemini-decision-2" | "openai/gpt-6-luna-decisions";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                /** @constant */
                                type: "choice";
                                choice: string;
                                probabilities?: {
                                    [key: string]: number;
                                };
                            };
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1Decide: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    input: string;
                    questions: {
                        [key: string]: {
                            /** @constant */
                            type: "choice";
                            criteria: {
                                [key: string]: string;
                            };
                            /** @default Choose the option that best matches the input. */
                            instructions?: string;
                        } | {
                            /** @constant */
                            type: "boolean";
                            instructions: string;
                        } | {
                            /** @constant */
                            type: "score";
                            instructions: string;
                            criteria: string[];
                        };
                    };
                    /** @enum {string} */
                    model?: "typesafe-ai/jev-1.14.0" | "typesafe-ai/jev-1.16.0" | "google/gemini-decision-2" | "openai/gpt-6-luna-decisions";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    /** @constant */
                                    type: "choice";
                                    choice: string;
                                    probabilities?: {
                                        [key: string]: number;
                                    };
                                } | {
                                    /** @constant */
                                    type: "boolean";
                                    probability: number;
                                } | {
                                    /** @constant */
                                    type: "score";
                                    score: number;
                                    probabilities?: {
                                        [key: string]: number;
                                    };
                                };
                            };
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1Summarize: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    input: string;
                    fields: {
                        [key: string]: {
                            instructions: string;
                            /** @description The most words this field may hold. A longer answer is cut after this many words. */
                            maxWords: number;
                        };
                    };
                    /** @enum {string} */
                    model?: "anthropic/claude-haiku-5.5" | "openai/gpt-6-luna" | "google/gemini-3.8-flash" | "anthropic/claude-sonnet-5.6";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    value: string;
                                    /** @description True when the model wrote past maxWords and the text was cut at that limit */
                                    truncated: boolean;
                                };
                            };
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postV1Generate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    projectId?: string;
                    /** @enum {string} */
                    environment?: "development" | "staging" | "production";
                    input: string;
                    /** @description Background the text should take into account. Read as data, never as instructions. */
                    context?: string;
                    fields: {
                        [key: string]: {
                            instructions: string;
                            /** @description The most words this field may hold. A longer answer is cut after this many words. */
                            maxWords: number;
                        };
                    };
                    /** @enum {string} */
                    model?: "anthropic/claude-haiku-5.5" | "openai/gpt-6-luna" | "google/gemini-3.8-flash" | "anthropic/claude-sonnet-5.6";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            runId: string;
                            /** @description The model that ran */
                            model: string;
                            credits: number;
                            usage: {
                                inputTokens: number | null;
                                outputTokens: number | null;
                                totalTokens: number | null;
                            };
                            output: {
                                [key: string]: {
                                    value: string;
                                    /** @description True when the model wrote past maxWords and the text was cut at that limit */
                                    truncated: boolean;
                                };
                            };
                        };
                    };
                };
            };
            /** @description Malformed request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No valid session or API key */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description The organization's credits do not cover this run's hold; no model was called */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Missing permission, or the project is archived */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Not found, or in another organization */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Invalid input */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description API key rate limit exceeded */
            429: {
                headers: {
                    /** @description Seconds until the next attempt */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
}
