import Groq from "groq-sdk";
import { z } from "zod";

interface AIRequest<T extends z.ZodType> {
    systemPrompt: string;
    userPrompt: string;
    schema: T;
    schemaName: string;
}

const primary = z.enum(["ollama", "groq"]).parse(process.env.AI_PROVIDER ?? "ollama");
const groq = primary === "groq" && process.env.GROQ_API_KEY?.trim()
    ? new Groq({ apiKey: process.env.GROQ_API_KEY, timeout: 45000, maxRetries: 0 })
    : null;

export async function generateAIResponse<T extends z.ZodType>(
    { systemPrompt, userPrompt, schema, schemaName }: AIRequest<T>
): Promise<z.infer<T>> {
    const jsonSchema = z.toJSONSchema(schema);
    const messages = [
        { role: "system" as const, content: systemPrompt },
        { role: "user" as const, content: userPrompt }
    ];

    async function askGroq() {
        if (!groq) throw new Error("Groq unavailable");
        const response = await groq.chat.completions.create({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
            messages,
            response_format: {
                type: "json_schema",
                json_schema: { name: schemaName, strict: false, schema: jsonSchema }
            }
        });
        return response.choices[0]?.message.content;
    }

    async function askOllama() {
        const url = new URL(process.env.OLLAMA_HOST || "http://127.0.0.1:11434");
        const cloud = url.origin === "https://ollama.com";
        if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "host.docker.internal", "[::1]"].includes(url.hostname)) {
            throw new Error("Remote Ollama requires HTTPS");
        }
        const headers: Record<string, string> = { "Content-Type": "application/json" };
        if (cloud && !process.env.OLLAMA_API_KEY) throw new Error("Missing Ollama key");
        if (cloud) headers.Authorization = `Bearer ${process.env.OLLAMA_API_KEY}`;
        const response = await fetch(new URL("/api/chat", url), {
            method: "POST", headers, redirect: "error",
            signal: AbortSignal.timeout(120000),
            body: JSON.stringify({
                model: process.env.OLLAMA_MODEL || (cloud ? "gpt-oss:20b" : "qwen2.5:3b"),
                stream: false,
                options: { temperature: 0 },
                // Cloud does not support local Ollama's JSON Schema format.
                ...(cloud ? {} : { format: jsonSchema }),
                messages: cloud ? [
                    { role: "system", content: systemPrompt +
                        "\nReturn a single JSON object without Markdown matching this schema: " +
                        JSON.stringify(jsonSchema) },
                    messages[1]
                ] : messages
            })
        });
        if (!response.ok) throw Object.assign(new Error("Ollama request failed"), { status: response.status });
        const data = await response.json() as { message?: { content?: string } };
        return data.message?.content;
    }

    const providers = primary === "groq" ? ["groq", "ollama"] : ["ollama"];
    for (const name of providers) {
        const start = Date.now();
        try {
            const content = await (name === "groq" ? askGroq() : askOllama());
            if (!content?.trim()) throw new Error("Empty response");
            const data = schema.parse(JSON.parse(content));
            console.info(`[AI] ${schemaName} | ${name} | OK | ${Date.now() - start}ms`);
            return data;
        } catch (error) {
            // Provider errors and validation messages may contain personal information.
            const kind = error instanceof Error ? error.name : "Error";
            const status = error instanceof Error && "status" in error ? error.status : "";
            console.warn(`[AI] ${schemaName} | ${name} | failed | ${kind} ${status}`);
        }
    }
    throw new Error("No AI provider returned valid structured data");
}
