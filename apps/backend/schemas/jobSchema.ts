import { z } from "zod";

import {
    WorkMode,
    EmploymentType,
    Eligibility
} from "@repo/db";

export const CreateJobSchema = z.object({

    title: z.string().trim().min(3).max(150),

    category: z.string().trim().min(2).max(100),

    location: z.string().trim().min(2).optional(),

    openings: z.number().int().positive().default(1),

    minSalary: z.number().int().nonnegative().optional(),

    maxSalary: z.number().int().nonnegative().optional(),

    workMode: z.enum(WorkMode),

    employmentType: z.enum(EmploymentType),

    eligibility: z.array(z.enum(Eligibility)).min(1),

    minExperience: z.number().nonnegative().optional(),

    maxExperience: z.number().nonnegative().optional(),

    aboutCompany: z.string().trim().max(5000).optional(),

    description: z.string().trim().min(30).max(15000),

    responsibilities: z.array(
        z.string().trim().min(3).max(1000)
    ).min(1).max(30),

    deadline: z.iso.datetime({ offset: true }).optional()

}).superRefine((data, ctx) => {

    if (
        data.minSalary !== undefined &&
        data.maxSalary !== undefined &&
        data.minSalary > data.maxSalary
    ) {
        ctx.addIssue({
            code: "custom",
            path: ["maxSalary"],
            message: "Maximum salary must be greater than or equal to minimum salary"
        });
    }

    if (
        data.minExperience !== undefined &&
        data.maxExperience !== undefined &&
        data.minExperience > data.maxExperience
    ) {
        ctx.addIssue({
            code: "custom",
            path: ["maxExperience"],
            message: "Maximum experience must be greater than or equal to minimum experience"
        });
    }

    if (
        data.workMode !== WorkMode.REMOTE &&
        !data.location
    ) {
        ctx.addIssue({
            code: "custom",
            path: ["location"],
            message: "Location is required for in-office and hybrid jobs"
        });
    }

    if (
        data.deadline &&
        new Date(data.deadline).getTime() <= Date.now()
    ) {
        ctx.addIssue({
            code: "custom",
            path: ["deadline"],
            message: "Deadline must be in the future"
        });
    }
});