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

    async function askCloudflare() {
        const account = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
        const token = process.env.CLOUDFLARE_API_TOKEN?.trim();
        if (!account || !/^[a-f0-9]{32}$/i.test(account) || !token) {
            throw Object.assign(new Error("Missing or invalid Cloudflare settings"), {
                name: "CloudflareConfigurationError"
            });
        }
        const model = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
        const response = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`,
            {
                method: "POST",
                redirect: "error",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                signal: AbortSignal.timeout(60000),
                body: JSON.stringify({
                    messages, stream: false, temperature: 0, max_tokens: 4096,
                    response_format: { type: "json_schema", json_schema: jsonSchema }
                })
            }
        );
        const body = await response.json().catch(() => null) as {
            success?: boolean;
            result?: { response?: unknown };
            errors?: { code?: number }[];
        } | null;
        if (!response.ok || body?.success !== true) {
            const code = body?.errors?.[0]?.code;
            throw Object.assign(new Error("Workers AI request failed"), {
                name: typeof code === "number" ? `CloudflareError_${code}` : "CloudflareError",
                status: response.status
            });
        }
        const output = body.result?.response;
        return typeof output === "string" ? output : JSON.stringify(output);
    }

    // Local development only. Groq fallback never reads the old Ollama Cloud settings.
    async function askOllama() {
        const url = new URL(process.env.OLLAMA_HOST || "http://127.0.0.1:11434");
        if (!["localhost", "127.0.0.1", "host.docker.internal", "[::1]"].includes(url.hostname)) {
            throw new Error("Local Ollama host required");
        }
        const response = await fetch(new URL("/api/chat", url), {
            method: "POST", headers: { "Content-Type": "application/json" }, redirect: "error",
            signal: AbortSignal.timeout(120000),
            body: JSON.stringify({
                model: process.env.OLLAMA_MODEL || "qwen2.5:3b",
                stream: false, options: { temperature: 0 }, format: jsonSchema, messages
            })
        });
        if (!response.ok) throw Object.assign(new Error("Ollama request failed"), { status: response.status });
        const data = await response.json() as { message?: { content?: string } };
        return data.message?.content;
    }

    const providers = primary === "groq"
        ? [{ name: "groq", run: askGroq }, { name: "cloudflare", run: askCloudflare }]
        : [{ name: "ollama", run: askOllama }];
    for (const { name, run } of providers) {
        const start = Date.now();
        try {
            const content = await run();
            if (!content?.trim()) throw new Error("Empty response");
            const data = schema.parse(JSON.parse(content));
            console.info(`[AI] ${schemaName} | ${name} | OK | ${Date.now() - start}ms`);
            return data;
        } catch (error) {
            // Provider errors and validation messages may contain personal information.
            const kind = error instanceof Error ? error.name : "Error";
            const status = error instanceof Error && "status" in error && typeof error.status === "number" ? error.status : "";
            console.warn(`[AI] ${schemaName} | ${name} | failed | ${kind} ${status}`);
        }
    }
    throw new Error("No AI provider returned valid structured data");
}
