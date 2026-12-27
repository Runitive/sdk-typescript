import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import { Runitive, RunitiveError } from "../src/index.js";

const usage = { inputTokens: 40, outputTokens: 8, totalTokens: 48 };
const ran = { runId: "run_1", model: "some/model", credits: 1, usage };

const answer = (body: unknown, init?: ResponseInit) => Response.json(body, init);
const failure = (status: number, code: string, headers?: HeadersInit) =>
  answer({ error: { code, message: `It was ${code}` } }, { status, headers });

function setup(...replies: (Response | Error)[]) {
  const requests: Request[] = [];
  const send = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    requests.push(new Request(input, init));
    const reply = replies.shift();
    if (!reply) throw new Error("No reply left");
    if (reply instanceof Error) throw reply;
    return reply;
  });
  const runitive = new Runitive({ apiKey: "rt_test", baseUrl: "https://api.test", fetch: send });
  return { runitive, requests };
}

const classifyRequest = { input: "Charged twice", labels: { billing: "Money", other: "Rest" } };

describe("setup", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("reads the key and address from the environment", () => {
    vi.stubEnv("RUNITIVE_API_KEY", "rt_env");
    vi.stubEnv("RUNITIVE_API_URL", "https://api.test");
    expect(() => new Runitive()).not.toThrow();
  });

  it("names the missing setting", () => {
    vi.stubEnv("RUNITIVE_API_KEY", undefined);
    vi.stubEnv("RUNITIVE_API_URL", undefined);
    expect(() => new Runitive({ baseUrl: "https://api.test" })).toThrow("RUNITIVE_API_KEY");
    expect(() => new Runitive({ apiKey: "rt_test" })).toThrow("RUNITIVE_API_URL");
  });
});

describe("requests", () => {
  it("sends the key and body, and types the output from the fields", async () => {
    const output = { total: { value: "EUR 310", confidence: 0.98 }, items: { value: ["Desk"] } };
    const { runitive, requests } = setup(answer({ data: { ...ran, output } }));
    const body = {
      input: "Total: EUR 310",
      fields: {
        total: { type: "text", instructions: "The total" },
        items: { type: "list", items: "text", instructions: "What was bought" },
      },
    } as const;

    const run = await runitive.extract(body);

    expect(run.output).toEqual(output);
    expectTypeOf(run.output.total.value).toEqualTypeOf<string | null>();
    expectTypeOf(run.output.items.value).toEqualTypeOf<string[] | null>();
    const [request] = requests;
    expect(request?.method).toBe("POST");
    expect(request?.url).toBe("https://api.test/v1/extract");
    expect(request?.headers.get("authorization")).toBe("Bearer rt_test");
    expect(await request?.json()).toEqual(body);
  });

  it("types choices from labels and questions", async () => {
    const { runitive } = setup(
      answer({ data: { ...ran, output: { type: "choice", choice: "billing" } } }),
      answer({
        data: {
          ...ran,
          output: {
            team: { type: "choice", choice: "sales" },
            urgent: { type: "boolean", probability: 0.2 },
          },
        },
      }),
    );

    const classified = await runitive.classify(classifyRequest);
    expectTypeOf(classified.output.choice).toEqualTypeOf<"billing" | "other">();

    const decided = await runitive.decide({
      input: "Hello",
      questions: {
        team: { type: "choice", criteria: { sales: "Buying", support: "Help" } },
        urgent: { type: "boolean", instructions: "Is it urgent?" },
      },
    });
    expectTypeOf(decided.output.team.choice).toEqualTypeOf<"sales" | "support">();
    expectTypeOf(decided.output.urgent.probability).toEqualTypeOf<number>();
  });

  it("runs a function by name", async () => {
    const output = { amount: { value: "12", confidence: 0.9 } };
    const { runitive, requests } = setup(
      answer({
        data: { ...ran, capability: "extract", functionId: "f", functionVersion: 3, output },
      }),
    );
    const run = await runitive.functions.run("refund-fields", { input: "Hi", version: 3 });

    expect(requests[0]?.url).toBe("https://api.test/v1/functions/refund-fields/run");
    if (run.capability !== "extract") throw new Error("Wrong capability");
    expect(run.output.amount?.value).toBe("12");
  });

  it("follows every page", async () => {
    const { runitive, requests } = setup(
      answer({ data: [{ id: "run_2" }], nextCursor: "older", previousCursor: null }),
      answer({ data: [{ id: "run_1" }], nextCursor: null, previousCursor: "newer" }),
    );
    const ids: string[] = [];
    for await (const run of runitive.runs.listAll({ status: "failed" })) ids.push(run.id);

    expect(ids).toEqual(["run_2", "run_1"]);
    expect(requests.map(({ url }) => new URL(url).search)).toEqual([
      "?status=failed",
      "?status=failed&cursor=older",
    ]);
  });
});

