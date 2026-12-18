
import {
    CircleCheck,
    ArrowRight
} from "lucide-react";

import { Link } from "react-router";

import type {
    ApplyJobResponse
} from "../../types/application";


interface ApplicationSuccessProps {

    result: ApplyJobResponse;

    jobTitle: string;

    company: string;

}


export default function ApplicationSuccess({

    result,

    jobTitle,

    company

}: ApplicationSuccessProps) {

    return (

        <div className="max-w-xl mx-auto
                        bg-white border
                        border-kite-border
                        rounded-md p-8
                        text-center">

            <div className="w-20 h-20 mx-auto
                            bg-green-50 rounded-full
                            flex items-center
                            justify-center">

                <CircleCheck
                    size={45}
                    className="text-kite-green"
                />

            </div>


            <h1 className="text-2xl font-medium
                           text-kite-text mt-6">

                Application Submitted!

            </h1>


            <p className="text-sm
                          text-kite-secondary mt-3">

                You have successfully applied for

            </p>

            <p className="font-medium text-kite-text mt-2">

                {jobTitle}

            </p>

            <p className="text-sm text-kite-secondary">

                {company}

            </p>


            <div className="bg-kite-bg
                            rounded-md p-4 mt-6
                            text-left space-y-2">

                <p className="text-xs text-kite-muted">

                    Application ID

                </p>

                <p className="text-sm text-kite-text
                              break-all">

                    {result.application.id}

                </p>

                <p className="text-xs
                              text-kite-secondary mt-3">

                    Your application has been received.
                    You can track its status using the
                    Track Application button below.

                </p>

            </div>


            <div className="flex flex-col gap-3 mt-6">

                {/* Track Application */}

                <Link

                    to={`/user/applications/${result.application.id}`}

                    className="flex items-center
                               justify-center gap-2
                               bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white rounded-md
                               py-3 text-sm"

                >

                    Track Application

                    <ArrowRight size={17} />

                </Link>


                {/* Go to Dashboard */}

                <Link

                    to="/user/dashboard"

                    className="border border-kite-border
                               text-kite-blue rounded-md
                               py-3 text-sm
                               hover:bg-kite-blue-light"

                >

                    Go to Dashboard

                </Link>


                {/* Explore More Jobs */}

                <Link

                    to="/user/jobs"

                    className="border border-kite-border
                               text-kite-blue rounded-md
                               py-3 text-sm
                               hover:bg-kite-blue-light"

                >

                    Explore More Jobs

                </Link>

            </div>

        </div>

    );

}
