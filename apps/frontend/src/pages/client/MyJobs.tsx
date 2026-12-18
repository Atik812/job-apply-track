
import { useState } from "react";

import {
    Plus,
    Search,
    Briefcase,
    RefreshCw
} from "lucide-react";

import { Link } from "react-router";

import { useClientJobs } from "../../hooks/useClient";

import ClientJobCard
    from "../../components/client/ClientJobCard";

import PageLoader from "../../components/common/PageLoader";

import { getApiError } from "../../utils/getApiError";

import type { JobStatus } from "../../types/job";


export default function MyJobs() {

    const jobsQuery = useClientJobs();

    const [search, setSearch] = useState("");

    const [status, setStatus] =
        useState<JobStatus | "ALL">("ALL");

    const [sort, setSort] =
        useState<"latest" | "oldest">("latest");


    if (jobsQuery.isPending) {

        return <PageLoader message="Loading your jobs..." />;

    }


    if (jobsQuery.isError) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">

                    {getApiError(jobsQuery.error)}

                </p>

                <button

                    onClick={() => jobsQuery.refetch()}

                    className="mt-4 text-kite-blue cursor-pointer"

                >

                    Try Again

                </button>

            </div>

        );

    }


    const jobs = jobsQuery.data?.jobs ?? [];

    const searchTerm = search.trim().toLowerCase();


    const filteredJobs = jobs

        .filter(job => {

            const matchesSearch =

                job.title.toLowerCase().includes(searchTerm) ||

                job.category.toLowerCase().includes(searchTerm);

            const matchesStatus =
                status === "ALL" || job.status === status;

            return matchesSearch && matchesStatus;

        })

        .sort((a, b) => {

            const difference =
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime();

            return sort === "latest"
                ? difference
                : -difference;

        });


    return (

        <div className="max-w-7xl mx-auto space-y-6">

            <div className="flex flex-wrap items-center
                            justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-medium text-kite-text">

                        My Jobs

                    </h1>

                    <p className="text-sm text-kite-secondary mt-2">

                        Manage your published and closed job listings.

                    </p>

                </div>


                <Link

                    to="/client/jobs/create"

                    className="flex items-center gap-2
                               bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white rounded-md
                               px-4 py-3 text-sm"

                >

                    <Plus size={18} />

                    Post a Job

                </Link>

            </div>


            {/* Filters */}

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-4
                            flex flex-wrap gap-3">

                <div className="relative flex-1 min-w-48">

                    <Search

                        size={18}

                        className="absolute left-3 top-3
                                   text-kite-muted"

                    />

                    <input

                        aria-label="Search jobs"

                        value={search}

                        onChange={event =>
                            setSearch(event.target.value)
                        }

                        placeholder="Search job title or category..."

                        className="w-full border border-kite-border
                                   rounded-md pl-10 pr-3 py-2.5
                                   text-sm focus:outline-none
                                   focus:border-kite-blue"

                    />

                </div>


                <select

                    aria-label="Filter job status"

                    value={status}

                    onChange={event =>
                        setStatus(
                            event.target.value as JobStatus | "ALL"
                        )
                    }

                    className="border border-kite-border
                               rounded-md px-3 py-2
                               text-sm bg-white"

                >

                    <option value="ALL">All Statuses</option>

                    <option value="PUBLISHED">Published</option>

                    <option value="CLOSED">Closed</option>

                    <option value="DRAFT">Draft</option>

                </select>


                <select

                    aria-label="Sort jobs"

                    value={sort}

                    onChange={event =>
                        setSort(
                            event.target.value as "latest" | "oldest"
                        )
                    }

                    className="border border-kite-border
                               rounded-md px-3 py-2
                               text-sm bg-white"

                >

                    <option value="latest">Latest First</option>

                    <option value="oldest">Oldest First</option>

                </select>


                <button

                    type="button"

                    aria-label="Refresh jobs"

                    disabled={jobsQuery.isFetching}

                    onClick={() => jobsQuery.refetch()}

                    className="px-3 text-kite-blue
                               cursor-pointer disabled:opacity-50"

                >

                    <RefreshCw

                        size={18}

                        className={
                            jobsQuery.isFetching
                                ? "animate-spin"
                                : ""
                        }

                    />

                </button>

            </div>


            <p className="text-sm text-kite-secondary">

                Showing {filteredJobs.length} of {jobs.length} jobs

            </p>


            {filteredJobs.length === 0 ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-12 text-center">

                    <Briefcase

                        size={42}

                        className="mx-auto text-kite-muted"

                    />

                    <h2 className="text-kite-text mt-4">

                        {jobs.length === 0
                            ? "No Jobs Yet"
                            : "No Matching Jobs"}

                    </h2>

                    <p className="text-sm text-kite-secondary mt-2">

                        {jobs.length === 0
                            ? "Publish your first job to get started."
                            : "Try changing your search or filters."}

                    </p>

                </div>

            ) : (

                <div className="grid xl:grid-cols-2 gap-4">

                    {filteredJobs.map(job => (

                        <ClientJobCard

                            key={job.id}

                            job={job}

                        />

                    ))}

                </div>

            )}

        </div>

    );

}
