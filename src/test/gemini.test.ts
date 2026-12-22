import { afterEach, describe, expect, it, vi } from "vitest";
import { analyzeStepWithGemini } from "@/lib/gemini";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Gemini step analysis", () => {
  it("sends step context with JSON response configuration and parses both analysis fields", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      root_cause: "The result lacks evidence.",
                      recommended_fix: "Require citations before approval.",
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      analyzeStepWithGemini("test-key", {
        title: "Final Synthesis",
        input: "Summarize audit",
        output: { status: "complete" },
        tokens: 42,
        confidence: 0.8,
      }),
    ).resolves.toEqual({
      root_cause: "The result lacks evidence.",
      recommended_fix: "Require citations before approval.",
    });

    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    );
    expect(options.method).toBe("POST");
    expect(new Headers(options.headers).get("x-goog-api-key")).toBe("test-key");
    const body = JSON.parse(String(options.body));
    expect(body.generationConfig.responseMimeType).toBe("application/json");
    expect(body.contents[0].parts[0].text).toContain("Final Synthesis");
    expect(body.contents[0].parts[0].text).toContain("Confidence score: 0.8");
  });

  it("surfaces provider and invalid response errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ error: { message: "Invalid API key." } }), { status: 400 }),
        )
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              candidates: [{ content: { parts: [{ text: '{"root_cause":"No result"}' }] } }],
            }),
            { status: 200 },
          ),
        ),
    );

    const input = { title: "Step", input: "Input", output: {}, tokens: 0, confidence: null };
    await expect(analyzeStepWithGemini("bad-key", input)).rejects.toThrow("Invalid API key.");
    await expect(analyzeStepWithGemini("test-key", input)).rejects.toThrow("incomplete analysis");
  });
});
