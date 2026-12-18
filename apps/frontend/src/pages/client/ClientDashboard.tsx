import {
    Briefcase,
    Globe,
    Users,
    Archive,
    Plus,
    Lock,
    RefreshCw,
    LoaderCircle
} from "lucide-react";

import { Link } from "react-router";

import { useAuth } from "../../hooks/useAuth";

import {
    useClientVerification,
    useClientJobStats,
    useClientJobs
} from "../../hooks/useClient";

import StatCard from "../../components/dashboard/StatCard";

import VerificationBanner
    from "../../components/client/VerificationBanner";

import RecentJobs from "../../components/client/RecentJobs";

import PageLoader from "../../components/common/PageLoader";

import { getApiError } from "../../utils/getApiError";


export default function ClientDashboard() {

    const { user } = useAuth();

    const verificationQuery = useClientVerification();

    const statsQuery = useClientJobStats();

    const jobsQuery = useClientJobs();


    if (verificationQuery.isPending) {

        return (

            <PageLoader
                message="Loading recruiter dashboard..."
            />

        );

    }


    if (
        verificationQuery.isError ||
        !verificationQuery.data
    ) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">

                    {getApiError(verificationQuery.error)}

                </p>

                <button

                    type="button"

                    onClick={() => verificationQuery.refetch()}

                    className="mt-4 text-kite-blue
                               text-sm cursor-pointer"

                >

                    Try Again

                </button>

            </div>

        );

    }


    const profile = verificationQuery.data.clientProfile;

    const isVerified =
        profile.verificationStatus === "VERIFIED";

    const statistics = statsQuery.data?.statistics;

    const recentJobs = [...(jobsQuery.data?.jobs ?? [])]
        .sort((a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        )
        .slice(0, 5);


    return (

        <div className="max-w-7xl mx-auto space-y-6">

            {/* Welcome section */}

            <div className="flex flex-wrap
                            items-center
                            justify-between gap-4">

                <div>

                    <h1 className="text-2xl font-medium
                                   text-kite-text">

                        Welcome, {user?.name.split(" ")[0]}

                    </h1>

                    <p className="text-sm
                                  text-kite-secondary mt-2">

                        Manage your recruitment activities.

                    </p>

                </div>


                {isVerified && (

                    <Link

                        to="/client/jobs/create"

                        className="flex items-center gap-2
                                   bg-kite-blue
                                   hover:bg-kite-blue-hover
                                   text-white rounded-md
                                   px-4 py-3 text-sm"

                    >

                        <Plus size={19} />

                        Post a New Job

                    </Link>

                )}

            </div>


            {/* Verification */}

            <VerificationBanner

                profile={profile}

                isRefreshing={verificationQuery.isFetching}

                onRefresh={() => verificationQuery.refetch()}

            />


            {!isVerified ? (

                <section className="bg-white border
                                    border-kite-border
                                    rounded-md p-10
                                    text-center">

                    <div className="w-16 h-16 mx-auto
                                    rounded-full bg-kite-bg
                                    flex items-center
                                    justify-center">

                        <Lock
                            size={28}
                            className="text-kite-muted"
                        />

                    </div>


                    <h2 className="text-lg
                                   font-medium
                                   text-kite-text mt-5">

                        Recruiter Features Locked

                    </h2>

                    <p className="text-sm
                                  text-kite-secondary
                                  max-w-md mx-auto mt-3">

                        Your account must be verified
                        before you can publish jobs,
                        manage vacancies or review applicants.

                    </p>

                </section>

            ) : (

                <>

                    {/* Dashboard statistics */}

                    <div className="flex items-center
                                    justify-between">

                        <h2 className="font-medium text-kite-text">

                            Recruitment Overview

                        </h2>

                        <button

                            type="button"

                            aria-label="Refresh dashboard"

                            disabled={
                                statsQuery.isFetching ||
                                jobsQuery.isFetching
                            }

                            onClick={() => {

                                void statsQuery.refetch();

                                void jobsQuery.refetch();

                            }}

                            className="text-kite-blue
                                       cursor-pointer
                                       disabled:opacity-50"

                        >

                            <RefreshCw

                                size={18}

                                className={
                                    statsQuery.isFetching ||
                                    jobsQuery.isFetching
                                        ? "animate-spin"
                                        : ""
                                }

                            />

                        </button>

                    </div>


                    {statsQuery.isPending ? (

                        <div className="bg-white border
                                        border-kite-border
                                        rounded-md p-10
                                        flex justify-center gap-3">

                            <LoaderCircle
                                className="animate-spin text-kite-blue"
                            />

                            <p className="text-sm text-kite-secondary">

                                Loading statistics...

                            </p>

                        </div>

                    ) : statsQuery.isError ? (

                        <div className="bg-white border
                                        border-kite-border
                                        rounded-md p-5">

                            <p className="text-sm text-kite-red">

                                {getApiError(statsQuery.error)}

                            </p>

                            <button

                                onClick={() => statsQuery.refetch()}

                                className="mt-3 text-kite-blue
                                           text-sm cursor-pointer"

                            >

                                Retry

                            </button>

                        </div>

                    ) : statistics && (

                        <div className="grid grid-cols-2
                                        xl:grid-cols-4 gap-4">

                            <StatCard

                                title="Total Jobs"

                                value={statistics.totalJobs}

                                icon={Briefcase}

                                color="text-kite-blue"

                                description="All your job listings"

                            />

                            <StatCard

                                title="Published Jobs"

                                value={statistics.publishedJobs}

                                icon={Globe}

                                color="text-kite-green"

                                description="Jobs marked as published"

                            />

                            <StatCard

                                title="Total Applications"

                                value={statistics.totalApplications}

                                icon={Users}

                                color="text-kite-blue"

                                description="Across all your jobs"

                            />

                            <StatCard

                                title="Closed Jobs"

                                value={statistics.closedJobs}

                                icon={Archive}

                                color="text-kite-muted"

                                description="Closed job listings"

                            />

                        </div>

                    )}


                    {/* Recent job listings */}

                    {jobsQuery.isPending ? (

                        <div className="bg-white border
                                        border-kite-border
                                        rounded-md p-10
                                        flex justify-center gap-3">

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
                                        rounded-md p-5">

                            <p className="text-sm text-kite-red">

                                {getApiError(jobsQuery.error)}

                            </p>

                            <button

                                onClick={() => jobsQuery.refetch()}

                                className="mt-3 text-kite-blue
                                           text-sm cursor-pointer"

                            >

                                Retry

                            </button>

                        </div>

                    ) : (

                        <RecentJobs jobs={recentJobs} />

                    )}

                </>

            )}

        </div>

    );

}
