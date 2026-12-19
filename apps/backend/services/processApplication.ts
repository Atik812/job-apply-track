import { extractResume } from "../utils/extractResume";
import {
    prisma,
    ApplicationStatus
} from "@repo/db";

import {
    generateMatchingReport
} from "./generateMatchingReport";

import {
    processJobRequirements
} from "./processJobRequirements";

export async function processApplication(
    applicationId: string
) {

    let claimed = false;

    try {

        // 1. Claim the application for processing

        const result = await prisma.application.updateMany({

            where: {
                id: applicationId,
                status: ApplicationStatus.APPLIED
            },

            data: {
                status: ApplicationStatus.PROCESSING
            }

        });

        if (result.count === 0) {

            console.log(
                "Application unavailable for processing:",
                applicationId
            );

            return;

        }

        claimed = true;

        console.log(
            "Processing application:",
            applicationId
        );

        // 2. Fetch application, job and resume

        const application =
            await prisma.application.findUnique({

                where: {
                    id: applicationId
                },

                include: {
                    job: true,
                    resume: true
                }

            });

        if (!application || application.status !== ApplicationStatus.PROCESSING) {
            return;
        }

        let resumeData = application.resume.parsedData;
        if (resumeData && typeof resumeData === "object" && !Array.isArray(resumeData)
            && resumeData.extractionPending === true) {
            const parsed = await extractResume(application.resume.rawText);
            const saved = await prisma.resume.updateMany({
                where: {
                    id: application.resumeId,
                    applications: { some: { id: applicationId, status: ApplicationStatus.PROCESSING } }
                },
                data: { parsedData: parsed }
            });
            if (!saved.count) return;
            resumeData = parsed;
        }

        let requirements = application.job.requirements;

        // 3. Extract requirements if unavailable

        if (requirements === null) {

            await processJobRequirements(
                application.jobId
            );

            const updatedJob = await prisma.job.findUnique({

                where: {
                    id: application.jobId
                },

                select: {
                    requirements: true
                }

            });

            requirements = updatedJob?.requirements ?? null;

        }

        if (requirements === null) {

            throw new Error(
                "Job requirements unavailable"
            );

        }

        // 4. Generate combined matching report

        const report = await generateMatchingReport({

            jobTitle: application.job.title,

            requirements,

            resumeData

        });

        // 5. Save the matching report

        const updated = await prisma.application.updateMany({

            where: {
                id: applicationId,
                status: ApplicationStatus.PROCESSING
            },

            data: {

                analysis: report,

                status: ApplicationStatus.UNDER_REVIEW

            }

        });

        if (updated.count === 0) {

            console.log(
                "Application status changed during processing:",
                applicationId
            );

            return;

        }

        console.log(
            "Application analysis saved:",
            applicationId
        );

    } catch {

        console.error(
            "Application processing failed:",
            applicationId
        );

        // 6. Preserve the application if analysis fails

        if (claimed) {

            try {

                await prisma.application.updateMany({

                    where: {
                        id: applicationId,
                        status: ApplicationStatus.PROCESSING
                    },

                    data: {

                        status: ApplicationStatus.UNDER_REVIEW,

                        analysis: {
                            version: "1.0",
                            analysisStatus: "FAILED",
                            warnings: [
                                "Automated analysis is unavailable. Manual review required."
                            ],
                            generatedAt: new Date().toISOString()
                        }

                    }

                });

            } catch {

                console.error(
                    "Unable to update application status:",
                    applicationId
                );

            }

        }

    }

}