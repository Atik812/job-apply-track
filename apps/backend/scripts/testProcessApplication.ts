import { prisma } from "@repo/db";

import {
    processApplication
} from "../services/processApplication";

async function main() {

    const applicationId = process.argv[2];

    if (!applicationId) {

        console.log("Application ID is required");

        return;

    }

    console.time("Application Processing");

    await processApplication(applicationId);

    console.timeEnd("Application Processing");

    const application =
        await prisma.application.findUnique({

            where: {
                id: applicationId
            },

            select: {
                id: true,
                status: true,
                analysis: true,
                matchScore: true,
                isEligible: true
            }

        });

    console.log(
        JSON.stringify(application, null, 2)
    );

}

try {

    await main();

} catch (error) {

    console.error("Processing test failed:", error);

} finally {

    await prisma.$disconnect();

}