import { normalizeSkill } from "../utils/normalizeSkill";

type SkillEvidence = {
    skill: string;
    normalizedSkill: string;
    sources: string[];
};

export function extractCandidateSkills(resumeData: unknown) {

    const skillMap = new Map<string, SkillEvidence>();

    function addSkill(skill: string, source: string) {

        const normalized = normalizeSkill(skill);

        if (!normalized) return;

        const existingSkill = skillMap.get(normalized);

        if (existingSkill) {

            if (!existingSkill.sources.includes(source)) {
                existingSkill.sources.push(source);
            }

        } else {

            skillMap.set(normalized, {
                skill: skill.trim(),
                normalizedSkill: normalized,
                sources: [source]
            });

        }
    }

    function isObject(
        value: unknown
    ): value is Record<string, unknown> {

        return typeof value === "object"
            && value !== null
            && !Array.isArray(value);
    }

    function collectSkills(value: unknown, source: string) {

        if (Array.isArray(value)) {

            for (const item of value) {

                if (typeof item === "string") {
                    addSkill(item, source);
                }

            }

        } else if (isObject(value)) {

            for (const [category, skills] of Object.entries(value)) {

                collectSkills(skills, `${source}.${category}`);

            }

        }
    }

    if (!isObject(resumeData)) {
        throw new Error("Invalid resume data");
    }

    // 1. Collect skills from the skills section

    collectSkills(resumeData.skills, "skills");

    // 2. Collect technologies from projects

    if (Array.isArray(resumeData.projects)) {

        for (const project of resumeData.projects) {

            if (!isObject(project)) continue;

            const title = typeof project.title === "string"
                ? project.title
                : "Unknown project";

            collectSkills(
                project.technologies,
                `project: ${title}`
            );

        }

    }

    // 3. Collect explicit technologies from experience

    if (Array.isArray(resumeData.experience)) {

        for (const experience of resumeData.experience) {

            if (!isObject(experience)) continue;

            collectSkills(
                experience.technologies,
                "experience"
            );

            collectSkills(
                experience.skills,
                "experience"
            );

        }

    }

    const evidence = Array.from(skillMap.values());

    return {
        skills: evidence.map(item => item.normalizedSkill),
        totalSkills: evidence.length,
        evidence
    };

}