import type { components } from "./schema.js";

type ErrorBody = components["schemas"]["Error"];

export type RunitiveErrorCode =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "invalid"
  | "rate_limited"
  | "insufficient_credits"
  | "plan_required"
  | "model_failed"
  | "unavailable"
  | "internal"
  | "unknown";

export class RunitiveError extends Error {
  override readonly name = "RunitiveError";
  readonly status: number;
  readonly code: RunitiveErrorCode | (string & {});

  constructor(status: number, body?: ErrorBody) {
    super(body?.error?.message ?? `The API answered ${status}`);
    this.status = status;
    this.code = body?.error?.code ?? "unknown";
  }
}
