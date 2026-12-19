import { prisma, Role, JobStatus, ApplicationStatus } from "@repo/db";
import {
    WITHDRAWABLE_STATUSES,
    canWithdrawApplication
} from "../utils/applicationStatusTransitions";
import type { Prisma } from "@repo/db";
import {
    ApplicationFilterSchema
} from "../schemas/applicationFilterSchema";
import { JobFilterSchema } from "../schemas/jobFilterSchema";
import { upload } from "../middleware/upload"
import { parsePdf } from "../utils/parsePdf"
import {processApplication} from "../services/processApplication";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";

import { Router } from "express";

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(Role.USER));

// router.get("/test", (req, res) => {
//     return res.status(200).json({
//         message: "Welcome to the USER dashboard",
//         user: req.user
//     });
// });

router.get("/jobs", async (req, res) => {
    try {

        const parsedData = JobFilterSchema.safeParse(req.query);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid job filters",
                errors: parsedData.error.issues
            });
        }

        const {
            search,
            category,
            location,
            workMode,
            employmentType,
            eligibility,
            minSalary,
            experience,
            page,
            limit,
            sort
        } = parsedData.data;

        const conditions: Prisma.JobWhereInput[] = [

            {
                status: JobStatus.PUBLISHED
            },

            {
                OR: [
                    { deadline: null },
                    { deadline: { gt: new Date() } }
                ]
            }

        ];

        if (search) {
            conditions.push({
                OR: [
                    {
                        title: {
                            contains: search,
                            mode: "insensitive"
                        }
                    },
                    {
                        company: {
                            contains: search,
                            mode: "insensitive"
                        }
                    },
                    {
                        description: {
                            contains: search,
                            mode: "insensitive"
                        }
                    }
                ]
            });
        }

        if (category) {
            conditions.push({
                category: {
                    contains: category,
                    mode: "insensitive"
                }
            });
        }

        if (location) {
            conditions.push({
                location: {
                    contains: location,
                    mode: "insensitive"
                }
            });
        }

        if (workMode) {
            conditions.push({ workMode });
        }

        if (employmentType) {
            conditions.push({ employmentType });
        }

        if (eligibility) {
            conditions.push({
                eligibility: {
                    has: eligibility
                }
            });
        }

        if (minSalary !== undefined) {
            conditions.push({
                minSalary: {
                    gte: minSalary
                }
            });
        }

        if (experience !== undefined) {
            conditions.push({
                AND: [
                    {
                        OR: [
                            { minExperience: null },
                            {
                                minExperience: {
                                    lte: experience
                                }
                            }
                        ]
                    },
                    {
                        OR: [
                            { maxExperience: null },
                            {
                                maxExperience: {
                                    gte: experience
                                }
                            }
                        ]
                    }
                ]
            });
        }

        const where: Prisma.JobWhereInput = {
            AND: conditions
        };

        const [jobs, totalJobs] = await Promise.all([

            prisma.job.findMany({
                where,

                select: {
                    id: true,
                    title: true,
                    company: true,
                    category: true,
                    location: true,
                    openings: true,
                    minSalary: true,
                    maxSalary: true,
                    currency: true,
                    workMode: true,
                    employmentType: true,
                    eligibility: true,
                    minExperience: true,
                    maxExperience: true,
                    deadline: true,
                    createdAt: true
                },

                skip: (page - 1) * limit,

                take: limit,

                orderBy: [
                    {
                        createdAt: sort === "latest"
                            ? "desc"
                            : "asc"
                    },
                    {
                        id: "asc"
                    }
                ]
            }),

            prisma.job.count({ where })

        ]);

        return res.status(200).json({

            message: "Jobs fetched successfully",

            jobs,

            pagination: {
                totalJobs,
                currentPage: page,
                limit,
                totalPages: Math.ceil(totalJobs / limit),
                hasNextPage: page * limit < totalJobs,
                hasPreviousPage: page > 1
            }

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });

    }
});

