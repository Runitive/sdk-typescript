import { writeFile } from "node:fs/promises";
import openapiTS, { astToString, type OpenAPI3 } from "openapi-typescript";

const source = process.argv[2] ?? "http://localhost:8787/openapi.json";
const response = await fetch(source);
if (!response.ok) throw new Error(`${source} answered ${response.status}`);
const spec: OpenAPI3 = await response.json();

const methods = ["get", "post", "put", "patch", "delete"] as const;

for (const [path, item] of Object.entries(spec.paths ?? {})) {
  if ("$ref" in item) continue;
  for (const method of methods) {
    const operation = item[method];
    if (!operation || "$ref" in operation) continue;
    if (!operation.security?.some((scheme) => "apiKey" in scheme)) delete item[method];
  }
  if (!methods.some((method) => item[method])) delete spec.paths?.[path];
}

const types = await openapiTS(spec, { defaultNonNullable: false });
await writeFile(new URL("../src/schema.ts", import.meta.url), astToString(types));
