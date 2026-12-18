
import { useState } from "react";

import {
    Briefcase,
    LoaderCircle,
    CircleAlert
} from "lucide-react";

import { useJobs } from "../../hooks/useJobs";

import type {
    JobFilters as Filters
} from "../../types/job";

import JobCard from "../../components/jobs/JobCard";

import JobFilters from "../../components/jobs/JobFilters";

import Pagination from "../../components/common/Pagination";

import { getApiError } from "../../utils/getApiError";


export default function Jobs() {

    const [filters, setFilters] = useState<Filters>({

        page: 1,
        limit: 10,
        sort: "latest"

    });


    const jobsQuery = useJobs(filters);

    const jobs = jobsQuery.data?.jobs ?? [];

    const pagination = jobsQuery.data?.pagination;


    function handleFilters(newFilters: Filters) {

        setFilters(previous => ({

            ...newFilters,

            page: 1,

            limit: previous.limit ?? 10,

            sort: previous.sort ?? "latest"

        }));

    }


    function handlePageChange(page: number) {

        setFilters(previous => ({
            ...previous,
            page
        }));

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    return (

        <div className="max-w-6xl mx-auto space-y-6">

            <div>

                <h1 className="text-2xl font-medium
                               text-kite-text">

                    Explore Jobs

                </h1>

                <p className="text-sm
                              text-kite-secondary mt-2">

                    Find opportunities that match
                    your career interests.

                </p>

            </div>


            <JobFilters onApply={handleFilters} />


            <div className="flex flex-wrap items-center
                            justify-between gap-3">

                <p className="text-sm text-kite-secondary">

                    {pagination
                        ? `${pagination.totalJobs} opportunities found`
                        : "Job opportunities"}

                </p>

                <select
                    aria-label="Sort jobs"
                    value={filters.sort}
                    onChange={event =>
                        setFilters(previous => ({

                            ...previous,

                            page: 1,

                            sort: event.target.value === "oldest"
                                ? "oldest"
                                : "latest"

                        }))
                    }
                    className="bg-white border
                               border-kite-border
                               rounded-md px-3 py-2
                               text-sm text-kite-secondary"
                >

                    <option value="latest">Latest First</option>

                    <option value="oldest">Oldest First</option>

                </select>

            </div>


            {jobsQuery.isPending ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-12
                                flex justify-center
                                items-center gap-3">

                    <LoaderCircle
                        className="animate-spin text-kite-blue"
                    />

                    <p className="text-sm text-kite-secondary">

                        Loading jobs...

                    </p>

                </div>

            ) : jobsQuery.isError ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-8 text-center">

                    <CircleAlert
                        size={36}
                        className="mx-auto text-kite-red mb-3"
                    />

                    <p className="text-kite-red text-sm">

                        {getApiError(jobsQuery.error)}

                    </p>

                    <button
                        type="button"
                        onClick={() => jobsQuery.refetch()}
                        className="mt-4 text-kite-blue
                                   text-sm cursor-pointer"
                    >
                        Try Again
                    </button>

                </div>

            ) : jobs.length === 0 ? (

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-12 text-center">

                    <Briefcase
                        size={45}
                        className="mx-auto
                                   text-kite-muted mb-4"
                    />

                    <h2 className="text-lg font-medium
                                   text-kite-text">

                        No jobs found

                    </h2>

                    <p className="text-sm
                                  text-kite-secondary mt-2">

                        Try changing your search
                        or resetting the filters.

                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1
                                xl:grid-cols-2 gap-4">

                    {jobs.map(job => (

                        <JobCard
                            key={job.id}
                            job={job}
                        />

                    ))}

                </div>

            )}


            {pagination && (

                <Pagination
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    onPageChange={handlePageChange}
                    disabled={jobsQuery.isFetching}
                />

            )}

        </div>

    );

}
