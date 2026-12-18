import { ApplicationStatus } from "@repo/db";

const ALLOWED_TRANSITIONS: Record<
    ApplicationStatus,
    ApplicationStatus[]
> = {

    APPLIED: [],

    PROCESSING: [],

    UNDER_REVIEW: [
        ApplicationStatus.SHORTLISTED,
        ApplicationStatus.REJECTED
    ],

    SHORTLISTED: [
        ApplicationStatus.SELECTED,
        ApplicationStatus.REJECTED
    ],

    SELECTED: [],

    REJECTED: [],

    WITHDRAWN: []

};

export function canUpdateApplicationStatus(

    currentStatus: ApplicationStatus,

    newStatus: ApplicationStatus

): boolean {

    return ALLOWED_TRANSITIONS[currentStatus]
        .includes(newStatus);

}

export const WITHDRAWABLE_STATUSES: ApplicationStatus[] = [

    ApplicationStatus.APPLIED,

    ApplicationStatus.PROCESSING,

    ApplicationStatus.UNDER_REVIEW,

    ApplicationStatus.SHORTLISTED

];

export function canWithdrawApplication(
    status: ApplicationStatus
): boolean {

    return WITHDRAWABLE_STATUSES.includes(status);

}