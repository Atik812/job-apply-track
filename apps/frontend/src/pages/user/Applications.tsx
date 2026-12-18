
import { useState } from "react";

import {

    Briefcase,

    Clock,

    ListChecks,

    CircleCheck,

    LoaderCircle,

    CircleAlert

} from "lucide-react";

import { Link } from "react-router";

import {

    useApplications,

    useApplicationStats

} from "../../hooks/useApplications";

import type {

    ApplicationFilters,

    ApplicationStatus

} from "../../types/application";

import ApplicationCard
    from "../../components/applications/ApplicationCard";

import Pagination
    from "../../components/common/Pagination";

import {

    APPLICATION_STATUSES,

    APPLICATION_STATUS_INFO

} from "../../utils/applicationStatus";

import { getApiError }
    from "../../utils/getApiError";


export default function Applications() {

    const [filters, setFilters] =
        useState<ApplicationFilters>({

            page: 1,

            limit: 10,

            sort: "latest"

        });


    const applicationsQuery =
        useApplications(filters);

    const statsQuery =
        useApplicationStats();


    const applications =
        applicationsQuery.data?.applications ?? [];

    const pagination =
        applicationsQuery.data?.pagination;

    const stats =
        statsQuery.data?.statistics;


    const summary = [

        {

            label: "Total Applications",

            value: stats?.totalApplications,

            icon: Briefcase,

            color: "text-kite-blue"

        },

        {

            label: "Pending Review",

            value: stats?.pendingReview,

            icon: Clock,

            color: "text-kite-orange"

        },

        {

            label: "Shortlisted",

            value: stats?.statusCounts.SHORTLISTED,

            icon: ListChecks,

            color: "text-kite-blue"

        },

        {

            label: "Selected",

            value: stats?.statusCounts.SELECTED,

            icon: CircleCheck,

            color: "text-kite-green"

        }

    ];


    function changeStatus(

        status?: ApplicationStatus

    ) {

        setFilters(previous => ({

            ...previous,

            status,

            page: 1

        }));

    }


    return (

        <div className="max-w-6xl mx-auto space-y-6">

            <div>

                <h1 className="text-2xl font-medium
                               text-kite-text">

                    My Applications

                </h1>

                <p className="text-sm
                              text-kite-secondary mt-2">

                    Track and manage your submitted
                    job applications.

                </p>

            </div>


            {/* Statistics */}

            <div className="grid grid-cols-2
                            xl:grid-cols-4 gap-4">

                {summary.map(item => {

                    const Icon = item.icon;

                    return (

                        <div

                            key={item.label}

                            className="bg-white border
                                       border-kite-border
                                       rounded-md p-4"

                        >

                            <div className="flex
                                            justify-between
                                            items-start gap-2">

                                <p className="text-xs
                                              text-kite-secondary">

                                    {item.label}

                                </p>

                                <Icon

                                    size={20}

                                    className={item.color}

                                />

                            </div>


                            <p className={`text-2xl
                                           font-medium mt-3
                                           ${item.color}`}>

                                {item.value ?? "—"}

                            </p>

                        </div>

                    );

                })}

            </div>


            {statsQuery.isError && (

                <p className="text-sm text-kite-red">

                    Unable to load application statistics.

                    <button

                        type="button"

                        onClick={() => statsQuery.refetch()}

                        className="ml-2 text-kite-blue
                                   cursor-pointer"

                    >

                        Retry

                    </button>

                </p>

            )}


            {/* Status filters */}

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-4">

                <div className="flex flex-wrap gap-2">

                    <button

                        type="button"

                        aria-pressed={!filters.status}

                        onClick={() => changeStatus()}

                        className={`px-4 py-2 rounded-md
                                    text-sm cursor-pointer
                                    ${
                                        !filters.status

                                            ? "bg-kite-blue text-white"

                                            : "bg-kite-bg text-kite-secondary"
                                    }`}

                    >

                        All

                    </button>


                    {APPLICATION_STATUSES.map(status => (

                        <button

                            key={status}

                            type="button"

                            aria-pressed={
                                filters.status === status
                            }

                            onClick={() =>
                                changeStatus(status)
                            }

                            className={`px-4 py-2 rounded-md
                                        text-sm cursor-pointer
                                        ${
                                            filters.status === status

                                                ? "bg-kite-blue text-white"

                                                : "bg-kite-bg text-kite-secondary"
                                        }`}

                        >

                            {APPLICATION_STATUS_INFO[status].label}

                        </button>

                    ))}

                </div>

            </div>


            <div className="flex flex-wrap
                            justify-between
                            items-center gap-3">

                <p className="text-sm text-kite-secondary">

                    {pagination

                        ? `${pagination.totalApplications} applications found`

                        : "Your applications"}

                </p>


                <select

                    aria-label="Sort applications"

                    value={filters.sort}

                    onChange={event =>

                        setFilters(previous => ({

                            ...previous,

                            page: 1,

                            sort:
                                event.target.value === "oldest"

                                    ? "oldest"

                                    : "latest"

                        }))

                    }

                    className="bg-white border
                               border-kite-border
                               rounded-md px-3 py-2
                               text-sm text-kite-secondary"

                >

                    <option value="latest">

                        Latest First

                    </option>

                    <option value="oldest">

                        Oldest First

                    </option>

                </select>

            </div>


            {/* Application results */}

            {applicationsQuery.isPending ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-12
                                flex items-center
                                justify-center gap-3">

                    <LoaderCircle

                        className="animate-spin text-kite-blue"

                    />

                    <p className="text-sm text-kite-secondary">

                        Loading applications...

                    </p>

                </div>

            ) : applicationsQuery.isError ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-8 text-center">

                    <CircleAlert

                        size={36}

                        className="mx-auto text-kite-red mb-3"

                    />

                    <p className="text-sm text-kite-red">

                        {getApiError(applicationsQuery.error)}

                    </p>

                    <button

                        type="button"

                        onClick={() =>
                            applicationsQuery.refetch()
                        }

                        className="mt-4 text-sm
                                   text-kite-blue cursor-pointer"

                    >

                        Try Again

                    </button>

                </div>

            ) : applications.length === 0 ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-12 text-center">

                    <Briefcase

                        size={45}

                        className="mx-auto
                                   text-kite-muted mb-4"

                    />

                    <h2 className="text-lg
                                   font-medium text-kite-text">

                        No Applications Found

                    </h2>

                    <p className="text-sm
                                  text-kite-secondary mt-2">

                        {filters.status

                            ? "No applications match this status."

                            : "You have not applied for any jobs yet."}

                    </p>

                    {filters.status ? (

                        <button

                            type="button"

                            onClick={() => changeStatus()}

                            className="mt-5 text-kite-blue
                                       text-sm cursor-pointer"

                        >

                            Clear Filter

                        </button>

                    ) : (

                        <Link

                            to="/user/jobs"

                            className="inline-block mt-5
                                       bg-kite-blue text-white
                                       px-5 py-2 rounded-md
                                       text-sm"

                        >

                            Explore Jobs

                        </Link>

                    )}

                </div>

            ) : (

                <div className="grid grid-cols-1
                                xl:grid-cols-2 gap-4">

                    {applications.map(application => (

                        <ApplicationCard

                            key={application.id}

                            application={application}

                        />

                    ))}

                </div>

            )}


            {pagination && (

                <Pagination

                    currentPage={pagination.currentPage}

                    totalPages={pagination.totalPages}

                    disabled={applicationsQuery.isFetching}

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

            )}

        </div>

    );

}
