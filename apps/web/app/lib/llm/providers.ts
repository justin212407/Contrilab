/**
 * Multi-provider LLM system with automatic fallbacks
 * Prioritizes Groq models by rate limits, then Gemini
 *
 * Provider Priority & Rate Limits:
 * 1. Groq High-End: llama-3.3-70b-versatile (1k requests/day)
 * 2. Groq Fast: llama-3.1-8b-instant (14.4k requests/day)
 * 3. Groq Efficient: gemma2-9b-it (14.4k requests/day)
 * 4. Gemini: gemini-2.0-flash-exp (15 requests/minute)
 *
 * If one provider fails, automatically tries the next one.
 * All providers use free-tier models with working endpoints.
 * Returns helpful error messages and provider info if all fail.
 */

export interface JSONSchema {
  type: string;
  properties?: Record<string, unknown>;
  required?: string[];
  items?: JSONSchema;
  [key: string]: unknown;
}

export interface LLMProvider {
  name: string;
  priority: number;
  isAvailable: () => boolean;
  generateText: (prompt: string, systemPrompt?: string, options?: GenerationOptions) => Promise<string>;
  generateStructured: (prompt: string, systemPrompt: string, schema: JSONSchema) => Promise<Record<string, unknown>>;
}

export interface GenerationOptions {
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  topK?: number;
}

export interface LLMResponse {
  content: string;
  provider: string;
  success: boolean;
  error?: string;
}

class GeminiProvider implements LLMProvider {
  name = "Gemini";
  priority = 4;

  isAvailable(): boolean {
    return !!process.env.GEMINI_API_KEY;
  }

  async generateText(prompt: string, systemPrompt?: string, options: GenerationOptions = {}): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Gemini API key not configured");

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      ...(systemPrompt && {
        systemInstruction: { parts: [{ text: systemPrompt }] },
      }),
      generationConfig: {
        temperature: options.temperature ?? 0.7,
        topK: options.topK ?? 40,
        topP: options.topP ?? 0.95,
        maxOutputTokens: options.maxTokens ?? 1000,
      },
      safetySettings: [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
      ],
    };

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Contrilab/1.0",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorText}`);
    }

    const result = await response.json();
    const content = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("No content received from Gemini API");
    }

    return content.trim();
  }

  async generateStructured(prompt: string, systemPrompt: string, schema: JSONSchema): Promise<Record<string, unknown>> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("Gemini API key not configured");

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        temperature: 0.1,
        topK: 1,
        topP: 0.8,
        maxOutputTokens: 200,
        responseMimeType: "application/json",
        responseSchema: schema,
      },
      safetySettings: [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
      ],
    };

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Contrilab/1.0",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorText}`);
    }

    const result = await response.json();
    const content = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("No content received from Gemini API");
    }

    return JSON.parse(content);
  }
}

class GroqHighEndProvider implements LLMProvider {
  name = "Groq High-End";
  priority = 1;

  isAvailable(): boolean {
    return !!process.env.GROQ_API_KEY;
  }

  async generateText(prompt: string, systemPrompt?: string, options: GenerationOptions = {}): Promise<string> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("Groq API key not configured");

    const messages = [];
    if (systemPrompt) {
      messages.push({ role: "system", content: systemPrompt });
    }
    messages.push({ role: "user", content: prompt });

    const payload = {
      model: "llama-3.3-70b-versatile",
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 1000,
      top_p: options.topP ?? 0.95,
    };

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq High-End API error (${response.status}): ${errorText}`);
    }

    const result = await response.json();
    return result.choices?.[0]?.message?.content?.trim() || "";
  }

  async generateStructured(prompt: string, systemPrompt: string, schema: JSONSchema): Promise<Record<string, unknown>> {
    const structuredPrompt = `${prompt}\n\nRespond with valid JSON that matches this schema: ${JSON.stringify(schema, null, 2)}`;

    const text = await this.generateText(structuredPrompt, systemPrompt, { temperature: 0.1 });

    try {
      return JSON.parse(text);
    } catch {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error("Failed to parse JSON response from Groq High-End");
    }
  }
}

class GroqFastProvider implements LLMProvider {
  name = "Groq Fast";
  priority = 2;

  isAvailable(): boolean {
    return !!process.env.GROQ_API_KEY;
  }

  async generateText(prompt: string, systemPrompt?: string, options: GenerationOptions = {}): Promise<string> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("Groq API key not configured");

    const messages = [];
    if (systemPrompt) {
      messages.push({ role: "system", content: systemPrompt });
    }
    messages.push({ role: "user", content: prompt });

    const payload = {
      model: "llama-3.1-8b-instant",
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 1000,
      top_p: options.topP ?? 0.95,
    };

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq Fast API error (${response.status}): ${errorText}`);
    }

    const result = await response.json();
    return result.choices?.[0]?.message?.content?.trim() || "";
  }

  async generateStructured(prompt: string, systemPrompt: string, schema: JSONSchema): Promise<Record<string, unknown>> {
    const structuredPrompt = `${prompt}\n\nRespond with valid JSON that matches this schema: ${JSON.stringify(schema, null, 2)}`;

    const text = await this.generateText(structuredPrompt, systemPrompt, { temperature: 0.1 });

    try {
      return JSON.parse(text);
    } catch {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error("Failed to parse JSON response from Groq Fast");
    }
  }
}

