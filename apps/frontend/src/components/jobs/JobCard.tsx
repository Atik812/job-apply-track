
import {
    Building2,
    MapPin,
    Briefcase,
    IndianRupee,
    Clock,
    ArrowRight,
    Users
} from "lucide-react";

import { Link } from "react-router";

import type { Job } from "../../types/job";

import {
    formatEnum,
    formatSalary,
    formatExperience,
    formatDate
} from "../../utils/formatJob";


interface JobCardProps {
    job: Job;
}


export default function JobCard({
    job
}: JobCardProps) {

    return (

        <article className="bg-white border
                            border-kite-border
                            rounded-md p-5
                            hover:border-kite-blue
                            transition-colors">

            <div className="flex items-start gap-4">

                <div className="w-12 h-12 shrink-0
                                rounded-md bg-kite-blue-light
                                flex items-center justify-center">

                    <Building2
                        size={25}
                        className="text-kite-blue"
                    />

                </div>

                <div className="min-w-0">

                    <Link
                        to={`/user/jobs/${job.id}`}
                        className="text-lg font-medium
                                   text-kite-text
                                   hover:text-kite-blue"
                    >
                        {job.title}
                    </Link>

                    <p className="text-sm
                                  text-kite-secondary mt-1">
                        {job.company}
                    </p>

                    <p className="text-xs
                                  text-kite-muted mt-1">
                        {job.category}
                    </p>

                </div>

            </div>


            <div className="flex flex-wrap gap-4
                            mt-5 text-sm
                            text-kite-secondary">

                <span className="flex items-center gap-2">

                    <MapPin size={16} />

                    {job.location ??
                        (job.workMode === "REMOTE"
                            ? "Remote"
                            : "Not specified")}

                </span>

                <span className="flex items-center gap-2">

                    <Briefcase size={16} />

                    {formatEnum(job.workMode)}

                </span>

                <span className="flex items-center gap-2">

                    <Clock size={16} />

                    {formatExperience(
                        job.minExperience,
                        job.maxExperience
                    )}

                </span>

                <span className="flex items-center gap-2">

                    <Users size={16} />

                    {job.openings} openings

                </span>

            </div>


            <div className="flex flex-wrap gap-2 mt-4">

                <span className="bg-kite-bg
                                 text-kite-secondary
                                 text-xs px-3 py-1
                                 rounded-full">

                    {formatEnum(job.employmentType)}

                </span>

                {job.eligibility.map(item => (

                    <span
                        key={item}
                        className="bg-kite-blue-light
                                   text-kite-blue
                                   text-xs px-3 py-1
                                   rounded-full"
                    >
                        {formatEnum(item)}
                    </span>

                ))}

            </div>


            <div className="flex items-center gap-2
                            mt-5 text-kite-green
                            text-sm font-medium">

                <IndianRupee size={17} />

                {formatSalary(
                    job.minSalary,
                    job.maxSalary,
                    job.currency
                )}

            </div>


            <p className="text-sm text-kite-secondary
                          mt-4 line-clamp-2">

                {job.description}

            </p>


            <div className="flex flex-wrap
                            items-center justify-between
                            gap-3 mt-5 pt-4 border-t
                            border-kite-border">

                <div className="text-xs text-kite-muted">

                    Posted {formatDate(job.createdAt)}

                    {job.deadline && (

                        <p className="mt-1">

                            Apply by {formatDate(job.deadline)}

                        </p>

                    )}

                </div>

                <Link
                    to={`/user/jobs/${job.id}`}
                    className="inline-flex items-center
                               gap-2 bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white text-sm
                               px-4 py-2 rounded-md"
                >

                    View Details

                    <ArrowRight size={16} />

                </Link>

            </div>

        </article>

    );

}
