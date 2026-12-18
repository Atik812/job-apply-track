
import {
    ArrowLeft,
    UserRound,
    Mail,
    RefreshCw,
    CalendarDays
} from "lucide-react";

import { Link, useParams } from "react-router";

import { toast } from "sonner";

import {
    useApplicantDetails,
    useUpdateApplicantStatus
} from "../../hooks/useApplicants";

import type {
    RecruiterDecision
} from "../../types/applicant";

import MatchingReport
    from "../../components/client/MatchingReport";

import ParsedResume
    from "../../components/client/ParsedResume";

import ApplicantActions
    from "../../components/client/ApplicantActions";

import ApplicationStatusBadge
    from "../../components/dashboard/ApplicationStatusBadge";

import PageLoader
    from "../../components/common/PageLoader";

import { formatDate } from "../../utils/formatJob";

import { getApiError } from "../../utils/getApiError";


export default function ApplicantDetails() {

    const { applicationId } = useParams();

    const applicantQuery =
        useApplicantDetails(applicationId ?? "");

    const updateMutation =
        useUpdateApplicantStatus();


    async function handleStatusUpdate(
        status: RecruiterDecision
    ) {

        if (!applicationId || updateMutation.isPending) return;

        try {

            const response =
                await updateMutation.mutateAsync({

                    applicationId,
                    status

                });

            toast.success(response.message);

            await applicantQuery.refetch();

        } catch (error) {

            toast.error(getApiError(error));

            await applicantQuery.refetch();

        }

    }


    if (!applicationId) {

        return <p>Invalid application ID.</p>;

    }


    if (applicantQuery.isPending) {

        return (

            <PageLoader message="Loading candidate details..." />

        );

    }


    if (applicantQuery.isError || !applicantQuery.data) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">

                    {getApiError(applicantQuery.error)}

                </p>

                <Link

                    to="/client/jobs"

                    className="inline-block mt-4 text-kite-blue"

                >

                    Back to My Jobs

                </Link>

            </div>

        );

    }


    const application = applicantQuery.data.application;


    if (application.status === "WITHDRAWN") {

        return (

            <div className="max-w-3xl mx-auto space-y-6">

                <Link

                    to={`/client/jobs/${application.job.id}/applications`}

                    className="flex items-center gap-2
                               text-kite-blue text-sm"

                >

                    <ArrowLeft size={17} />

                    Back to Applicants

                </Link>

                <section className="bg-white border
                                    border-kite-border
                                    rounded-md p-8">

                    <ApplicationStatusBadge status="WITHDRAWN" />

                    <h1 className="text-xl font-medium mt-4">

                        Application Withdrawn

                    </h1>

                    <p className="text-sm text-kite-secondary mt-3">

                        The candidate has withdrawn this application.
                        Resume information and hiring actions
                        are no longer available.

                    </p>

                </section>

            </div>

        );

    }


    return (

        <div className="max-w-7xl mx-auto space-y-6">

            <div className="flex justify-between items-center">

                <Link

                    to={`/client/jobs/${application.job.id}/applications`}

                    className="flex items-center gap-2
                               text-sm text-kite-blue"

                >

                    <ArrowLeft size={17} />

                    Back to Applicants

                </Link>


                <button

                    type="button"

                    aria-label="Refresh application"

                    disabled={applicantQuery.isFetching}

                    onClick={() => applicantQuery.refetch()}

                    className="text-kite-blue disabled:opacity-50"

                >

                    <RefreshCw

                        size={19}

                        className={
                            applicantQuery.isFetching
                                ? "animate-spin"
                                : ""
                        }

                    />

                </button>

            </div>


            {/* Candidate Header */}

            <section className="bg-white border
                                border-kite-border
                                rounded-md p-6">

                <div className="flex flex-wrap
                                items-start gap-4">

                    <div className="w-16 h-16 rounded-full
                                    bg-kite-blue-light
                                    flex items-center justify-center">

                        <UserRound
                            size={32}
                            className="text-kite-blue"
                        />

                    </div>

                    <div className="flex-1">

                        <h1 className="text-2xl font-medium">

                            {application.user?.name ?? "Candidate"}

                        </h1>

                        <p className="text-sm text-kite-secondary mt-2">

                            Applied for {application.job.title}

                        </p>

                        {application.user?.email && (

                            <p className="flex items-center gap-2
                                          text-sm text-kite-secondary
                                          mt-3 break-all">

                                <Mail size={16} />

                                {application.user.email}

                            </p>

                        )}

                        <p className="flex items-center gap-2
                                      text-xs text-kite-muted mt-2">

                            <CalendarDays size={15} />

                            Applied on {formatDate(application.createdAt)}

                        </p>

                    </div>

                    <ApplicationStatusBadge
                        status={application.status}
                    />

                </div>

            </section>


            <div className="grid lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 space-y-6">

                    {/* Parsed Resume */}

                    {application.resume && (

                        <ParsedResume

                            fileName={application.resume.fileName}

                            parsedData={application.resume.parsedData}

                        />

                    )}


                    {/* AI Report */}

                    <MatchingReport

                        analysis={application.analysis}

                        status={application.status}

                    />

                </div>


                {/* Recruiter Decision Panel */}

                <aside>

                    <div className="lg:sticky lg:top-24 space-y-4">

                        <ApplicantActions

                            status={application.status}

                            isPending={
                                updateMutation.isPending ||
                                applicantQuery.isFetching
                            }

                            onUpdate={handleStatusUpdate}

                        />


                        <div className="bg-white border
                                        border-kite-border
                                        rounded-md p-5">

                            <h3 className="font-medium text-sm">

                                Application Information

                            </h3>

                            <p className="text-xs text-kite-muted mt-4">

                                Application ID

                            </p>

                            <p className="text-xs text-kite-secondary
                                          break-all mt-1">

                                {application.id}

                            </p>

                            {application.updatedAt && (

                                <>

                                    <p className="text-xs text-kite-muted mt-4">

                                        Last Updated

                                    </p>

                                    <p className="text-sm mt-1">

                                        {formatDate(application.updatedAt)}

                                    </p>

                                </>

                            )}

                        </div>

                    </div>

                </aside>

            </div>

        </div>

    );

}
