import { describe, test, expect } from "bun:test";

import {
    UpdateApplicationStatusSchema
} from "../schemas/applicationStatusSchema";

describe("Application status validation", () => {

    const validStatuses = [
        "SHORTLISTED",
        "SELECTED",
        "REJECTED"
    ];

    for (const status of validStatuses) {

        test(`Accepts ${status}`, () => {

            const result =
                UpdateApplicationStatusSchema.safeParse({
                    status
                });

            expect(result.success).toBe(true);

        });

    }

    const invalidStatuses = [
        "APPLIED",
        "PROCESSING",
        "UNDER_REVIEW",
        "WITHDRAWN",
        "INVALID_STATUS",
        ""
    ];

    for (const status of invalidStatuses) {

        test(`Rejects ${status}`, () => {

            const result =
                UpdateApplicationStatusSchema.safeParse({
                    status
                });

            expect(result.success).toBe(false);

        });

    }

    test("Rejects missing status", () => {

        const result =
            UpdateApplicationStatusSchema.safeParse({});

        expect(result.success).toBe(false);

    });

    test("Rejects additional fields", () => {

        const result =
            UpdateApplicationStatusSchema.safeParse({

                status: "SELECTED",

                userId: "another-user"

            });

        expect(result.success).toBe(false);

    });

});