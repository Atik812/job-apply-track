import { z } from "zod";

export const resumeSchema = z.object({

    name: z.string().nullable(),

    email: z.string().nullable(),

    phone: z.string().nullable(),

    location: z.string().nullable(),


    // Technical and non-technical skills

    skills: z.object({

        languages: z.array(z.string()),

        frameworks: z.array(z.string()),

        databases: z.array(z.string()),

        tools: z.array(z.string()),

        other: z.array(z.string())

    }),


    // Professional experience and internships

    experience: z.array(

        z.object({

            company: z.string().nullable(),

            designation: z.string().nullable(),

            start: z.string().nullable(),

            end: z.string().nullable(),

            description: z.array(z.string()),

            technologies: z.array(z.string()),

            skills: z.array(z.string())

        })

    ),


    // Projects

    projects: z.array(

        z.object({

            title: z.string(),

            description: z.array(z.string()),

            technologies: z.array(z.string())

        })

    ),


    // Education

    education: z.array(

        z.object({

            institution: z.string().nullable(),

            degree: z.string().nullable(),

            year: z.string().nullable()

        })

    ),


    // Certifications

    certifications: z.array(z.string())

});


export type ParsedResume =
    z.infer<typeof resumeSchema>;