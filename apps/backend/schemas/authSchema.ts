import { z } from "zod";

export const RegisterSchema = z.object({
    name: z.string().trim().min(3),
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(8).max(128)
});

export const LoginSchema = z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1).max(128)
});

export const ClientRegisterSchema = RegisterSchema.extend({
    companyName: z.string().trim().min(2),
    companyEmail: z.string().trim().email().toLowerCase(),
    companyWebsite: z.string().url().optional(),
    designation: z.string().trim().min(2),
    companyDescription: z.string().trim().max(2000).optional()
});

