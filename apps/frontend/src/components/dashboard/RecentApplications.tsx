
import { FileText, ArrowRight } from "lucide-react";

import { Link } from "react-router";

import type {
    Application
} from "../../types/application";

import ApplicationStatusBadge
    from "./ApplicationStatusBadge";


interface RecentApplicationsProps {

    applications: Application[];

}


export default function RecentApplications({
    applications
}: RecentApplicationsProps) {

    return (

        <section className="bg-white
                            border border-kite-border
                            rounded-md overflow-hidden">

            <div className="flex items-center
                            justify-between
                            gap-3 p-5 sm:p-6">

                <h2 className="text-lg font-medium
                               text-kite-text">

                    Recent Applications

                </h2>

                <Link
                    to="/user/applications"
                    className="text-sm text-kite-blue
                               flex items-center gap-1
                               whitespace-nowrap"
                >

                    View all

                    <ArrowRight size={15} />

                </Link>

            </div>


            {applications.length === 0 ? (

                <div className="py-12 px-5
                                text-center">

                    <FileText
                        size={40}
                        className="mx-auto
                                   text-kite-muted
                                   mb-4"
                    />

                    <h3 className="font-medium
                                   text-kite-text">

                        No applications yet

                    </h3>

                    <p className="text-sm
                                  text-kite-secondary
                                  mt-2">

                        Explore available jobs and
                        submit your first application.

                    </p>

                    <Link
                        to="/user/jobs"
                        className="inline-block mt-5
                                   bg-kite-blue
                                   hover:bg-kite-blue-hover
                                   text-white text-sm
                                   px-5 py-2 rounded-md"
                    >

                        Explore Jobs

                    </Link>

                </div>

            ) : (

                <div className="overflow-x-auto">

                    <table className="w-full
                                      text-left
                                      text-sm">

                        <thead className="bg-kite-bg
                                          text-kite-secondary
                                          border-y
                                          border-kite-border">

                            <tr>

                                <th className="px-5 py-3 font-medium">
                                    Job
                                </th>

                                <th className="px-5 py-3 font-medium">
                                    Applied On
                                </th>

                                <th className="px-5 py-3 font-medium">
                                    Status
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {applications.map(application => (

                                <tr
                                    key={application.id}
                                    className="border-b
                                               border-kite-border
                                               last:border-0
                                               hover:bg-kite-bg"
                                >

                                    <td className="px-5 py-4">

                                        <p className="font-medium
                                                      text-kite-text">

                                            {application.job.title}

                                        </p>

                                        <p className="text-xs
                                                      text-kite-muted
                                                      mt-1">

                                            {application.job.company}

                                        </p>

                                    </td>


                                    <td className="px-5 py-4
                                                   text-kite-secondary
                                                   whitespace-nowrap">

                                        {new Date(
                                            application.createdAt
                                        ).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric"
                                            }
                                        )}

                                    </td>


                                    <td className="px-5 py-4">

                                        <ApplicationStatusBadge
                                            status={application.status}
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
