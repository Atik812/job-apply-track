import Outcome from "../../components/applications/Outcome";

import { useRef, useState } from "react";

import {

    ArrowLeft,

    Building2,

    FileText,

    CalendarDays,

    RefreshCw,

    CircleAlert,

    MapPin

} from "lucide-react";

import {

    Link,

    useParams

} from "react-router";

import { toast } from "sonner";

import {

    useApplicationDetails,

    useWithdrawApplication

} from "../../hooks/useApplications";

import ApplicationStatusBadge
    from "../../components/dashboard/ApplicationStatusBadge";

import ApplicationTracker
    from "../../components/applications/ApplicationTracker";

import WithdrawDialog
    from "../../components/applications/WithdrawDialog";

import PageLoader
    from "../../components/common/PageLoader";

import {

    formatDate,

    formatEnum,

    formatSalary,

    formatExperience

} from "../../utils/formatJob";

import {
    APPLICATION_STATUS_INFO
} from "../../utils/applicationStatus";

import {
    getApiError
} from "../../utils/getApiError";


export default function ApplicationDetails() {

    const { applicationId } = useParams();

    const applicationQuery =
        useApplicationDetails(applicationId ?? "");

    const withdrawMutation =
        useWithdrawApplication();

    const [showWithdraw, setShowWithdraw] =
        useState(false);

    const withdrawingRef = useRef(false);


    async function handleWithdraw() {

        if (

            !applicationId ||

            !applicationQuery.data?.application.canWithdraw ||

            withdrawingRef.current ||

            withdrawMutation.isPending

        ) return;


        withdrawingRef.current = true;

        try {

            const result =
                await withdrawMutation.mutateAsync(
                    applicationId
                );

            toast.success(result.message);

            setShowWithdraw(false);

            await applicationQuery.refetch();

        } catch (error) {

            toast.error(getApiError(error));

            setShowWithdraw(false);

            await applicationQuery.refetch();

        } finally {

            withdrawingRef.current = false;

        }

    }


    if (!applicationId) {

        return (

            <p className="text-kite-red">

                Invalid application ID.

            </p>

        );

    }


    if (applicationQuery.isPending) {

        return (

            <PageLoader

                message="Loading application details..."

            />

        );

    }


    if (!applicationQuery.data) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-10 text-center">

                <CircleAlert

                    size={40}

                    className="mx-auto text-kite-red mb-4"

                />

                <h1 className="text-xl text-kite-text">

                    Unable to Load Application

                </h1>

                <p className="text-sm
                              text-kite-secondary mt-3">

                    {getApiError(applicationQuery.error)}

                </p>

                <Link

                    to="/user/applications"

                    className="inline-block mt-5
                               text-kite-blue text-sm"

                >

                    Back to Applications

                </Link>

            </div>

        );

    }


    const { application } = applicationQuery.data;

    const { job, resume, status } = application;

    const statusInfo =
        APPLICATION_STATUS_INFO[status];


    return (

        <div className="max-w-6xl mx-auto space-y-6">

            <Link

                to="/user/applications"

                className="inline-flex items-center
                           gap-2 text-sm text-kite-blue"

            >

                <ArrowLeft size={17} />

                Back to Applications

            </Link>


            {!applicationQuery.isError && (status === "SELECTED" || status === "REJECTED" || status === "APPLIED") && (
                <Outcome key={status} status={status} title={job.title} company={job.company}/>
            )}

            {/* Job header */}

            <section className="bg-white border
                                border-kite-border
                                rounded-md p-6">

                <div className="flex flex-wrap
                                items-start gap-4">

                    <div className="w-14 h-14
                                    shrink-0 rounded-md
                                    bg-kite-blue-light
                                    flex items-center
                                    justify-center">

                        <Building2

                            size={28}

                            className="text-kite-blue"

                        />

                    </div>


                    <div className="flex-1 min-w-40">

                        <h1 className="text-xl
                                       font-medium
                                       text-kite-text">

                            {job.title}

                        </h1>

                        <p className="text-sm
                                      text-kite-secondary mt-2">

                            {job.company}

                        </p>

                        <p className="flex items-center
                                      gap-2 text-xs
                                      text-kite-muted mt-2">

                            <MapPin size={14} />

                            {job.location ??
                                (job.workMode === "REMOTE"
                                    ? "Remote"
                                    : "Not specified")}

                            {" · "}

                            {formatEnum(job.employmentType)}

                        </p>

                    </div>


                    <ApplicationStatusBadge

                        status={status}

                    />

                </div>

            </section>


            {applicationQuery.isError && (

                <p className="bg-red-50 text-kite-red
                              rounded-md p-3 text-sm">

                    Unable to refresh the latest status.
                    Previously loaded information is displayed.

                </p>

            )}


            <div className="grid grid-cols-1
                            lg:grid-cols-[1fr_320px]
                            gap-6 items-start">

                <div className="space-y-6">


                    {/* Application information */}

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6
                                        space-y-5">

                        <h2 className="text-lg
                                       font-medium
                                       text-kite-text">

                            Application Information

                        </h2>


                        <div>

                            <p className="text-xs text-kite-muted">

                                Application ID

                            </p>

                            <p className="text-sm
                                          text-kite-text
                                          mt-1 break-all">

                                {application.id}

                            </p>

                        </div>


                        <div className="grid grid-cols-1
                                        sm:grid-cols-2 gap-4">

                            <div>

                                <p className="flex items-center
                                              gap-2 text-xs
                                              text-kite-muted">

                                    <CalendarDays size={15} />

                                    Applied On

                                </p>

                                <p className="text-sm
                                              text-kite-text mt-2">

                                    {formatDate(application.createdAt)}

                                </p>

                            </div>


                            <div>

                                <p className="text-xs
                                              text-kite-muted">

                                    Last Updated

                                </p>

                                <p className="text-sm
                                              text-kite-text mt-2">

                                    {formatDate(application.updatedAt)}

                                </p>

                            </div>

                        </div>

                    </section>


                    {/* Submitted resume */}

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6">

                        <h2 className="text-lg
                                       font-medium
                                       text-kite-text">

                            Submitted Resume

                        </h2>


                        <div className="flex items-center
                                        gap-3 mt-4
                                        bg-kite-bg
                                        rounded-md p-4">

                            <FileText

                                size={30}

                                className="text-kite-blue shrink-0"

                            />

                            <div className="min-w-0">

                                <p className="text-sm
                                              text-kite-text
                                              break-all">

                                    {resume.fileName}

                                </p>

                                <p className="text-xs
                                              text-kite-muted mt-1">

                                    Uploaded {formatDate(resume.createdAt)}

                                </p>

                            </div>

                        </div>

                    </section>


                    {/* Job information */}

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6
                                        space-y-5">

                        <h2 className="text-lg
                                       font-medium
                                       text-kite-text">

                            Job Information

                        </h2>


                        <div className="grid grid-cols-2 gap-4">

                            <div>

                                <p className="text-xs text-kite-muted">

                                    Salary

                                </p>

                                <p className="text-sm text-kite-text mt-1">

                                    {formatSalary(

                                        job.minSalary,

                                        job.maxSalary,

                                        job.currency

                                    )}

                                </p>

                            </div>


                            <div>

                                <p className="text-xs text-kite-muted">

                                    Experience

                                </p>

                                <p className="text-sm text-kite-text mt-1">

                                    {formatExperience(

                                        job.minExperience,

                                        job.maxExperience

                                    )}

                                </p>

                            </div>


                            <div>

                                <p className="text-xs text-kite-muted">

                                    Work Mode

                                </p>

                                <p className="text-sm text-kite-text mt-1">

                                    {formatEnum(job.workMode)}

                                </p>

                            </div>


                            <div>

                                <p className="text-xs text-kite-muted">

                                    Job Status

                                </p>

                                <p className="text-sm text-kite-text mt-1">

                                    {formatEnum(job.status)}

                                </p>

                            </div>

                        </div>


                        <div className="border-t
                                        border-kite-border pt-5">

                            <h3 className="font-medium text-kite-text">

                                Job Description

                            </h3>

                            <p className="text-sm
                                          text-kite-secondary
                                          whitespace-pre-wrap
                                          break-words
                                          leading-relaxed mt-3">

                                {job.description}

                            </p>

                        </div>

                    </section>

                </div>


                {/* Status panel */}

                <aside className="bg-white border
                                  border-kite-border
                                  rounded-md p-5
                                  lg:sticky lg:top-24
                                  space-y-5">

                    <div className="flex items-center
                                    justify-between gap-3">

                        <h2 className="font-medium text-kite-text">

                            Application Status

                        </h2>

                        <button

                            type="button"

                            aria-label="Refresh application status"

                            disabled={applicationQuery.isFetching}

                            onClick={() =>
                                applicationQuery.refetch()
                            }

                            className="text-kite-blue
                                       cursor-pointer
                                       disabled:opacity-50"

                        >

                            <RefreshCw

                                size={17}

                                className={
                                    applicationQuery.isFetching

                                        ? "animate-spin"

                                        : ""
                                }

                            />

                        </button>

                    </div>


                    <p className="text-sm
                                  text-kite-secondary">

                        {statusInfo.description}

                    </p>


                    <ApplicationTracker status={status} />


                    {(status === "APPLIED" ||
                      status === "PROCESSING") && (

                        <p className="text-xs text-kite-muted">

                            Status refreshes automatically
                            every 5 seconds while processing.

                        </p>

                    )}


                    {application.canWithdraw && (

                        <div className="border-t
                                        border-kite-border pt-4">

                            <button

                                type="button"

                                disabled={
                                    withdrawMutation.isPending ||
                                    applicationQuery.isError
                                }

                                onClick={() =>
                                    setShowWithdraw(true)
                                }

                                className="w-full border
                                           border-kite-red
                                           text-kite-red
                                           rounded-md py-2
                                           text-sm cursor-pointer
                                           hover:bg-red-50
                                           disabled:opacity-50"

                            >

                                Withdraw Application

                            </button>

                        </div>

                    )}

                </aside>

            </div>


            <WithdrawDialog

                open={showWithdraw}

                jobTitle={job.title}

                isPending={withdrawMutation.isPending}

                onClose={() => setShowWithdraw(false)}

                onConfirm={handleWithdraw}

            />

        </div>

    );

}
