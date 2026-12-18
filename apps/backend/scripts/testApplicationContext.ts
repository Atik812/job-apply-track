import { prisma } from "@repo/db";

import {
    analyzeCandidateContext
} from "../services/analyzeCandidateContext";

import {
    JobRequirementsSchema
} from "../schemas/jobRequirementsSchema";

async function main() {

    const applicationId = process.argv[2];

    if (!applicationId) {
        console.log("Application ID is required");
        return;
    }

    const application = await prisma.application.findUnique({

        where: {
            id: applicationId
        },

        include: {
            resume: true,
            job: true
        }

    });

    if (!application) {
        console.log("Application not found");
        return;
    }

    const requirements = JobRequirementsSchema.safeParse(
        application.job.requirements
    );

    if (!requirements.success) {
        console.log("Job requirements unavailable or invalid");
        return;
    }

    const resumeData = application.resume.parsedData;

    if (
        typeof resumeData !== "object" ||
        resumeData === null ||
        Array.isArray(resumeData)
    ) {
        console.log("Invalid resume data");
        return;
    }

    // Send only job-related resume sections

    const relevantResumeData = {
        skills: resumeData.skills ?? [],
        projects: resumeData.projects ?? [],
        experience: resumeData.experience ?? [],
        education: resumeData.education ?? [],
        certifications: resumeData.certifications ?? []
    };

    console.time("Contextual Analysis");

    const analysis = await analyzeCandidateContext({

        jobTitle: application.job.title,

        requirements: requirements.data,

        resumeData: relevantResumeData

    });

    console.timeEnd("Contextual Analysis");

    console.log(
        JSON.stringify(analysis, null, 2)
    );

}

try {

    await main();

} catch (error) {

    console.error("Analysis failed:", error);

} finally {

    await prisma.$disconnect();

}