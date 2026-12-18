export function getRelevantResumeData(resumeData: unknown) {

    if (
        typeof resumeData !== "object" ||
        resumeData === null ||
        Array.isArray(resumeData)
    ) {
        throw new Error("Invalid resume data");
    }

    const resume = resumeData as Record<string, unknown>;

    return {
        skills: resume.skills ?? [],
        projects: resume.projects ?? [],
        experience: resume.experience ?? [],
        education: resume.education ?? [],
        certifications: resume.certifications ?? []
    };

}