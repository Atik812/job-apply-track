
import {
    Briefcase,
    MapPin,
    Users,
    CalendarDays,
    ArrowRight
} from "lucide-react";

import { Link } from "react-router";

import type { ClientJob } from "../../types/client";

import JobStatusBadge from "./JobStatusBadge";

import {
    formatDate,
    formatSalary,
    formatEnum
} from "../../utils/formatJob";


interface ClientJobCardProps {

    job: ClientJob;

}


export default function ClientJobCard({
    job
}: ClientJobCardProps) {

    return (

        <article className="bg-white border
                            border-kite-border
                            rounded-md p-5 space-y-4">

            <div className="flex items-start gap-3">

                <div className="w-11 h-11 rounded-md
                                bg-kite-blue-light
                                flex items-center justify-center">

                    <Briefcase
                        size={22}
                        className="text-kite-blue"
                    />

                </div>

                <div className="flex-1 min-w-0">

                    <Link

                        to={`/client/jobs/${job.id}`}

                        className="font-medium text-kite-blue"

                    >

                        {job.title}

                    </Link>

                    <p className="text-sm text-kite-secondary mt-1">

                        {job.category}

                    </p>

                </div>

                <JobStatusBadge status={job.status} />

            </div>


            <div className="grid sm:grid-cols-2 gap-3
                            text-sm text-kite-secondary">

                <div className="flex items-center gap-2">

                    <MapPin size={16} />

                    {job.location ?? "Remote"}

                </div>

                <div className="flex items-center gap-2">

                    <Briefcase size={16} />

                    {formatEnum(job.employmentType)}

                </div>

                <div className="flex items-center gap-2">

                    <Users size={16} />

                    {job.openings} Openings

                </div>

                <div className="flex items-center gap-2">

                    <CalendarDays size={16} />

                    {formatDate(job.createdAt)}

                </div>

            </div>


            <p className="text-sm text-kite-text">

                {formatSalary(
                    job.minSalary,
                    job.maxSalary,
                    job.currency
                )}

            </p>


            <div className="flex items-center justify-between
                            border-t border-kite-border pt-4">

                <div>

                    <p className="text-xl font-medium text-kite-text">

                        {job._count.applications}

                    </p>

                    <p className="text-xs text-kite-muted">

                        Applications

                    </p>

                </div>


                <Link

                    to={`/client/jobs/${job.id}`}

                    className="flex items-center gap-2
                               text-sm text-kite-blue"

                >

                    Manage Job

                    <ArrowRight size={17} />

                </Link>

            </div>

        </article>

    );

}
