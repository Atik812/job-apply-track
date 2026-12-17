import ollama from "ollama";

const response = await ollama.chat({
    model: "qwen2.5:3b",
    messages: [
        {
            role: "user",
            content: "Explain WebSockets in simple words"
        }
    ]
});

console.log(response.message.content);