
import { describe, test, expect } from "bun:test";

import {
    LoginSchema,
    RegisterSchema,
    ClientRegisterSchema
} from "../schemas/authSchema";


const validUser = {
    name: "Test Candidate",
    email: "candidate@example.com",
    password: "CandidateTest@123",
    confirmPassword: "CandidateTest@123"
};


const validClient = {
    ...validUser,
    companyName: "TechNova Solutions",
    companyEmail: "hr@example.com",
    companyWebsite: "https://example.com",
    designation: "HR Manager",
    companyDescription: "Software development company"
};


// Login tests

describe("LoginSchema", () => {

    test("accepts valid login credentials", () => {

        const result = LoginSchema.safeParse({
            email: validUser.email,
            password: validUser.password
        });

        expect(result.success).toBe(true);

    });

    test("rejects invalid email", () => {

        const result = LoginSchema.safeParse({
            email: "invalid-email",
            password: validUser.password
        });

        expect(result.success).toBe(false);

    });

    test("rejects empty password", () => {

        const result = LoginSchema.safeParse({
            email: validUser.email,
            password: ""
        });

        expect(result.success).toBe(false);

    });

    test("normalizes email address", () => {

        const result = LoginSchema.parse({
            email: "  CANDIDATE@EXAMPLE.COM  ",
            password: validUser.password
        });

        expect(result.email).toBe(
            "candidate@example.com"
        );

    });

});


// Candidate registration tests

describe("RegisterSchema", () => {

    test("accepts valid registration data", () => {

        const result = RegisterSchema.safeParse(validUser);

        expect(result.success).toBe(true);

    });

    test("rejects short name", () => {

        const result = RegisterSchema.safeParse({
            ...validUser,
            name: "AB"
        });

        expect(result.success).toBe(false);

    });

    test("rejects invalid email", () => {

        const result = RegisterSchema.safeParse({
            ...validUser,
            email: "invalid-email"
        });

        expect(result.success).toBe(false);

    });

    test("rejects short password", () => {

        const result = RegisterSchema.safeParse({
            ...validUser,
            password: "123",
            confirmPassword: "123"
        });

        expect(result.success).toBe(false);

    });

    test("rejects mismatched passwords", () => {

        const result = RegisterSchema.safeParse({
            ...validUser,
            confirmPassword: "DifferentPassword"
        });

        expect(result.success).toBe(false);

    });

    test("rejects passwords longer than 128 characters", () => {

        const password = "a".repeat(129);

        const result = RegisterSchema.safeParse({
            ...validUser,
            password,
            confirmPassword: password
        });

        expect(result.success).toBe(false);

    });

});


// Recruiter registration tests

describe("ClientRegisterSchema", () => {

    test("accepts valid recruiter data", () => {

        const result =
            ClientRegisterSchema.safeParse(validClient);

        expect(result.success).toBe(true);

    });

    test("rejects empty company name", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            companyName: ""
        });

        expect(result.success).toBe(false);

    });

    test("rejects invalid company email", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            companyEmail: "invalid-email"
        });

        expect(result.success).toBe(false);

    });

    test("rejects invalid company website", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            companyWebsite: "invalid-url"
        });

        expect(result.success).toBe(false);

    });

    test("accepts empty optional website", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            companyWebsite: ""
        });

        expect(result.success).toBe(true);

    });

    test("accepts missing optional fields", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            companyWebsite: undefined,
            companyDescription: undefined
        });

        expect(result.success).toBe(true);

    });

    test("rejects empty designation", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            designation: ""
        });

        expect(result.success).toBe(false);

    });

    test("rejects description longer than 2000 characters", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            companyDescription: "a".repeat(2001)
        });

        expect(result.success).toBe(false);

    });

    test("preserves password confirmation validation", () => {

        const result = ClientRegisterSchema.safeParse({
            ...validClient,
            confirmPassword: "DifferentPassword"
        });

        expect(result.success).toBe(false);

    });

});
