import { prisma } from "@repo/db";
import { extractJobRequirements } from "./extractJobRequirements";

export async function processJobRequirements(jobId: string) {
    try {
        const job = await prisma.job.findUnique({
            where: {
                id: jobId
            }
        });

        if (!job) {
            console.log("Job not found:", jobId);
            return;
        }

        if (job.requirements !== null) {
            console.log("Requirements already extracted:", jobId);
            return;
        }

        console.log("Extracting requirements for:", job.title);

        const requirements = await extractJobRequirements({
            title: job.title,
            category: job.category,
            description: job.description,
            responsibilities: job.responsibilities,
            minExperience: job.minExperience,
            maxExperience: job.maxExperience
        });

        await prisma.job.update({
            where: {
                id: jobId
            },
            data: {
                requirements
            }
        });

        console.log("Requirements saved successfully:", jobId);

    } catch (error) {
        console.error("Job requirements extraction failed:", jobId, error);
    }
}