class GroqEfficientProvider implements LLMProvider {
  name = "Groq Efficient";
  priority = 3;

  isAvailable(): boolean {
    return !!process.env.GROQ_API_KEY;
  }

  async generateText(prompt: string, systemPrompt?: string, options: GenerationOptions = {}): Promise<string> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("Groq API key not configured");

    const messages = [];
    if (systemPrompt) {
      messages.push({ role: "system", content: systemPrompt });
    }
    messages.push({ role: "user", content: prompt });

    const payload = {
      model: "gemma2-9b-it",
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 1000,
      top_p: options.topP ?? 0.95,
    };

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq Efficient API error (${response.status}): ${errorText}`);
    }

    const result = await response.json();
    return result.choices?.[0]?.message?.content?.trim() || "";
  }

  async generateStructured(prompt: string, systemPrompt: string, schema: JSONSchema): Promise<Record<string, unknown>> {
    const structuredPrompt = `${prompt}\n\nRespond with valid JSON that matches this schema: ${JSON.stringify(schema, null, 2)}`;

    const text = await this.generateText(structuredPrompt, systemPrompt, { temperature: 0.1 });

    try {
      return JSON.parse(text);
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error("Failed to parse JSON response from Groq Efficient");
    }
  }
}

// Provider registry
const providers: LLMProvider[] = [
  new GroqHighEndProvider(),
  new GroqFastProvider(),
  new GroqEfficientProvider(),
  new GeminiProvider(),
];

/**
 * Generate text using the first available provider
 */
export async function generateText(
  prompt: string,
  systemPrompt?: string,
  options: GenerationOptions = {}
): Promise<LLMResponse> {
  const availableProviders = providers.filter((p) => p.isAvailable()).sort((a, b) => a.priority - b.priority);

  if (availableProviders.length === 0) {
    return {
      content: "",
      provider: "none",
      success: false,
      error: "No LLM providers available. Please configure API keys for GROQ_API_KEY or GEMINI_API_KEY.",
    };
  }

  let lastError = null;
  for (const provider of availableProviders) {
    try {
      console.log(`Trying ${provider.name} for text generation...`);
      const content = await provider.generateText(prompt, systemPrompt, options);
      console.log(`${provider.name} succeeded`);
      return {
        content,
        provider: provider.name,
        success: true,
      };
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      console.warn(`${provider.name} failed:`, lastError);
      continue;
    }
  }

  return {
    content: "",
    provider: availableProviders[availableProviders.length - 1]?.name || "none",
    success: false,
    error: lastError || "All providers failed",
  };
}

/**
 * Generate structured JSON response using the first available provider
 */
export async function generateStructured(
  prompt: string,
  systemPrompt: string,
  schema: JSONSchema
): Promise<LLMResponse & { data?: Record<string, unknown> }> {
  const availableProviders = providers.filter((p) => p.isAvailable()).sort((a, b) => a.priority - b.priority);

  if (availableProviders.length === 0) {
    return {
      content: "",
      provider: "none",
      success: false,
      error: "No LLM providers available. Please configure API keys for GROQ_API_KEY or GEMINI_API_KEY.",
    };
  }

  for (const provider of availableProviders) {
    try {
      console.log(`Trying ${provider.name} for structured generation...`);
      const data = await provider.generateStructured(prompt, systemPrompt, schema);

      console.log(`${provider.name} succeeded`);
      return {
        content: JSON.stringify(data),
        data,
        provider: provider.name,
        success: true,
      };
    } catch (error) {
      console.warn(`${provider.name} failed:`, error instanceof Error ? error.message : String(error));

      // If this is the last provider, return the error
      if (provider === availableProviders[availableProviders.length - 1]) {
        return {
          content: "",
          provider: provider.name,
          success: false,
          error: error instanceof Error ? error.message : String(error),
        };
      }

      // Otherwise, continue to next provider
      continue;
    }
  }

  return {
    content: "",
    provider: "none",
    success: false,
    error: "All providers failed",
  };
}

/**
 * Get the list of available providers
 */
export function getAvailableProviders(): string[] {
  return providers
    .filter((p) => p.isAvailable())
    .sort((a, b) => a.priority - b.priority)
    .map((p) => p.name);
}

/**
 * Check if any providers are available
 */
export function hasAvailableProviders(): boolean {
  return providers.some((p) => p.isAvailable());
}
