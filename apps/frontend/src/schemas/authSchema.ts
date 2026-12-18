import { z } from "zod";

export const LoginSchema = z.object({

    email: z.string()
        .trim()
        .email("Enter a valid email address")
        .toLowerCase(),

    password: z.string()
        .min(1, "Password is required")
        .max(128)

});

export const RegisterSchema = z.object({

    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters"),

    email: z.string()
        .trim()
        .email("Enter a valid email address")
        .toLowerCase(),

    password: z.string()
        .min(8, "Password must contain at least 8 characters")
        .max(128),

    confirmPassword: z.string()
        .min(1, "Confirm your password")

}).refine((data) => {

    return data.password === data.confirmPassword;

}, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});


export const ClientRegisterSchema = RegisterSchema.safeExtend({

    companyName: z.string()
        .trim()
        .min(2, "Company name is required"),

    companyEmail: z.string()
        .trim()
        .email("Enter a valid company email")
        .toLowerCase(),

    companyWebsite: z.union([
        z.literal(""),
        z.string().url("Enter a valid website URL")
    ]).optional(),

    designation: z.string()
        .trim()
        .min(2, "Designation is required"),

    companyDescription: z.string()
        .trim()
        .max(2000)
        .optional()

});


export type LoginFormData =
    z.infer<typeof LoginSchema>;

export type RegisterFormData =
    z.infer<typeof RegisterSchema>;

export type ClientRegisterFormData =
    z.infer<typeof ClientRegisterSchema>;