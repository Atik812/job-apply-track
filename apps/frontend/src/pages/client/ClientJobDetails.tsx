
import { useState, useRef } from "react";

import {
    ArrowLeft,
    MapPin,
    Users,
    Briefcase,
    CalendarDays,
    Wallet,
    Clock,
    Archive
} from "lucide-react";

import {
    Link,
    useParams
} from "react-router";

import { toast } from "sonner";

import {
    useClientJobDetails,
    useCloseJob
} from "../../hooks/useClient";

import PageLoader from "../../components/common/PageLoader";

import JobStatusBadge
    from "../../components/client/JobStatusBadge";

import CloseJobDialog
    from "../../components/client/CloseJobDialog";

import {
    formatSalary,
    formatExperience,
    formatEnum,
    formatDate
} from "../../utils/formatJob";

import { getApiError } from "../../utils/getApiError";


export default function ClientJobDetails() {

    const { jobId } = useParams();

    const jobQuery = useClientJobDetails(jobId ?? "");

    const closeMutation = useCloseJob();

    const [showCloseDialog, setShowCloseDialog] =
        useState(false);

    const closingRef = useRef(false);


    async function handleCloseJob() {

        if (
            !jobId ||
            closingRef.current ||
            closeMutation.isPending ||
            jobQuery.data?.job.status !== "PUBLISHED"
        ) return;

        closingRef.current = true;

        try {

            const response =
                await closeMutation.mutateAsync(jobId);

            toast.success(response.message);

            setShowCloseDialog(false);

            await jobQuery.refetch();

        } catch (error) {

            toast.error(getApiError(error));

            setShowCloseDialog(false);

            await jobQuery.refetch();

        } finally {

            closingRef.current = false;

        }

    }


    if (!jobId) {

        return <p>Invalid job ID.</p>;

    }


    if (jobQuery.isPending) {

        return <PageLoader message="Loading job details..." />;

    }


    if (jobQuery.isError || !jobQuery.data) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">

                    {getApiError(jobQuery.error)}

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


    const job = jobQuery.data.job;


    const information = [

        {
            icon: MapPin,
            label: "Location",
            value: job.location ?? "Remote"
        },

        {
            icon: Wallet,
            label: "Salary",
            value: formatSalary(
                job.minSalary,
                job.maxSalary,
                job.currency
            )
        },

        {
            icon: Briefcase,
            label: "Employment Type",
            value: formatEnum(job.employmentType)
        },

        {
            icon: Briefcase,
            label: "Work Mode",
            value: formatEnum(job.workMode)
        },

        {
            icon: Clock,
            label: "Experience",
            value: formatExperience(
                job.minExperience,
                job.maxExperience
            )
        },

        {
            icon: Users,
            label: "Openings",
            value: String(job.openings)
        },

        {
            icon: CalendarDays,
            label: "Deadline",
            value: job.deadline
                ? formatDate(job.deadline)
                : "Not specified"
        }

    ];


    return (

        <div className="max-w-7xl mx-auto space-y-6">

            <Link

                to="/client/jobs"

                className="flex items-center gap-2
                           text-sm text-kite-blue"

            >

                <ArrowLeft size={17} />

                Back to My Jobs

            </Link>


            {/* Job Header */}

            <section className="bg-white border
                                border-kite-border
                                rounded-md p-6">

                <div className="flex flex-wrap
                                justify-between items-start gap-4">

                    <div>

                        <h1 className="text-2xl
                                       font-medium text-kite-text">

                            {job.title}

                        </h1>

                        <p className="text-kite-secondary mt-2">

                            {job.company}

                        </p>

                        <p className="text-sm text-kite-muted mt-1">

                            {job.category}

                        </p>

                    </div>

                    <JobStatusBadge status={job.status} />

                </div>


                <p className="text-xs text-kite-muted mt-4">

                    Posted on {formatDate(job.createdAt)}

                </p>

            </section>


            <div className="grid lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 space-y-6">

                    {/* Job Information */}

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6">

                        <h2 className="font-medium text-lg mb-5">

                            Job Information

                        </h2>

                        <div className="grid sm:grid-cols-2 gap-5">

                            {information.map(item => {

                                const Icon = item.icon;

                                return (

                                    <div
                                        key={item.label}
                                        className="flex items-start gap-3"
                                    >

                                        <Icon

                                            size={19}

                                            className="text-kite-muted mt-1"

                                        />

                                        <div>

                                            <p className="text-xs text-kite-muted">

                                                {item.label}

                                            </p>

                                            <p className="text-sm text-kite-text mt-1">

                                                {item.value}

                                            </p>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    </section>


                    {job.aboutCompany && (

                        <section className="bg-white border
                                            border-kite-border
                                            rounded-md p-6">

                            <h2 className="font-medium text-lg mb-4">

                                About Company

                            </h2>

                            <p className="text-sm text-kite-secondary
                                          whitespace-pre-wrap leading-relaxed">

                                {job.aboutCompany}

                            </p>

                        </section>

                    )}


                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6">

                        <h2 className="font-medium text-lg mb-4">

                            Job Description

                        </h2>

                        <p className="text-sm text-kite-secondary
                                      whitespace-pre-wrap leading-relaxed">

                            {job.description}

                        </p>

                    </section>


                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6">

                        <h2 className="font-medium text-lg mb-4">

                            Responsibilities

                        </h2>

                        <ul className="list-disc pl-5 space-y-3
                                       text-sm text-kite-secondary">

                            {job.responsibilities.map((item, index) => (

                                <li key={index}>

                                    {item}

                                </li>

                            ))}

                        </ul>

                    </section>


                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6">

                        <h2 className="font-medium text-lg mb-4">

                            Eligibility

                        </h2>

                        <div className="flex flex-wrap gap-2">

                            {job.eligibility.map(item => (

                                <span

                                    key={item}

                                    className="bg-kite-blue-light
                                               text-kite-blue
                                               px-3 py-1
                                               rounded-full text-sm"

                                >

                                    {formatEnum(item)}

                                </span>

                            ))}

                        </div>

                    </section>

                </div>


                {/* Management Panel */}

                <aside className="space-y-4">

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-5
                                        lg:sticky lg:top-24">

                        <h2 className="font-medium text-kite-text">

                            Manage Job

                        </h2>


                        <div className="bg-kite-bg
                                        rounded-md p-5
                                        text-center mt-5">

                            <Users

                                size={25}

                                className="mx-auto text-kite-blue"

                            />

                            <p className="text-3xl font-medium
                                          text-kite-text mt-3">

                                {job._count.applications}

                            </p>

                            <p className="text-sm text-kite-muted mt-1">

                                Total Applications

                            </p>

                        </div>


                        <Link

                                to={`/client/jobs/${job.id}/applications`}

                                className="w-full flex items-center
                                        justify-center gap-2
                                        bg-kite-blue
                                        hover:bg-kite-blue-hover
                                        text-white rounded-md
                                        py-3 mt-5 text-sm"

                            >

                                <Users size={18} />

                                View Applicants ({job._count.applications})

                            </Link>


                        {job.status === "PUBLISHED" && (

                            <button

                                type="button"

                                disabled={closeMutation.isPending}

                                onClick={() => setShowCloseDialog(true)}

                                className="w-full flex items-center
                                           justify-center gap-2
                                           border border-kite-red
                                           text-kite-red rounded-md
                                           py-3 mt-4 text-sm
                                           cursor-pointer
                                           hover:bg-red-50
                                           disabled:opacity-50"

                            >

                                <Archive size={18} />

                                Close Job

                            </button>

                        )}


                        {job.status === "CLOSED" && (

                            <div className="bg-kite-bg rounded-md
                                            p-3 mt-4 text-sm
                                            text-kite-secondary">

                                This job is closed and is no longer
                                accepting new applications.

                            </div>

                        )}

                    </section>

                </aside>

            </div>


            <CloseJobDialog

                open={showCloseDialog}

                jobTitle={job.title}

                isPending={closeMutation.isPending}

                onClose={() => setShowCloseDialog(false)}

                onConfirm={handleCloseJob}

            />

        </div>

    );

}
