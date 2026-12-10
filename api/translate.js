import process from "node:process";

const SUPPORTED_LANGUAGES = ["en", "de", "es", "fr", "it", "pl"];

const MAX_TEXT_LENGTH = 2000;

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const apiKey = process.env.DEEPL_API_KEY?.trim();

    if (!apiKey) {
      return Response.json(
        { error: "API key is not configured" },
        { status: 500 },
      );
    }

    try {
      const body = await request.json();

      const text = typeof body?.text === "string" ? body.text.trim() : "";

      const from = body?.from;
      const to = body?.to;

      if (
        !text ||
        text.length > MAX_TEXT_LENGTH ||
        !SUPPORTED_LANGUAGES.includes(from) ||
        !SUPPORTED_LANGUAGES.includes(to)
      ) {
        return Response.json(
          { error: "Invalid translation parameters" },
          { status: 400 },
        );
      }

      if (from === to) {
        return Response.json({ translation: text });
      }

      const baseUrl = apiKey.endsWith(":fx")
        ? "https://api-free.deepl.com"
        : "https://api.deepl.com";

      const response = await fetch(`${baseUrl}/v2/translate`, {
        method: "POST",
        headers: {
          Authorization: `DeepL-Auth-Key ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: [text],
          source_lang: from.toUpperCase(),
          target_lang: to === "en" ? "EN-GB" : to.toUpperCase(),
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        console.error("DeepL API status:", response.status);

        return Response.json(
          {
            error: "DeepL translation failed",
            providerStatus: response.status,
          },
          { status: 502 },
        );
      }

      const data = await response.json();

      const translation = data.translations?.[0]?.text;

      if (!translation) {
        return Response.json({ error: "Empty translation" }, { status: 502 });
      }

      return Response.json({ translation });
    } catch (error) {
      console.error("Translation error:", error.name);

      return Response.json(
        { error: "Translation request failed" },
        { status: 500 },
      );
    }
  },
};
