import type {
    VerificationStatus
} from "../../types/auth";

const statusConfig = {
    PENDING: {
        label: "Pending Verification",
        style: "bg-orange-50 text-kite-orange"
    },
    VERIFIED: {
        label: "Verified",
        style: "bg-green-50 text-kite-green"
    },
    REJECTED: {
        label: "Rejected",
        style: "bg-red-50 text-kite-red"
    }
};

export default function VerificationStatusBadge({
    status
}: {
    status: VerificationStatus;
}) {
    const config = statusConfig[status];

    return (
        <span className={`inline-flex rounded-full
                          px-3 py-1 text-xs font-medium
                          ${config.style}`}>
            {config.label}
        </span>
    );
}