import {
    Building2,
    Mail,
    CalendarDays,
    ArrowRight
} from "lucide-react";

import { Link } from "react-router";

import type {
    RecruiterProfile
} from "../../types/admin";

import VerificationStatusBadge
    from "./VerificationStatusBadge";

import { formatDate } from "../../utils/formatJob";

export default function RecruiterCard({
    recruiter
}: {
    recruiter: RecruiterProfile;
}) {
    return (
        <article className="bg-white border
                            border-kite-border
                            rounded-md p-5 space-y-4">

            <div className="flex flex-wrap items-start gap-3">

                <div className="w-12 h-12 rounded-md
                                bg-kite-blue-light
                                flex items-center justify-center">
                    <Building2
                        size={24}
                        className="text-kite-blue"
                    />
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-kite-text">
                        {recruiter.companyName}
                    </h3>

                    <p className="text-sm text-kite-secondary mt-1">
                        {recruiter.user.name}
                    </p>

                    <p className="text-xs text-kite-muted mt-1">
                        {recruiter.designation}
                    </p>
                </div>

                <VerificationStatusBadge
                    status={recruiter.verificationStatus}
                />
            </div>

            <div className="space-y-2 text-sm text-kite-secondary">
                <p className="flex items-center gap-2 break-all">
                    <Mail size={16} className="shrink-0" />
                    {recruiter.companyEmail}
                </p>

                <p className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    Registered on {formatDate(recruiter.createdAt)}
                </p>
            </div>

            <div className="border-t border-kite-border
                            pt-4 flex justify-end">

                <Link
                    to={`/admin/recruiters/${recruiter.id}`}
                    className="flex items-center gap-2
                               text-kite-blue text-sm"
                >
                    {recruiter.verificationStatus === "PENDING"
                        ? "Review Request"
                        : "View Details"
                    }

                    <ArrowRight size={17} />
                </Link>
            </div>
        </article>
    );
}