router.get("/jobs/:id", async (req, res) => {
    try {

        const jobId = req.params.id as string;
        const userId = req.user!.userId;

        const job = await prisma.job.findFirst({

            where: {
                id: jobId,

                status: JobStatus.PUBLISHED,

                OR: [
                    { deadline: null },
                    { deadline: { gt: new Date() } }
                ]
            },

                    select: {
                                id: true,
                                title: true,
                                company: true,
                                category: true,
                                location: true,
                                openings: true,
                                minSalary: true,
                                maxSalary: true,
                                currency: true,
                                workMode: true,
                                employmentType: true,
                                eligibility: true,
                                minExperience: true,
                                maxExperience: true,
                                aboutCompany: true,
                                description: true,
                                responsibilities: true,
                                deadline: true,
                                status: true,       // Added this
                                createdAt: true
                    }

        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found or no longer available"
            });
        }

        const application = await prisma.application.findUnique({
            where: {
                userId_jobId: {
                    userId,
                    jobId
                }
            },
            select: {
                id: true,
                status: true,
                createdAt: true
            }
        });

        return res.status(200).json({
            job,
            hasApplied: application !== null,
            application
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });

    }
});

router.post("/jobs/:id/apply",upload.single("resume"),async (req, res) => {
        try {

            const jobId = req.params.id as string;
            const userId = req.user!.userId;

            // 1. Check if resume was uploaded

            if (!req.file) {
                return res.status(400).json({
                    message: "Resume PDF is required"
                });
            }

            // 2. Check if job is available

            const job = await prisma.job.findFirst({
                where: {
                    id: jobId,
                    status: JobStatus.PUBLISHED,
                    OR: [
                        { deadline: null },
                        { deadline: { gt: new Date() } }
                    ]
                }
            });

            if (!job) {
                return res.status(404).json({
                    message: "Job not found or no longer available"
                });
            }

            // 3. Prevent duplicate applications

            const existingApplication =
                await prisma.application.findUnique({
                    where: {
                        userId_jobId: {
                            userId,
                            jobId
                        }
                    }
                });

            if (existingApplication) {
                return res.status(409).json({
                    message: "You have already applied for this job"
                });
            }

            // 4. Extract text from PDF

            let resumeText: string;

            try {
                resumeText = await parsePdf(req.file.buffer);
            } catch {
                return res.status(422).json({
                    message: "Unable to read the uploaded PDF"
                });
            }

            if (!resumeText.trim()) {
                return res.status(422).json({
                    message: "No readable text found in resume"
                });
            }

            // Store the application even if both AI services are unavailable.
            const save = () => prisma.$transaction(
                async (tx) => {

                    // Recheck availability after reading the PDF

                    const availableJob = await tx.job.findFirst({
                        where: {
                            id: jobId,
                            status: JobStatus.PUBLISHED,
                            OR: [
                                { deadline: null },
                                { deadline: { gt: new Date() } }
                            ]
                        }
                    });

                    if (!availableJob) {
                        return null;
                    }

                    const resume = await tx.resume.create({
                        data: {
                            fileName: req.file!.originalname,
                            rawText: resumeText,
                            parsedData: { extractionPending: true },
                            userId
                        }
                    });

                    return tx.application.create({
                        data: {
                            userId,
                            jobId,
                            resumeId: resume.id,
                            status: ApplicationStatus.APPLIED
                        },
                        select: {
                            id: true,
                            jobId: true,
                            resumeId: true,
                            status: true,
                            createdAt: true
                        }
                    });

                },
                {
                    isolationLevel: "Serializable"
                }
            );

            // Retry serialization conflicts without repeating external calls.
            async function submit() {
                for (let attempt = 0; ; attempt++) {
                    try {
                        return await save();
                    } catch (error) {
                        if (attempt >= 2 || !(error instanceof Error) ||
                            !("code" in error) || error.code !== "P2034") throw error;
                        await new Promise(resolve => setTimeout(resolve, 50 * (attempt + 1)));
                    }
                }
            }
            const application = await submit();
            if (!application) {
                return res.status(409).json({
                    message: "Job is no longer accepting applications"
                });
            }

            res.status(201).json({
                message: "Application submitted successfully",
                application
            });
            void processApplication(application.id);
            return;
        } catch (error) {

            console.error("Application submission failed:", error instanceof Error ? error.name : "Error");

            if (
                typeof error === "object" &&
                error !== null &&
                "code" in error
            ) {
                if (error.code === "P2002") {
                    return res.status(409).json({
                        message: "You have already applied for this job"
                    });
                }

                if (error.code === "P2034") {
                    return res.status(409).json({
                        message: "Concurrent update detected. Please retry."
                    });
                }
            }

            return res.status(500).json({
                message: "Failed to submit application"
            });

        }

    }
);

