
import { useState } from "react";

import {
    ArrowLeft,
    Users,
    Clock,
    ListChecks,
    CircleCheck,
    RefreshCw
} from "lucide-react";

import { Link, useParams } from "react-router";

import {
    useApplicants,
    useApplicantStats
} from "../../hooks/useApplicants";

import type {
    ApplicantFilters
} from "../../types/applicant";

import type {
    ApplicationStatus
} from "../../types/application";

import {
    APPLICATION_STATUSES,
    APPLICATION_STATUS_INFO
} from "../../utils/applicationStatus";

import ApplicantCard
    from "../../components/client/ApplicantCard";

import StatCard
    from "../../components/dashboard/StatCard";

import Pagination
    from "../../components/common/Pagination";

import PageLoader
    from "../../components/common/PageLoader";

import { getApiError } from "../../utils/getApiError";


export default function JobApplicants() {

    const { jobId } = useParams();

    const [filters, setFilters] =
        useState<ApplicantFilters>({

            page: 1,
            limit: 10,
            sort: "latest"

        });

    const applicantsQuery =
        useApplicants(jobId ?? "", filters);

    const statsQuery =
        useApplicantStats(jobId ?? "");


    if (!jobId) {

        return <p>Invalid job ID.</p>;

    }

    if (applicantsQuery.isPending) {

        return <PageLoader message="Loading applicants..." />;

    }

    if (applicantsQuery.isError || !applicantsQuery.data) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">

                    {getApiError(applicantsQuery.error)}

                </p>

                <button

                    onClick={() => applicantsQuery.refetch()}

                    className="text-kite-blue mt-4"

                >

                    Try Again

                </button>

            </div>

        );

    }


    const {
        job,
        applications,
        pagination
    } = applicantsQuery.data;

    const statistics = statsQuery.data?.statistics;


    return (

        <div className="max-w-7xl mx-auto space-y-6">

            <Link

                to={`/client/jobs/${jobId}`}

                className="flex items-center gap-2
                           text-sm text-kite-blue"

            >

                <ArrowLeft size={17} />

                Back to Job Details

            </Link>


            <div className="flex items-center
                            justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-medium
                                   text-kite-text">

                        Manage Applicants

                    </h1>

                    <p className="text-sm text-kite-secondary mt-2">

                        {job.title} · {job.company}

                    </p>

                </div>

                <button

                    type="button"

                    aria-label="Refresh applicants"

                    disabled={
                        applicantsQuery.isFetching ||
                        statsQuery.isFetching
                    }

                    onClick={() => {

                        void applicantsQuery.refetch();

                        void statsQuery.refetch();

                    }}

                    className="text-kite-blue disabled:opacity-50"

                >

                    <RefreshCw

                        size={20}

                        className={
                            applicantsQuery.isFetching ||
                            statsQuery.isFetching
                                ? "animate-spin"
                                : ""
                        }

                    />

                </button>

            </div>


            {statsQuery.isError && (

                <p className="text-sm text-kite-red">

                    Unable to load application statistics.

                </p>

            )}


            {statistics && (

                <>

                    <div className="grid grid-cols-2
                                    xl:grid-cols-4 gap-4">

                        <StatCard

                            title="Total Applications"

                            value={statistics.totalApplications}

                            icon={Users}

                        />

                        <StatCard

                            title="Pending Review"

                            value={statistics.pendingReview}

                            icon={Clock}

                            color="text-kite-orange"

                        />

                        <StatCard

                            title="Shortlisted"

                            value={statistics.statusCounts.SHORTLISTED}

                            icon={ListChecks}

                        />

                        <StatCard

                            title="Selected"

                            value={statistics.statusCounts.SELECTED}

                            icon={CircleCheck}

                            color="text-kite-green"

                        />

                    </div>

                    <div className="bg-white border
                                    border-kite-border
                                    rounded-md p-4 text-sm">

                        Remaining openings:{" "}

                        <strong>
                            {statistics.remainingOpenings}
                        </strong>

                    </div>

                </>

            )}


            {/* Filters */}

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-4
                            flex flex-wrap gap-3">

                <select

                    aria-label="Application status"

                    value={filters.status ?? "ALL"}

                    onChange={event => {

                        const value = event.target.value;

                        setFilters(previous => ({

                            ...previous,

                            status: value === "ALL"
                                ? undefined
                                : value as ApplicationStatus,

                            page: 1

                        }));

                    }}

                    className="border border-kite-border
                               rounded-md p-2.5 text-sm"

                >

                    <option value="ALL">All Statuses</option>

                    {APPLICATION_STATUSES.map(status => (

                        <option key={status} value={status}>

                            {APPLICATION_STATUS_INFO[status].label}

                        </option>

                    ))}

                </select>


                <select

                    aria-label="Sort applications"

                    value={filters.sort}

                    onChange={event =>

                        setFilters(previous => ({

                            ...previous,

                            sort: event.target.value as
                                "latest" | "oldest",

                            page: 1

                        }))

                    }

                    className="border border-kite-border
                               rounded-md p-2.5 text-sm"

                >

                    <option value="latest">Latest First</option>

                    <option value="oldest">Oldest First</option>

                </select>

            </div>


            <p className="text-sm text-kite-secondary">

                {pagination.totalApplications} applications found

            </p>


            {applications.length === 0 ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-12 text-center">

                    <Users
                        size={42}
                        className="mx-auto text-kite-muted"
                    />

                    <h2 className="mt-4 text-kite-text">

                        No Applications Found

                    </h2>

                    <p className="text-sm text-kite-secondary mt-2">

                        Try changing the status filter.

                    </p>

                </div>

            ) : (

                <div className="space-y-4">

                    {applications.map(applicant => (

                        <ApplicantCard

                            key={applicant.id}

                            applicant={applicant}

                        />

                    ))}

                </div>

            )}


            <Pagination

                currentPage={pagination.currentPage}

                totalPages={pagination.totalPages}

                disabled={applicantsQuery.isFetching}

                onPageChange={page => {

                    setFilters(previous => ({
                        ...previous,
                        page
                    }));

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                }}

            />

        </div>

    );

}
