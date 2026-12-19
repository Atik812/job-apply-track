import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing");
}

const groq = new Groq({
    apiKey
});

async function testGroq() {

    console.time("Groq execution time");

    try {

        const response =
            await groq.chat.completions.create({

                model:
                    process.env.GROQ_MODEL ??
                    "openai/gpt-oss-20b",

                messages: [
                    {
                        role: "system",
                        content:
                            "You are a resume parser. Extract only explicitly mentioned skills."
                    },
                    {
                        role: "user",
                        content:
                            "I am a software developer working with React, Node.js, TypeScript and PostgreSQL."
                    }
                ],

                response_format: {
                    type: "json_schema",

                    json_schema: {
                        name: "resume_skills",
                        strict: true,

                        schema: {
                            type: "object",

                            properties: {
                                skills: {
                                    type: "array",
                                    items: {
                                        type: "string"
                                    }
                                }
                            },

                            required: ["skills"],

                            additionalProperties: false
                        }
                    }
                }

            });

        const content =
            response.choices[0]?.message.content;

        if (!content) {
            throw new Error("Empty AI response");
        }

        console.log(
            JSON.stringify(
                JSON.parse(content),
                null,
                2
            )
        );

    } catch (error) {

        console.error(error);
        process.exitCode = 1;

    } finally {

        console.timeEnd("Groq execution time");

    }

}

await testGroq();