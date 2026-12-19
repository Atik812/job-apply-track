import { Router } from "express";
import { JobStatus, Role,VerificationStatus,prisma,ApplicationStatus } from "@repo/db";
import { CreateJobSchema } from "../schemas/jobSchema";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";
import { verifiedClientMiddleware } from "../middleware/verifiedClientMiddleware";
import { processJobRequirements } from "../services/processJobRequirements";
import type { Prisma } from "@repo/db";
import {
    getRelevantResumeData
} from "../utils/getRelevantResumeData";
import {
    ApplicationFilterSchema
} from "../schemas/applicationFilterSchema";

import {
    UpdateApplicationStatusSchema
} from "../schemas/applicationStatusSchema";

import {
    canUpdateApplicationStatus
} from "../utils/applicationStatusTransitions";
const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware(Role.CLIENT));

// router.get("/test", (req, res) => {
//     return res.status(200).json({
//         message: "Welcome to the CLIENT dashboard",
//         user: req.user
//     });
// });

router.get("/verification-status", async (req, res) => {
    try {
        const clientProfile = await prisma.clientProfile.findUnique({
            where: {
                userId: req.user!.userId
            },
            select: {
                companyName: true,
                verificationStatus: true,
                rejectionReason: true,
                verifiedAt: true
            }
        });

        if (!clientProfile) {
            return res.status(404).json({
                message: "Client profile not found"
            });
        }

        return res.status(200).json({
            message: "Verification status fetched successfully",
            clientProfile
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/verified-test",verifiedClientMiddleware,(req, res) => {
        return res.status(200).json({
            message: "You are a verified client",
            user: req.user
        });
    }
);

router.post("/jobs", verifiedClientMiddleware, async (req, res) => {
    try {
        const parsedData = CreateJobSchema.safeParse(req.body);

        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid job details",
                errors: parsedData.error.issues
            });
        }

        const clientProfile = await prisma.clientProfile.findUnique({
            where: {
                userId: req.user!.userId
            }
        });

        if (
            !clientProfile ||
            clientProfile.verificationStatus !== VerificationStatus.VERIFIED
        ) {
            return res.status(403).json({
                message: "Verified client profile required"
            });
        }

        const { deadline, ...jobData } = parsedData.data;

        const job = await prisma.job.create({
            data: {
                ...jobData,
                company: clientProfile.companyName,
                clientId: req.user!.userId,
                status: JobStatus.PUBLISHED,
                deadline: deadline ? new Date(deadline) : null
            }
        });

        // NEW: Automatically extract job requirements
        void processJobRequirements(job.id);

        return res.status(201).json({
            message: "Job published successfully",
            job
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/jobs", verifiedClientMiddleware, async (req, res) => {
    try {
        const jobs = await prisma.job.findMany({
            where: {
                clientId: req.user!.userId
            },
            include: {
                _count: {
                    select: {
                        applications: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            message: "Jobs fetched successfully",
            totalJobs: jobs.length,
            jobs
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/jobs/stats", verifiedClientMiddleware, async (req, res) => {
    try {
        const clientId = req.user!.userId;

        const [
            totalJobs,
            publishedJobs,
            closedJobs,
            totalApplications
        ] = await Promise.all([

            prisma.job.count({
                where: { clientId }
            }),

            prisma.job.count({
                where: {
                    clientId,
                    status: JobStatus.PUBLISHED
                }
            }),

            prisma.job.count({
                where: {
                    clientId,
                    status: JobStatus.CLOSED
                }
            }),

            prisma.application.count({
                where: {
                    job: {
                        clientId
                    }
                }
            })

        ]);

        return res.status(200).json({
            totalJobs,
            publishedJobs,
            closedJobs,
            totalApplications
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/jobs/:id", verifiedClientMiddleware, async (req, res) => {
    try {
        const jobId = req.params.id as string;

        const job = await prisma.job.findFirst({
            where: {
                id: jobId,
                clientId: req.user!.userId
            },
            include: {
                _count: {
                    select: {
                        applications: true
                    }
                }
            }
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        return res.status(200).json({
            job
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.patch("/jobs/:id/close", verifiedClientMiddleware, async (req, res) => {
    try {
        const jobId = req.params.id as string;
        const clientId = req.user!.userId;

        const result = await prisma.job.updateMany({
            where: {
                id: jobId,
                clientId,
                status: JobStatus.PUBLISHED
            },
            data: {
                status: JobStatus.CLOSED
            }
        });

        if (result.count === 0) {
            const job = await prisma.job.findFirst({
                where: {
                    id: jobId,
                    clientId
                }
            });

            if (!job) {
                return res.status(404).json({
                    message: "Job not found"
                });
            }

            return res.status(409).json({
                message: "Only published jobs can be closed"
            });
        }

        return res.status(200).json({
            message: "Job closed successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

router.get("/jobs/:id/applications",verifiedClientMiddleware,async (req, res) => {

        try {

            const jobId = req.params.id as string;

            const clientId = req.user!.userId;

            // 1. Validate query parameters

            const parsedData =
                ApplicationFilterSchema.safeParse(
                    req.query
                );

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

            // 2. Verify job ownership

            const job = await prisma.job.findFirst({

                where: {
                    id: jobId,
                    clientId
                },

                select: {
                    id: true,
                    title: true,
                    company: true,
                    status: true
                }

            });

            if (!job) {

                return res.status(404).json({
                    message: "Job not found"
                });

            }

            // 3. Build application filters

            const where: Prisma.ApplicationWhereInput = {

                jobId,

                job: {
                    clientId
                }

            };

            if (status) {

                where.status = status;

            }

            // 4. Calculate pagination

            const skip = (page - 1) * limit;

            // 5. Fetch applications and total count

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

                            user: {

                                select: {
                                    id: true,
                                    name: true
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

            // 6. Return response

            return res.status(200).json({

                message: "Applications fetched successfully",

                job,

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

    }
);

router.get("/jobs/:id/applications/stats",verifiedClientMiddleware,async (req, res) => {

        try {

            const jobId = req.params.id as string;

            const clientId = req.user!.userId;

            // 1. Verify job ownership

            const job = await prisma.job.findFirst({

                where: {
                    id: jobId,
                    clientId
                },

                select: {
                    id: true,
                    title: true,
                    company: true,
                    status: true,
                    openings: true
                }

            });

            if (!job) {

                return res.status(404).json({
                    message: "Job not found"
                });

            }

            // 2. Group applications by status

            const groupedStats =
                await prisma.application.groupBy({

                    by: ["status"],

                    where: {
                        jobId,
                        job: {
                            clientId
                        }
                    },

                    _count: {
                        _all: true
                    }

                });

            // 3. Initialize every status with zero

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

            // 4. Populate actual database counts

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

            // 6. Calculate additional statistics

            const pendingReview =
                statusCounts.APPLIED +
                statusCounts.PROCESSING +
                statusCounts.UNDER_REVIEW;

            const remainingOpenings = Math.max(

                job.openings - statusCounts.SELECTED,

                0

            );

            // 7. Return statistics

            return res.status(200).json({

                message: "Application statistics fetched successfully",

                job,

                statistics: {

                    totalApplications,

                    statusCounts,

                    pendingReview,

                    remainingOpenings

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

router.get("/applications/:id",verifiedClientMiddleware,async (req, res) => {

        try {

            const applicationId = req.params.id as string;

            const clientId = req.user!.userId;

            // 1. Fetch application and verify ownership

            const application =
                await prisma.application.findFirst({

                    where: {

                        id: applicationId,

                        job: {
                            clientId
                        }

                    },

                    select: {

                        id: true,

                        status: true,

                        createdAt: true,

                        updatedAt: true,

                        analysis: true,

                        user: {

                            select: {
                                id: true,
                                name: true,
                                email: true
                            }

                        },

                        job: {

                            select: {

                                id: true,

                                title: true,

                                company: true,

                                category: true,

                                description: true,

                                responsibilities: true,

                                requirements: true,

                                status: true,

                                openings: true

                            }

                        },

                        resume: {

                            select: {

                                id: true,

                                fileName: true,

                                parsedData: true,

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

            // 3. Restrict access to withdrawn resumes

            if (
                application.status ===
                ApplicationStatus.WITHDRAWN
            ) {

                return res.status(200).json({

                    message: "Application has been withdrawn",

                    application: {

                        id: application.id,

                        status: application.status,

                        createdAt: application.createdAt,

                        job: {
                            id: application.job.id,
                            title: application.job.title
                        }

                    }

                });

            }

            // 4. Select relevant resume information

            const parsed = application.resume.parsedData;
            const relevantResumeData = parsed && typeof parsed === "object" &&
                !Array.isArray(parsed) && parsed.extractionPending === true
                ? null
                : getRelevantResumeData(parsed);

            // 5. Return application details

            return res.status(200).json({

                message: "Application details fetched successfully",

                application: {

                    ...application,

                    resume: {

                        ...application.resume,

                        parsedData: relevantResumeData

                    }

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

router.patch("/applications/:id/status",verifiedClientMiddleware,async (req, res) => {

        try {

            const applicationId = req.params.id as string;

            const clientId = req.user!.userId;

            // 1. Validate request body

            const parsedData =
                UpdateApplicationStatusSchema.safeParse(
                    req.body
                );

            if (!parsedData.success) {

                return res.status(400).json({

                    message: "Invalid application status",

                    errors: parsedData.error.issues

                });

            }

            const { status } = parsedData.data;

            // 2. Start database transaction

            const result = await prisma.$transaction(

                async (tx) => {

                    // 3. Fetch application and verify ownership

                    const application =
                        await tx.application.findFirst({

                            where: {

                                id: applicationId,

                                job: {
                                    clientId
                                }

                            },

                            select: {

                                id: true,

                                status: true,

                                jobId: true,

                                job: {

                                    select: {
                                        openings: true
                                    }

                                }

                            }

                        });

                    if (!application) {

                        return {
                            statusCode: 404,
                            message: "Application not found"
                        };

                    }

                    // 4. Handle repeated requests

                    if (application.status === status) {

                        return {
                            statusCode: 200,
                            message: "Application already has this status",
                            application: {
                                id: application.id,
                                status: application.status
                            }
                        };

                    }

                    // 5. Validate status transition

                    const isAllowed =
                        canUpdateApplicationStatus(
                            application.status,
                            status
                        );

                    if (!isAllowed) {

                        return {
                            statusCode: 409,
                            message: "Invalid application status transition"
                        };

                    }

                    // 6. Check available openings

                    if (
                        status === ApplicationStatus.SELECTED
                    ) {

                        const selectedCount =
                            await tx.application.count({

                                where: {

                                    jobId: application.jobId,

                                    status:
                                        ApplicationStatus.SELECTED

                                }

                            });

                        if (
                            selectedCount >=
                            application.job.openings
                        ) {

                            return {
                                statusCode: 409,
                                message: "All job openings have been filled"
                            };

                        }

                    }

                    // 7. Update application conditionally

                    const updated =
                        await tx.application.updateMany({

                            where: {

                                id: applicationId,

                                status: application.status,

                                job: {
                                    clientId
                                }

                            },

                            data: {
                                status
                            }

                        });

                    if (updated.count === 0) {

                        return {
                            statusCode: 409,
                            message: "Application status changed. Please refresh and try again."
                        };

                    }

                    // 8. Fetch updated application

                    const updatedApplication =
                        await tx.application.findUnique({

                            where: {
                                id: applicationId
                            },

                            select: {

                                id: true,

                                status: true,

                                updatedAt: true

                            }

                        });

                    return {

                        statusCode: 200,

                        message: "Application status updated successfully",

                        application: updatedApplication

                    };

                },

                {
                    isolationLevel: "Serializable"
                }

            );

            // 9. Return response after transaction commits

            const { statusCode, ...response } = result;

            return res.status(statusCode).json(response);

        } catch (error) {

            // Handle concurrent transaction conflicts

            if (
                typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "P2034"
            ) {

                return res.status(409).json({

                    message: "Concurrent update detected. Please refresh and try again."

                });

            }

            console.error(error);

            return res.status(500).json({

                message: "Internal server error"

            });

        }

    }
);

export default router;