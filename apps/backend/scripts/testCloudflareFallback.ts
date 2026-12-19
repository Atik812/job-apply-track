// Run in a separate Bun process. No database writes or production changes.
export {};
process.env.AI_PROVIDER = "groq";
delete process.env.GROQ_API_KEY;
if (!process.env.CLOUDFLARE_API_TOKEN?.trim() ||
    !/^[a-f0-9]{32}$/i.test(process.env.CLOUDFLARE_ACCOUNT_ID?.trim() ?? "")) {
    console.error("Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in apps/backend/.env");
    process.exit(1);
}
const { extractResume } = await import("../utils/extractResume");
try {
    const result = await extractResume(
        "Demo Candidate. Skills: TypeScript, React, PostgreSQL. Project: Task list built with React and TypeScript."
    );
    if (!JSON.stringify(result.skills).toLowerCase().includes("typescript")) {
        throw new Error("Sample skill missing");
    }
    console.log("PASS: Cloudflare returned a validated resume containing TypeScript.");
} catch {
    console.error("FAIL: Check the provider log above. The Groq failure is intentional.");
    process.exitCode = 1;
}
