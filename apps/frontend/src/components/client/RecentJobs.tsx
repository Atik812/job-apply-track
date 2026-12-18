import {
    Briefcase,
    ArrowRight
} from "lucide-react";

import { Link } from "react-router";

import type { ClientJob } from "../../types/client";

import JobStatusBadge from "./JobStatusBadge";

import { formatDate } from "../../utils/formatJob";


interface RecentJobsProps {

    jobs: ClientJob[];

}


export default function RecentJobs({

    jobs

}: RecentJobsProps) {

    return (

        <section className="bg-white border
                            border-kite-border
                            rounded-md">

            <div className="flex items-center
                            justify-between
                            p-5 border-b
                            border-kite-border">

                <h2 className="font-medium text-kite-text">

                    Recent Jobs

                </h2>

                <Link

                    to="/client/jobs"

                    className="flex items-center gap-2
                               text-sm text-kite-blue"

                >

                    View All

                    <ArrowRight size={16} />

                </Link>

            </div>


            {jobs.length === 0 ? (

                <div className="p-10 text-center">

                    <Briefcase

                        size={40}

                        className="mx-auto text-kite-muted"

                    />

                    <h3 className="text-kite-text mt-4">

                        No Jobs Published Yet

                    </h3>

                    <p className="text-sm
                                  text-kite-secondary mt-2">

                        Publish your first job to start
                        receiving applications.

                    </p>

                    <Link

                        to="/client/jobs/create"

                        className="inline-block mt-5
                                   bg-kite-blue text-white
                                   rounded-md px-5 py-2
                                   text-sm"

                    >

                        Post a Job

                    </Link>

                </div>

            ) : (

                <div className="overflow-x-auto">

                    <table className="w-full text-left text-sm">

                        <thead className="bg-kite-bg
                                          text-kite-secondary">

                            <tr>

                                <th className="p-4 font-medium">
                                    Job Title
                                </th>

                                <th className="p-4 font-medium">
                                    Applications
                                </th>

                                <th className="p-4 font-medium">
                                    Posted On
                                </th>

                                <th className="p-4 font-medium">
                                    Status
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {jobs.map(job => (

                                <tr

                                    key={job.id}

                                    className="border-t
                                               border-kite-border"

                                >

                                    <td className="p-4">

                                        <Link

                                            to={`/client/jobs/${job.id}`}

                                            className="text-kite-blue
                                                       font-medium"

                                        >

                                            {job.title}

                                        </Link>

                                        <p className="text-xs
                                                      text-kite-muted mt-1">

                                            {job.category}

                                        </p>

                                    </td>


                                    <td className="p-4 text-kite-text">

                                        {job._count.applications}

                                    </td>


                                    <td className="p-4
                                                   text-kite-secondary
                                                   whitespace-nowrap">

                                        {formatDate(job.createdAt)}

                                    </td>


                                    <td className="p-4">

                                        <JobStatusBadge
                                            status={job.status}
                                        />

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </section>

    );

}