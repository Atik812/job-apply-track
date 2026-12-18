import { useState } from "react";

import { Search, Building2, RefreshCw } from "lucide-react";

import { useSearchParams } from "react-router";

import { useRecruiters } from "../../hooks/useAdmin";

import type { VerificationStatus } from "../../types/auth";

import RecruiterCard from "../../components/admin/RecruiterCard";
import PageLoader from "../../components/common/PageLoader";

import { getApiError } from "../../utils/getApiError";

type StatusFilter = VerificationStatus | "ALL";

const statuses: StatusFilter[] = [
    "ALL",
    "PENDING",
    "VERIFIED",
    "REJECTED"
];

export default function Recruiters() {
    const recruitersQuery = useRecruiters();

    const [searchParams, setSearchParams] = useSearchParams();

    const [search, setSearch] = useState("");

    const requestedStatus = searchParams.get("status");

    const status: StatusFilter =
        statuses.includes(requestedStatus as StatusFilter)
            ? requestedStatus as StatusFilter
            : "ALL";

    if (recruitersQuery.isPending) {
        return <PageLoader message="Loading recruiters..." />;
    }

    if (recruitersQuery.isError || !recruitersQuery.data) {
        return (
            <div className="bg-white border border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">
                    {getApiError(recruitersQuery.error)}
                </p>

                <button
                    onClick={() => recruitersQuery.refetch()}
                    className="mt-4 text-kite-blue"
                >
                    Try Again
                </button>
            </div>
        );
    }

    const recruiters = recruitersQuery.data.clients;

    const searchTerm = search.trim().toLowerCase();

    const filteredRecruiters = recruiters
        .filter(recruiter => {
            const matchesStatus =
                status === "ALL" ||
                recruiter.verificationStatus === status;

            const matchesSearch = [
                recruiter.companyName,
                recruiter.companyEmail,
                recruiter.user.name,
                recruiter.user.email
            ].some(value =>
                value.toLowerCase().includes(searchTerm)
            );

            return matchesStatus && matchesSearch;
        })
        .sort((a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );

    return (
        <div className="max-w-7xl mx-auto space-y-6">

            <div>
                <h1 className="text-2xl font-medium text-kite-text">
                    Recruiter Management
                </h1>

                <p className="text-sm text-kite-secondary mt-2">
                    Review registered companies and verification requests.
                </p>
            </div>

            {/* Search */}

            <div className="bg-white border border-kite-border
                            rounded-md p-4 space-y-4">

                <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-3
                                       text-kite-muted"
                        />

                        <input
                            aria-label="Search recruiters"
                            value={search}
                            onChange={event =>
                                setSearch(event.target.value)
                            }
                            placeholder="Search company, name or email..."
                            className="w-full border border-kite-border
                                       rounded-md pl-10 pr-3 py-2.5
                                       text-sm focus:outline-none
                                       focus:border-kite-blue"
                        />
                    </div>

                    <button
                        type="button"
                        aria-label="Refresh recruiters"
                        disabled={recruitersQuery.isFetching}
                        onClick={() => recruitersQuery.refetch()}
                        className="text-kite-blue disabled:opacity-50"
                    >
                        <RefreshCw
                            size={19}
                            className={
                                recruitersQuery.isFetching
                                    ? "animate-spin"
                                    : ""
                            }
                        />
                    </button>
                </div>

                {/* Status filters */}

                <div className="flex flex-wrap gap-2">
                    {statuses.map(item => {
                        const count = item === "ALL"
                            ? recruiters.length
                            : recruiters.filter(recruiter =>
                                recruiter.verificationStatus === item
                            ).length;

                        return (
                            <button
                                key={item}
                                type="button"
                                aria-pressed={status === item}
                                onClick={() =>
                                    setSearchParams(
                                        item === "ALL"
                                            ? {}
                                            : { status: item }
                                    )
                                }
                                className={`rounded-md px-4 py-2 text-sm
                                    ${status === item
                                        ? "bg-kite-blue text-white"
                                        : "bg-kite-bg text-kite-secondary"
                                    }`}
                            >
                                {item.charAt(0) +
                                    item.slice(1).toLowerCase()
                                } ({count})
                            </button>
                        );
                    })}
                </div>
            </div>

            <p className="text-sm text-kite-secondary">
                Showing {filteredRecruiters.length} of{" "}
                {recruiters.length} recruiters
            </p>

            {filteredRecruiters.length === 0 ? (
                <div className="bg-white border border-kite-border
                                rounded-md p-12 text-center">

                    <Building2
                        size={42}
                        className="mx-auto text-kite-muted"
                    />

                    <h2 className="mt-4 font-medium">
                        No Recruiters Found
                    </h2>

                    <p className="text-sm text-kite-muted mt-2">
                        Try changing your search or status filter.
                    </p>
                </div>
            ) : (
                <div className="grid xl:grid-cols-2 gap-4">
                    {filteredRecruiters.map(recruiter => (
                        <RecruiterCard
                            key={recruiter.id}
                            recruiter={recruiter}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}