router.get("/applications", async (req, res) => {

    try {

        const userId = req.user!.userId;

        // 1. Validate query parameters

        const parsedData =
            ApplicationFilterSchema.safeParse(req.query);

        if (!parsedData.success) {

            return res.status(400).json({

                message: "Invalid query parameters",

                errors: parsedData.error.issues

            });

        }

        const {
            status,
            page,
            limit,
            sort
        } = parsedData.data;

        // 2. Build application filters

        const where: Prisma.ApplicationWhereInput = {

            userId

        };

        if (status) {

            where.status = status;

        }

        // 3. Calculate pagination

        const skip = (page - 1) * limit;

        // 4. Fetch applications and total count

        const [applications, totalApplications] =
            await Promise.all([

                prisma.application.findMany({

                    where,

                    skip,

                    take: limit,

                    orderBy: [
                        {
                            createdAt:
                                sort === "latest"
                                    ? "desc"
                                    : "asc"
                        },
                        {
                            id: "asc"
                        }
                    ],

                    select: {

                        id: true,

                        status: true,

                        createdAt: true,

                        updatedAt: true,

                        job: {

                            select: {

                                id: true,

                                title: true,

                                company: true,

                                category: true,

                                location: true,

                                workMode: true,

                                employmentType: true,

                                minSalary: true,

                                maxSalary: true,

                                currency: true,

                                status: true,

                                deadline: true

                            }

                        },

                        resume: {

                            select: {

                                id: true,

                                fileName: true

                            }

                        }

                    }

                }),

                prisma.application.count({

                    where

                })

            ]);

        // 5. Return response

        return res.status(200).json({

            message: "Applications fetched successfully",

            applications,

            pagination: {

                currentPage: page,

                limit,

                totalApplications,

                totalPages: Math.ceil(
                    totalApplications / limit
                ),

                hasNextPage:
                    page * limit < totalApplications,

                hasPreviousPage: page > 1

            }

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            message: "Internal server error"

        });

    }

});

router.get("/applications/stats", async (req, res) => {

    try {

        const userId = req.user!.userId;

        // 1. Calculate the date 30 days ago

        const thirtyDaysAgo = new Date(
            Date.now() - 30 * 24 * 60 * 60 * 1000
        );

        // 2. Fetch application statistics

        const [groupedStats, recentApplications] =
            await Promise.all([

                prisma.application.groupBy({

                    by: ["status"],

                    where: {
                        userId
                    },

                    _count: {
                        _all: true
                    }

                }),

                prisma.application.count({

                    where: {

                        userId,

                        createdAt: {
                            gte: thirtyDaysAgo
                        }

                    }

                })

            ]);

        // 3. Initialize all application statuses

        const statusCounts: Record<
            ApplicationStatus,
            number
        > = {

            APPLIED: 0,

            PROCESSING: 0,

            UNDER_REVIEW: 0,

            SHORTLISTED: 0,

            SELECTED: 0,

            REJECTED: 0,

            WITHDRAWN: 0

        };

        // 4. Populate actual counts

        for (const item of groupedStats) {

            statusCounts[item.status] =
                item._count._all;

        }

        // 5. Calculate total applications

        const totalApplications = Object
            .values(statusCounts)
            .reduce(
                (total, count) => total + count,
                0
            );

        // 6. Calculate pending applications

        const pendingReview =

            statusCounts.APPLIED +

            statusCounts.PROCESSING +

            statusCounts.UNDER_REVIEW;

        // 7. Calculate active applications

        const activeApplications =

            pendingReview +

            statusCounts.SHORTLISTED;

        // 8. Calculate completed applications

        const completedApplications =

            statusCounts.SELECTED +

            statusCounts.REJECTED +

            statusCounts.WITHDRAWN;

        // 9. Return statistics

        return res.status(200).json({

            message: "Application statistics fetched successfully",

            statistics: {

                totalApplications,

                statusCounts,

                pendingReview,

                activeApplications,

                completedApplications,

                recentApplications

            }

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            message: "Internal server error"

        });

    }

});

