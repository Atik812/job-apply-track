import Groq from "groq-sdk";
import { Ollama } from "ollama";
import { z } from "zod";

const provider = z.enum(["ollama", "groq"])
    .parse(process.env.AI_PROVIDER ?? "ollama");

const ollama = new Ollama({
    host: process.env.OLLAMA_HOST ??
        "http://localhost:11434"
});

const ollamaModel =
    process.env.OLLAMA_MODEL ?? "qwen2.5:3b";

const groqModel =
    process.env.GROQ_MODEL ?? "openai/gpt-oss-20b";

if (provider === "groq" && !process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is required");
}

const groq = provider === "groq"
    ? new Groq({
        apiKey: process.env.GROQ_API_KEY,
        timeout: 120000,
        maxRetries: 1
    })
    : null;


interface AIRequest<T extends z.ZodType> {

    systemPrompt: string;

    userPrompt: string;

    schema: T;

    schemaName: string;

}


export async function generateAIResponse<
    T extends z.ZodType
>({
    systemPrompt,
    userPrompt,
    schema,
    schemaName
}: AIRequest<T>): Promise<z.infer<T>> {

    const startTime = performance.now();

    const jsonSchema = z.toJSONSchema(schema);

    let content: string;

    try {

        // GroqCloud provider

        if (provider === "groq") {

            if (!groq) {
                throw new Error("Groq is not configured");
            }

            const response =
                await groq.chat.completions.create({

                    model: groqModel,

                    messages: [
                        {
                            role: "system",
                            content: systemPrompt
                        },
                        {
                            role: "user",
                            content: userPrompt
                        }
                    ],

                    response_format: {

                        type: "json_schema",

                        json_schema: {

                            name: schemaName,

                            strict: false,

                            schema: jsonSchema

                        }

                    }

                });

            const result =
                response.choices[0]?.message.content;

            if (!result) {
                throw new Error("Empty Groq response");
            }

            content = result;

        } else {

            // Local Ollama provider

            const response = await ollama.chat({

                model: ollamaModel,

                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: userPrompt
                    }
                ],

                format: jsonSchema,

                stream: false,

                options: {
                    temperature: 0
                }

            });

            content = response.message.content;

        }

        // Convert JSON string into JavaScript object

        const parsedData = JSON.parse(content);

        // Validate AI-generated data

        return schema.parse(parsedData);

    } finally {

        const duration =
            ((performance.now() - startTime) / 1000)
                .toFixed(2);

        console.log(
    `[AI] ${schemaName} | ${provider} | ${duration}s`
);
    }

}