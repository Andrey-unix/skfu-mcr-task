import test from "node:test";
import assert from "node:assert/strict";
import { getIpApi } from "../entities/ip/api/getIpApi.ts";

function response(payload, options = {}) {
  return {
    ok: options.ok ?? true,
    status: options.status ?? 200,
    json: async () => payload
  };
}

test("returns a parsed IP address", async () => {
  const result = await getIpApi(async (url, init) => {
    assert.equal(url, "https://api.ipify.org?format=json");
    assert.equal(init?.method, "GET");
    return response({ ip: "203.0.113.42" });
  });
  assert.deepEqual(result, { ip: "203.0.113.42" });
});

test("trims whitespace around the IP address", async () => {
  const result = await getIpApi(async () => response({ ip: "  203.0.113.8  " }));
  assert.equal(result.ip, "203.0.113.8");
});

test("rejects unsuccessful HTTP responses with a readable message", async () => {
  await assert.rejects(
    () => getIpApi(async () => response({}, { ok: false, status: 503 })),
    /временно недоступен/
  );
});

test("rejects malformed API payloads", async () => {
  await assert.rejects(() => getIpApi(async () => response({ address: "203.0.113.8" })), /распознать IP/);
});

test("rejects an empty IP address", async () => {
  await assert.rejects(() => getIpApi(async () => response({ ip: "   " })), /распознать IP/);
});

test("converts network failures into a readable message", async () => {
  await assert.rejects(
    () => getIpApi(async () => { throw new TypeError("Network request failed"); }),
    /Проверьте интернет/
  );
});

test("reports invalid JSON responses clearly", async () => {
  await assert.rejects(
    () => getIpApi(async () => ({ ok: true, status: 200, json: async () => { throw new SyntaxError("bad json"); } })),
    /некорректный ответ/
  );
});
