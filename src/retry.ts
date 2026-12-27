const BASE_DELAY_MS = 500;
const LONGEST_WAIT_MS = 30_000;
const passingFailures = [500, 502, 503, 504];

function pause(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const stop = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", stop);
      resolve();
    }, ms);
    if (signal.aborted) stop();
    else signal.addEventListener("abort", stop, { once: true });
  });
}

function waitFor(response: Response | undefined, attempt: number) {
  const seconds = Number(response?.headers.get("retry-after") ?? Number.NaN);
  return Number.isFinite(seconds) ? seconds * 1_000 : BASE_DELAY_MS * 2 ** attempt;
}

export function createRetryingFetch(send: typeof fetch, maxRetries: number) {
  return async (request: Request): Promise<Response> => {
    const safeToRepeat = request.method === "GET";

    for (let attempt = 0; ; attempt++) {
      const last = attempt >= maxRetries;
      let response: Response | undefined;
      try {
        response = await send(request.clone());
      } catch (error) {
        if (last || !safeToRepeat || request.signal.aborted) throw error;
      }

      const wait = waitFor(response, attempt);
      if (response) {
        const refused = response.status === 429;
        const mayPass = refused || (safeToRepeat && passingFailures.includes(response.status));
        if (last || !mayPass || wait > LONGEST_WAIT_MS) return response;
        await response.body?.cancel();
      }
      await pause(wait, request.signal);
    }
  };
}
