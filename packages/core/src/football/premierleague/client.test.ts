import { describe, expect, it, onTestFinished, vi } from "vitest";
import { ProviderError } from "../../http/errors";
import { htmlPage, jsonBody, serve, statusOnly } from "../../http/fakeFetch";
import { fetchPlFixture } from "./client";

describe("Premier League client", () => {
  it("reads a web page in place of JSON as NOT_JSON", async () => {
    serve(htmlPage);
    await expect(fetchPlFixture(1)).rejects.toMatchObject({
      name: "ProviderError",
      code: "NOT_JSON",
      message: expect.stringContaining("Premier League /fixtures/1"),
    });
  });

  it("throws a failing status with the message it has always had", async () => {
    serve(statusOnly(404));
    const error = await fetchPlFixture(1).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ProviderError);
    expect(error).toMatchObject({ code: "404", message: "Premier League /fixtures/1?altIds=true → 404" });
  });

  it("refuses a JSON string or null where an object belongs", async () => {
    serve(jsonBody("maintenance"));
    await expect(fetchPlFixture(1)).rejects.toMatchObject({ code: "WRONG_SHAPE", kind: "malformed", message: "Premier League /fixtures/1?altIds=true → a string, not an object" });
    serve(jsonBody(null));
    await expect(fetchPlFixture(1)).rejects.toMatchObject({ code: "WRONG_SHAPE", message: "Premier League /fixtures/1?altIds=true → null, not an object" });
  });

  it("asks a fixture for its men's Opta ids, without which no man joins to FPL", async () => {
    const asked: string[] = [];
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });
    vi.stubGlobal("fetch", async (url: string) => (asked.push(String(url)), new Response("{}", { status: 200 })));
    await fetchPlFixture(129041);
    expect(asked).toEqual([expect.stringMatching(/\/fixtures\/129041\?altIds=true$/u)]);
  });
});
