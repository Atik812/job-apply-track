
import {
    UserRound,
    FileText,
    CalendarDays,
    ArrowRight
} from "lucide-react";

import { Link } from "react-router";

import type { Applicant } from "../../types/applicant";

import ApplicationStatusBadge
    from "../dashboard/ApplicationStatusBadge";

import { formatDate } from "../../utils/formatJob";


interface ApplicantCardProps {

    applicant: Applicant;

}


export default function ApplicantCard({

    applicant

}: ApplicantCardProps) {

    const withdrawn = applicant.status === "WITHDRAWN";

    return (

        <article className="bg-white border
                            border-kite-border
                            rounded-md p-5">

            <div className="flex flex-wrap
                            items-start gap-4">

                <div className="w-12 h-12 rounded-full
                                bg-kite-blue-light
                                flex items-center justify-center">

                    <UserRound
                        size={24}
                        className="text-kite-blue"
                    />

                </div>

                <div className="flex-1 min-w-0">

                    <h3 className="font-medium text-kite-text">

                        {withdrawn
                            ? "Withdrawn Candidate"
                            : applicant.user.name}

                    </h3>

                    {!withdrawn && (

                        <p className="flex items-center gap-2
                                      text-sm text-kite-secondary mt-2">

                            <FileText size={16} />

                            {applicant.resume.fileName}

                        </p>

                    )}

                    <p className="flex items-center gap-2
                                  text-xs text-kite-muted mt-2">

                        <CalendarDays size={15} />

                        Applied on {formatDate(applicant.createdAt)}

                    </p>

                </div>

                <ApplicationStatusBadge
                    status={applicant.status}
                />

            </div>

            <div className="border-t border-kite-border
                            mt-4 pt-4 flex justify-end">

                <Link

                    to={`/client/applications/${applicant.id}`}

                    className="flex items-center gap-2
                               text-kite-blue text-sm"

                >

                    View Application

                    <ArrowRight size={17} />

                </Link>

            </div>

        </article>

    );

}