router.get("/applications/:id", async (req, res) => {

    try {

        const applicationId = req.params.id as string;

        const userId = req.user!.userId;

        // 1. Fetch application and verify ownership

        const application =
            await prisma.application.findFirst({

                where: {

                    id: applicationId,

                    userId

                },

                select: {

                    id: true,

                    status: true,

                    createdAt: true,

                    updatedAt: true,

                    job: {

                        select: {

                            id: true,

                            title: true,

                            company: true,

                            category: true,

                            location: true,

                            openings: true,

                            minSalary: true,

                            maxSalary: true,

                            currency: true,

                            workMode: true,

                            employmentType: true,

                            eligibility: true,

                            minExperience: true,

                            maxExperience: true,

                            aboutCompany: true,

                            description: true,

                            responsibilities: true,

                            deadline: true,

                            status: true

                        }

                    },

                    resume: {

                        select: {

                            id: true,

                            fileName: true,

                            createdAt: true

                        }

                    }

                }

            });

        // 2. Check if application exists

        if (!application) {

            return res.status(404).json({

                message: "Application not found"

            });

        }

        // 3. Check whether withdrawal is allowed

        const canWithdraw = canWithdrawApplication(
            application.status
        );
        // 4. Return application details

        return res.status(200).json({

            message: "Application details fetched successfully",

            application: {

                ...application,

                canWithdraw

            }

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            message: "Internal server error"

        });

    }

});

router.patch(
    "/applications/:id/withdraw",
    async (req, res) => {

        try {

            const applicationId = req.params.id as string;

            const userId = req.user!.userId;

            // 1. Withdraw application conditionally

            const result =
                await prisma.application.updateMany({

                    where: {

                        id: applicationId,

                        userId,

                        status: {
                            in: WITHDRAWABLE_STATUSES
                        }

                    },

                    data: {

                        status: ApplicationStatus.WITHDRAWN

                    }

                });

            // 2. Fetch current application

            const application =
                await prisma.application.findFirst({

                    where: {

                        id: applicationId,

                        userId

                    },

                    select: {

                        id: true,

                        status: true,

                        updatedAt: true

                    }

                });

            // 3. Check application ownership

            if (!application) {

                return res.status(404).json({

                    message: "Application not found"

                });

            }

            // 4. Handle unsuccessful update

            if (result.count === 0) {

                // Handle repeated withdrawal requests

                if (
                    application.status ===
                    ApplicationStatus.WITHDRAWN
                ) {

                    return res.status(200).json({

                        message: "Application already withdrawn",

                        application: {
                            ...application,
                            canWithdraw: false
                        }

                    });

                }

                return res.status(409).json({

                    message: "Application cannot be withdrawn in its current status",

                    currentStatus: application.status

                });

            }

            // 5. Return successful response

            return res.status(200).json({

                message: "Application withdrawn successfully",

                application: {

                    ...application,

                    canWithdraw: false

                }

            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({

                message: "Internal server error"

            });

        }

    }
);

export default router;