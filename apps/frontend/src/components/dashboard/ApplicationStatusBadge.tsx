
import type {
    ApplicationStatus
} from "../../types/application";


const statusConfig: Record<
    ApplicationStatus,
    {
        label: string;
        className: string;
    }
> = {

    APPLIED: {
        label: "Applied",
        className: "bg-blue-50 text-kite-blue"
    },

    PROCESSING: {
        label: "Processing",
        className: "bg-purple-50 text-purple-600"
    },

    UNDER_REVIEW: {
        label: "Under Review",
        className: "bg-orange-50 text-kite-orange"
    },

    SHORTLISTED: {
        label: "Shortlisted",
        className: "bg-blue-50 text-kite-blue"
    },

    SELECTED: {
        label: "Selected",
        className: "bg-green-50 text-kite-green"
    },

    REJECTED: {
        label: "Rejected",
        className: "bg-red-50 text-kite-red"
    },

    WITHDRAWN: {
        label: "Withdrawn",
        className: "bg-gray-100 text-kite-secondary"
    }

};


interface ApplicationStatusBadgeProps {

    status: ApplicationStatus;

}


export default function ApplicationStatusBadge({
    status
}: ApplicationStatusBadgeProps) {

    const config = statusConfig[status];

    return (

        <span className={`inline-flex items-center
                          px-3 py-1 rounded-full
                          text-xs font-medium
                          whitespace-nowrap
                          ${config.className}`}>

            {config.label}

        </span>

    );

}
