function isObject(
    value: unknown
): value is Record<string, unknown> {

    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );

}


export function getRelevantResumeData(
    resumeData: unknown
) {

    if (!isObject(resumeData)) {
        throw new Error("Invalid resume data");
    }

    // Support old and new experience fields

    const rawExperience =
        resumeData.experience ??
        resumeData.experince ??
        [];


    // Convert legacy experience objects into arrays

    const experience = Array.isArray(rawExperience)
        ? rawExperience.filter(isObject)
        : isObject(rawExperience)
            ? [rawExperience]
            : [];


    // Support old and new skill category names

    const rawSkills = resumeData.skills;

    let skills: unknown = rawSkills ?? {};

    if (isObject(rawSkills)) {

        const {
            language,
            ...remainingSkills
        } = rawSkills;

        skills = {

            ...remainingSkills,

            languages:
                rawSkills.languages ??
                language ??
                []

        };

    }


    return {

        skills,

        projects: Array.isArray(resumeData.projects)
            ? resumeData.projects
            : [],

        experience,

        education: Array.isArray(resumeData.education)
            ? resumeData.education
            : [],

        certifications:
            Array.isArray(resumeData.certifications)
                ? resumeData.certifications
                : []

    };

}