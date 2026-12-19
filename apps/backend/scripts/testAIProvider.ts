import { z } from "zod";

import {
    generateAIResponse
} from "../services/aiProvider";

const skillSchema = z.object({

    skills: z.array(z.string())

});

async function main() {

    const result = await generateAIResponse({

        schemaName: "skill_extraction",

        schema: skillSchema,

        systemPrompt:
            "Extract explicitly mentioned technical skills.",

        userPrompt:
            "I have experience with React, Node.js, Docker, Kubernetes, PostgreSQL and TypeScript."

    });

    console.log(JSON.stringify(result, null, 2));

}

main().catch(error => {

    console.error(error);

    process.exitCode = 1;

});