
import {

    Building2,

    MapPin,

    FileText,

    ArrowRight,

    CalendarDays

} from "lucide-react";

import { Link } from "react-router";

import type {
    ApplicationListResponse
} from "../../types/application";

import ApplicationStatusBadge
    from "../dashboard/ApplicationStatusBadge";

import {

    formatDate,

    formatEnum,

    formatSalary

} from "../../utils/formatJob";


type ApplicationItem =
    ApplicationListResponse["applications"][number];


interface ApplicationCardProps {

    application: ApplicationItem;

}


export default function ApplicationCard({

    application

}: ApplicationCardProps) {

    const { job, resume } = application;

    return (

        <article className="bg-white border
                            border-kite-border
                            rounded-md p-5
                            space-y-4">

            <div className="flex flex-wrap
                            items-start gap-3">

                <div className="w-12 h-12
                                shrink-0 rounded-md
                                bg-kite-blue-light
                                flex items-center
                                justify-center">

                    <Building2

                        size={25}

                        className="text-kite-blue"

                    />

                </div>


                <div className="flex-1 min-w-40">

                    <h2 className="font-medium
                                   text-kite-text">

                        {job.title}

                    </h2>

                    <p className="text-sm
                                  text-kite-secondary mt-1">

                        {job.company}

                    </p>

                </div>


                <ApplicationStatusBadge

                    status={application.status}

                />

            </div>


            <div className="flex flex-wrap
                            gap-4 text-sm
                            text-kite-secondary">

                <span className="flex items-center gap-2">

                    <MapPin size={16} />

                    {job.location ??
                        (job.workMode === "REMOTE"
                            ? "Remote"
                            : "Not specified")}

                </span>

                <span>

                    {formatEnum(job.employmentType)}

                </span>

                <span>

                    {formatEnum(job.workMode)}

                </span>

            </div>


            <p className="text-sm
                          font-medium text-kite-green">

                {formatSalary(

                    job.minSalary,

                    job.maxSalary,

                    job.currency

                )}

            </p>


            <div className="flex items-center
                            gap-2 text-sm
                            text-kite-secondary">

                <FileText size={17} />

                <span className="truncate">

                    {resume.fileName}

                </span>

            </div>


            <div className="flex flex-wrap
                            items-center
                            justify-between gap-3
                            pt-4 border-t
                            border-kite-border">

                <span className="flex items-center
                                 gap-2 text-xs
                                 text-kite-muted">

                    <CalendarDays size={15} />

                    Applied {formatDate(application.createdAt)}

                </span>


                <Link

                    to={`/user/applications/${application.id}`}

                    className="flex items-center
                               gap-2 text-sm
                               text-kite-blue"

                >

                    View Details

                    <ArrowRight size={16} />

                </Link>

            </div>

        </article>

    );

}
