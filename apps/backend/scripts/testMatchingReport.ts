import { prisma } from "@repo/db";

import {
    generateMatchingReport
} from "../services/generateMatchingReport";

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
            job: true,
            resume: true
        }

    });

    if (!application) {

        console.log("Application not found");

        return;

    }

    if (!application.job.requirements) {

        console.log("Job requirements are not available");

        return;

    }

    console.log("Analyzing application:", application.id);

    console.log("Job:", application.job.title);

    console.time("Matching Report");

    const report = await generateMatchingReport({

        jobTitle: application.job.title,

        requirements: application.job.requirements,

        resumeData: application.resume.parsedData

    });

    console.timeEnd("Matching Report");

    console.log(
        JSON.stringify(report, null, 2)
    );

}

try {

    await main();

} catch (error) {

    console.error("Matching report failed:", error);

} finally {

    await prisma.$disconnect();

}