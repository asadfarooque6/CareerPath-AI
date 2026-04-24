const OpenAI = require("openai");

let client;
let clientMode = "openai";
const AI_RESULT_LIMIT = Number(process.env.AI_RESULT_LIMIT) || 3;

function resolveProviderConfig() {
  const apiKey = process.env.OPENAI_API_KEY;
  const explicitBaseUrl = process.env.OPENAI_BASE_URL;
  const isGeminiKey = typeof apiKey === "string" && apiKey.startsWith("AIza");
  const isGroqKey = typeof apiKey === "string" && apiKey.startsWith("gsk_");

  if (explicitBaseUrl) {
    return {
      apiKey,
      baseURL: explicitBaseUrl,
      mode: explicitBaseUrl.includes("generativelanguage.googleapis.com")
        ? "gemini"
        : explicitBaseUrl.includes("api.groq.com")
          ? "groq"
        : "openai"
    };
  }

  if (isGeminiKey) {
    return {
      apiKey,
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
      mode: "gemini"
    };
  }

  if (isGroqKey) {
    return {
      apiKey,
      baseURL: "https://api.groq.com/openai/v1",
      mode: "groq"
    };
  }

  return {
    apiKey,
    baseURL: undefined,
    mode: "openai"
  };
}

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing. Add it to backend/.env.");
  }
  if (!client) {
    const providerConfig = resolveProviderConfig();
    clientMode = providerConfig.mode;
    client = new OpenAI({
      apiKey: providerConfig.apiKey,
      baseURL: providerConfig.baseURL
    });
  }
  return client;
}

function buildPrompt(userInput) {
  return `User input: ${userInput}

Generate up to ${AI_RESULT_LIMIT} relevant tech career suggestions.

Return ONLY valid JSON in this format:
{
"careers": [
  {
    "title": "",
    "description": "",
    "requiredSkills": [],
    "salary": "₹X,XX,XXX - ₹X,XX,XXX",
    "roadmap": [
      {
        "step": 1,
        "title": "",
        "description": "",
        "resource": ""
      }
    ]
  }
]
}

Rules:

* Careers must be realistic
* Keep suggestions tightly relevant to the user's text
* At least one key term from user input should clearly match each suggestion
* Salary must be in INR
* Roadmap must have 4–6 steps
* Include real learning resources (YouTube, docs, courses)
* No explanation outside JSON`;
}

function safeParseJson(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("OpenAI returned an empty response.");
  }

  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");

  try {
    return JSON.parse(cleaned);
  } catch (primaryError) {
    const firstStart = cleaned.search(/[\[{]/);
    if (firstStart === -1) {
      throw primaryError;
    }

    const openingChar = cleaned[firstStart];
    const closingChar = openingChar === "[" ? "]" : "}";
    let depth = 0;
    let inString = false;
    let escapeNext = false;

    for (let index = firstStart; index < cleaned.length; index += 1) {
      const char = cleaned[index];

      if (escapeNext) {
        escapeNext = false;
        continue;
      }

      if (char === "\\") {
        escapeNext = true;
        continue;
      }

      if (char === "\"") {
        inString = !inString;
        continue;
      }

      if (inString) {
        continue;
      }

      if (char === openingChar) {
        depth += 1;
      } else if (char === closingChar) {
        depth -= 1;
        if (depth === 0) {
          const slice = cleaned.slice(firstStart, index + 1);
          return JSON.parse(slice);
        }
      }
    }

    throw primaryError;
  }
}

function normalizeAiResponse(payload) {
  if (!Array.isArray(payload)) {
    throw new Error("OpenAI response is not a valid array.");
  }

  return payload
    .filter((item) => item && item.title && item.description)
    .slice(0, AI_RESULT_LIMIT)
    .map((item) => ({
      title: String(item.title).trim(),
      description: String(item.description).trim(),
      requiredSkills: Array.isArray(item.requiredSkills)
        ? item.requiredSkills.map((skill) => String(skill).trim()).filter(Boolean)
        : [],
      salary: String(item.salary || "").trim(),
      roadmap: Array.isArray(item.roadmap)
        ? item.roadmap.slice(0, 8).map((step, index) => ({
            step: Number(step.step) || index + 1,
            title: String(step.title || "").trim(),
            description: String(step.description || "").trim(),
            resource: String(step.resource || "").trim()
          }))
        : []
    }));
}

async function getAiCareerRecommendations(userInput) {
  try {
    const aiClient = getClient();
    const model =
      process.env.OPENAI_MODEL ||
      (clientMode === "gemini"
        ? "gemini-2.0-flash"
        : clientMode === "groq"
          ? "llama-3.1-8b-instant"
          : "gpt-4.1-mini");

    const response = await aiClient.chat.completions.create({
      model,
      messages: [{ role: "user", content: buildPrompt(userInput) }],
      response_format: { type: "json_object" },
      temperature: 0.2,
      max_tokens: 3500
    });

    const content = response.choices?.[0]?.message?.content;
    let parsed;

    try {
      parsed = safeParseJson(content);
      if (!Array.isArray(parsed) && Array.isArray(parsed.careers)) {
        parsed = parsed.careers;
      }
    } catch (parseError) {
      throw new Error(`Failed to parse OpenAI JSON response: ${parseError.message}`);
    }

    return normalizeAiResponse(parsed);
  } catch (error) {
    throw new Error(`AI fallback failed: ${error.message}`);
  }
}

module.exports = { getAiCareerRecommendations };
