import { Router } from "express";
import { prisma, JobStatus, type Prisma } from "@repo/db";
import { z } from "zod";

const router = Router();
const filters = z.object({
    search: z.string().trim().max(100).default(""),
    location: z.string().trim().max(100).default(""),
    page: z.coerce.number().int().min(1).max(10000).default(1)
});

router.get("/jobs", async (req, res) => {
    const parsed = filters.safeParse(req.query);
    if (!parsed.success) return res.status(400).json({ message: "Invalid job filters" });
    const { search, location, page } = parsed.data;
    const match = (value: string) => ({
        contains: value.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" as const
    });
    const where: Prisma.JobWhereInput = {
        status: JobStatus.PUBLISHED,
        OR: [{ deadline: null }, { deadline: { gt: new Date() } }],
        ...(location && { location: match(location) }),
        ...(search && { AND: [{ OR: [
            { title: match(search) }, { company: match(search) }, { category: match(search) }
        ] }] })
    };
    const limit = 8;
    const jobs = await prisma.job.findMany({
        where, orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * limit, take: limit + 1,
        select: {
            id: true, title: true, company: true, location: true, category: true,
            workMode: true, employmentType: true, createdAt: true,
            minSalary: true, maxSalary: true, currency: true
        }
    });
    return res.json({ jobs: jobs.slice(0, limit), hasNext: jobs.length > limit });
});

export default router;
