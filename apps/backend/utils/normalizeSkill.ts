const SKILL_ALIASES: Record<string, string> = {

    // Frontend
    "react.js": "react",
    "reactjs": "react",
    "react js": "react",

    "next.js": "nextjs",
    "next js": "nextjs",

    "vue.js": "vue",
    "vuejs": "vue",

    "tailwind css": "tailwindcss",
    "tailwind": "tailwindcss",

    // Backend
    "node.js": "nodejs",
    "node js": "nodejs",

    "express.js": "express",
    "expressjs": "express",

    "nest.js": "nestjs",

    // Programming languages
    "js": "javascript",
    "ts": "typescript",
    "c++": "cpp",
    "c#": "csharp",

    // Databases
    "postgres": "postgresql",
    "postgre sql": "postgresql",
    "mongo db": "mongodb",
    "my sql": "mysql",

    // DevOps
    "k8s": "kubernetes",
    "amazon web services": "aws",
    "google cloud platform": "gcp",

    // APIs
    "rest api": "rest",
    "rest apis": "rest",
    "restful api": "rest",
    "restful apis": "rest",

    // Non-coding skills
    "search engine optimization": "seo",
    "ms excel": "excel",
    "microsoft excel": "excel",
    "ms word": "microsoft word",
    "powerbi": "power bi"

};

export function normalizeSkill(skill: string): string {

    const cleanedSkill = skill
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    return Object.hasOwn(SKILL_ALIASES, cleanedSkill)
    ? SKILL_ALIASES[cleanedSkill]!
    : cleanedSkill;
}

export function normalizeSkills(skills: string[]): string[] {

    return [
        ...new Set(
            skills
                .map(normalizeSkill)
                .filter(skill => skill.length > 0)
        )
    ];

}