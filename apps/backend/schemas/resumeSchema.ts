import { string, z } from "zod";

export const resumeSchema = z.object({
    name:z.string().nullable(),
    email:z.string().nullable(),
    phone:z.string().nullable(),
    location:z.string().nullable(),

    skills: z.object({
        language:z.array(string()),
        frameworks:z.array(string()),
        databases:z.array(string()),
        tools:z.array(string()),
        other:z.array(string())

    }),
    experince:z.object({
        company:z.string().nonempty(),
        start:z.string().nonempty(),
        end:z.string().nonempty()
    }),
    projects:z.array(z.object({
        title:z.string(),
        description:z.array(string()),
        technologies:z.array(string())
    })),
    education:z.array(z.object({
        institution:z.string(),
        degree:z.string(),
        year:z.string()
    }))
})