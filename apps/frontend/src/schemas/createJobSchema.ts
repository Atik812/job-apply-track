
import { z } from "zod";

const optionalNumber = z
    .union([
        z.literal(""),
        z.number().finite().nonnegative()
    ])
    .transform(value =>
        value === "" ? undefined : value
    );

export const CreateJobSchema = z.object({

    title: z.string().trim().min(3).max(150),

    category: z.string().trim().min(2).max(100),

    location: z.string().trim().max(200),

    openings: z.number()
        .int()
        .min(1, "At least one opening is required"),

    minSalary: optionalNumber,

    maxSalary: optionalNumber,

    workMode: z.enum([
        "IN_OFFICE",
        "REMOTE",
        "HYBRID"
    ]),

    employmentType: z.enum([
        "FULL_TIME",
        "PART_TIME",
        "INTERNSHIP",
        "CONTRACT"
    ]),

    eligibility: z.array(
        z.enum([
            "FRESHER",
            "EXPERIENCED",
            "STUDENT"
        ])
    ).min(1, "Select at least one eligibility type"),

    minExperience: optionalNumber,

    maxExperience: optionalNumber,

    aboutCompany: z.string().trim().max(5000),

    description: z.string()
        .trim()
        .min(30, "Enter at least 30 characters")
        .max(15000),

    responsibilities: z.array(

        z.object({

            value: z.string()
                .trim()
                .min(3, "Enter a responsibility")
                .max(1000)

        })

    ).min(1).max(30),

    deadline: z.string()

}).superRefine((data, ctx) => {

    if (
        data.workMode !== "REMOTE" &&
        data.location.length < 2
    ) {

        ctx.addIssue({
            code: "custom",
            path: ["location"],
            message: "Location is required"
        });

    }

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

    for (const field of ["minSalary", "maxSalary"] as const) {

        const value = data[field];

        if (value !== undefined && !Number.isInteger(value)) {

            ctx.addIssue({
                code: "custom",
                path: [field],
                message: "Enter salary in whole rupees"
            });

        }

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

    if (data.deadline) {

        const deadline = new Date(data.deadline).getTime();

        if (
            !Number.isFinite(deadline) ||
            deadline <= Date.now()
        ) {

            ctx.addIssue({
                code: "custom",
                path: ["deadline"],
                message: "Deadline must be in the future"
            });

        }

    }

});

export type CreateJobFormInput =
    z.input<typeof CreateJobSchema>;

export type CreateJobFormData =
    z.output<typeof CreateJobSchema>;
