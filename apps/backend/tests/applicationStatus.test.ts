import { describe, test, expect } from "bun:test";

import { ApplicationStatus } from "@repo/db";

import {
    canUpdateApplicationStatus
} from "../utils/applicationStatusTransitions";
import {
    canWithdrawApplication
} from "../utils/applicationStatusTransitions";
describe("Application status transitions", () => {

    test("UNDER_REVIEW can move to SHORTLISTED", () => {

        const result = canUpdateApplicationStatus(
            ApplicationStatus.UNDER_REVIEW,
            ApplicationStatus.SHORTLISTED
        );

        expect(result).toBe(true);

    });

    test("UNDER_REVIEW can move to REJECTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.UNDER_REVIEW,
                ApplicationStatus.REJECTED
            )
        ).toBe(true);

    });

    test("UNDER_REVIEW cannot directly move to SELECTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.UNDER_REVIEW,
                ApplicationStatus.SELECTED
            )
        ).toBe(false);

    });

    test("SHORTLISTED can move to SELECTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.SHORTLISTED,
                ApplicationStatus.SELECTED
            )
        ).toBe(true);

    });

    test("SHORTLISTED can move to REJECTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.SHORTLISTED,
                ApplicationStatus.REJECTED
            )
        ).toBe(true);

    });

    test("SELECTED cannot move to REJECTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.SELECTED,
                ApplicationStatus.REJECTED
            )
        ).toBe(false);

    });

    test("REJECTED cannot move to SHORTLISTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.REJECTED,
                ApplicationStatus.SHORTLISTED
            )
        ).toBe(false);

    });

    test("PROCESSING cannot move to SHORTLISTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.PROCESSING,
                ApplicationStatus.SHORTLISTED
            )
        ).toBe(false);

    });

    test("WITHDRAWN cannot move to SELECTED", () => {

        expect(
            canUpdateApplicationStatus(
                ApplicationStatus.WITHDRAWN,
                ApplicationStatus.SELECTED
            )
        ).toBe(false);

    });

});

describe("Complete status transition matrix", () => {

    const statuses = Object.values(ApplicationStatus);

    const allowedTransitions = new Set([

        "UNDER_REVIEW:SHORTLISTED",

        "UNDER_REVIEW:REJECTED",

        "SHORTLISTED:SELECTED",

        "SHORTLISTED:REJECTED"

    ]);

    for (const current of statuses) {

        for (const target of statuses) {

            test(`${current} -> ${target}`, () => {

                const expected = allowedTransitions.has(
                    `${current}:${target}`
                );

                const result = canUpdateApplicationStatus(
                    current,
                    target
                );

                expect(result).toBe(expected);

            });

        }

    }

});

describe("Application withdrawal rules", () => {

    const allowedStatuses = new Set<ApplicationStatus>([

        ApplicationStatus.APPLIED,

        ApplicationStatus.PROCESSING,

        ApplicationStatus.UNDER_REVIEW,

        ApplicationStatus.SHORTLISTED

    ]);

    for (const status of Object.values(ApplicationStatus)) {

        test(`Withdrawal from ${status}`, () => {

            const expected = allowedStatuses.has(status);

            const result = canWithdrawApplication(status);

            expect(result).toBe(expected);

        });

    }

});