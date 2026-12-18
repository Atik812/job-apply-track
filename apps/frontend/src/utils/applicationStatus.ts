
import type {
    ApplicationStatus
} from "../types/application";


export const APPLICATION_STATUSES:
    ApplicationStatus[] = [

        "APPLIED",

        "PROCESSING",

        "UNDER_REVIEW",

        "SHORTLISTED",

        "SELECTED",

        "REJECTED",

        "WITHDRAWN"

    ];


export const APPLICATION_STATUS_INFO:
    Record<ApplicationStatus, {
        label: string;
        description: string;
    }> = {

    APPLIED: {

        label: "Applied",

        description:
            "Your application has been received."

    },

    PROCESSING: {

        label: "Processing",

        description:
            "Your resume is being analyzed for job-related information."

    },

    UNDER_REVIEW: {

        label: "Under Review",

        description:
            "Your application is awaiting a recruiter decision."

    },

    SHORTLISTED: {

        label: "Shortlisted",

        description:
            "The recruiter has shortlisted your application."

    },

    SELECTED: {

        label: "Selected",

        description:
            "The recruiter has selected your application."

    },

    REJECTED: {

        label: "Rejected",

        description:
            "The recruiter has decided not to proceed with your application."

    },

    WITHDRAWN: {

        label: "Withdrawn",

        description:
            "You have withdrawn this application."

    }

};
