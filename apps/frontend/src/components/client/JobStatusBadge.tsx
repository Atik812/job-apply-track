import type { JobStatus } from "../../types/job";


interface JobStatusBadgeProps {

    status: JobStatus;

}


export default function JobStatusBadge({

    status

}: JobStatusBadgeProps) {

    const config = {

        DRAFT: {
            label: "Draft",
            style: "bg-gray-100 text-gray-600"
        },

        PUBLISHED: {
            label: "Published",
            style: "bg-green-50 text-kite-green"
        },

        CLOSED: {
            label: "Closed",
            style: "bg-red-50 text-kite-red"
        }

    };

    const current = config[status];

    return (

        <span className={`inline-flex px-3 py-1
                          rounded-full text-xs
                          font-medium ${current.style}`}>

            {current.label}

        </span>

    );

}