describe("failures", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  async function outcome(pending: Promise<unknown>) {
    const settled = pending.catch((error: unknown) => error);
    await vi.runAllTimersAsync();
    return settled;
  }

  it("throws the API's code and message", async () => {
    const { runitive } = setup(failure(402, "insufficient_credits"));
    const error = await outcome(runitive.classify(classifyRequest));
    expect(error).toBeInstanceOf(RunitiveError);
    expect(error).toMatchObject({
      status: 402,
      code: "insufficient_credits",
      message: "It was insufficient_credits",
    });
  });

  it.each([
    ["HTML", new Response("<h1>Bad gateway</h1>", { status: 502 })],
    ["no body", new Response(null, { status: 502, headers: { "content-length": "0" } })],
  ])("throws a RunitiveError when a proxy answers with %s", async (_label, reply) => {
    const { runitive } = setup(reply);
    const error = await outcome(runitive.classify(classifyRequest));
    expect(error).toBeInstanceOf(RunitiveError);
    expect(error).toMatchObject({ status: 502, code: "unknown" });
  });

  it("never repeats a run that may have started", async () => {
    const failed = setup(failure(502, "model_failed"));
    await outcome(failed.runitive.classify(classifyRequest));
    expect(failed.requests).toHaveLength(1);

    const dropped = setup(new TypeError("fetch failed"));
    expect(await outcome(dropped.runitive.classify(classifyRequest))).toBeInstanceOf(TypeError);
    expect(dropped.requests).toHaveLength(1);
  });

  it("repeats a rate-limited run with its body after the wait it was given", async () => {
    const { runitive, requests } = setup(
      failure(429, "rate_limited", { "retry-after": "2" }),
      answer({ data: { ...ran, output: { type: "choice", choice: "billing" } } }),
    );
    const pending = runitive.classify(classifyRequest);
    await vi.advanceTimersByTimeAsync(1_900);
    expect(requests).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(200);
    await expect(pending).resolves.toMatchObject({ runId: "run_1" });
    expect(await requests[1]?.json()).toEqual(classifyRequest);
  });

  it("gives up at once when the wait is too long", async () => {
    const { runitive, requests } = setup(failure(429, "rate_limited", { "retry-after": "3600" }));
    expect(await outcome(runitive.classify(classifyRequest))).toMatchObject({ status: 429 });
    expect(requests).toHaveLength(1);
  });

  it("repeats a read after a dropped connection and a server error", async () => {
    const { runitive, requests } = setup(
      new TypeError("fetch failed"),
      failure(503, "unavailable"),
      answer({ data: [] }),
    );
    expect(await outcome(runitive.functions.list())).toEqual([]);
    expect(requests).toHaveLength(3);
  });

  it("stops waiting when the caller aborts", async () => {
    const { runitive, requests } = setup(failure(429, "rate_limited", { "retry-after": "20" }));
    const controller = new AbortController();
    const pending = runitive.classify(classifyRequest, { signal: controller.signal });
    const settled = pending.catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(100);
    controller.abort();
    expect(await settled).toMatchObject({ name: "AbortError" });
    expect(requests).toHaveLength(1);
  });
});

it("times out", async () => {
  const runitive = new Runitive({
    apiKey: "rt_test",
    baseUrl: "https://api.test",
    fetch: (input, init) =>
      new Promise((_resolve, reject) => {
        const { signal } = new Request(input, init);
        signal.addEventListener("abort", () => reject(signal.reason));
      }),
  });
  await expect(runitive.functions.list({ timeoutMs: 20 })).rejects.toMatchObject({
    name: "TimeoutError",
  });
});
