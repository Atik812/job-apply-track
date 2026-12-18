import { normalizeSkill } from "../utils/normalizeSkill";

export function matchSkills(
    requiredSkills: string[],
    candidateSkills: string[]
) {

    const candidateSet = new Set(
        candidateSkills.map(normalizeSkill)
    );

    const matchedSkills: string[] = [];

    const missingSkills: string[] = [];

    const checkedSkills = new Set<string>();

    for (const skill of requiredSkills) {

        const normalized = normalizeSkill(skill);

        if (!normalized || checkedSkills.has(normalized)) {
            continue;
        }

        checkedSkills.add(normalized);

        if (candidateSet.has(normalized)) {

            matchedSkills.push(skill);

        } else {

            missingSkills.push(skill);

        }
    }

    const totalSkills = checkedSkills.size;

    const coverage = totalSkills === 0
        ? null
        : Number(
            ((matchedSkills.length / totalSkills) * 100)
                .toFixed(2)
        );

    return {
        matchedSkills,
        missingSkills,
        totalSkills,
        matchedCount: matchedSkills.length,
        coverage
    };

}