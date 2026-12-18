
import {
    Files,
    Clock,
    ListChecks,
    CircleCheck,
    LoaderCircle,
    RefreshCw,
    CircleAlert
} from "lucide-react";

import { Link } from "react-router";

import { useAuth } from "../../hooks/useAuth";

import {
    useApplicationStats,
    useApplications
} from "../../hooks/useApplications";

import StatCard
    from "../../components/dashboard/StatCard";

import ApplicationOverview
    from "../../components/dashboard/ApplicationOverview";

import RecentApplications
    from "../../components/dashboard/RecentApplications";

import { getApiError } from "../../utils/getApiError";


export default function UserDashboard() {

    const { user } = useAuth();

    const statsQuery = useApplicationStats();

    const applicationsQuery = useApplications({

        page: 1,

        limit: 5,

        sort: "latest"

    });


    const statistics =
        statsQuery.data?.statistics;

    const firstName =
        user?.name.trim().split(/\s+/)[0] || "Candidate";


    function refreshDashboard() {

        void statsQuery.refetch();

        void applicationsQuery.refetch();

    }


    const isRefreshing =
        statsQuery.isFetching ||
        applicationsQuery.isFetching;


    return (

        <div className="max-w-7xl mx-auto
                        space-y-6">


            {/* Dashboard heading */}

            <div className="flex flex-wrap
                            items-center
                            justify-between gap-4">

                <div>

                    <h1 className="text-2xl
                                   font-medium
                                   text-kite-text">

                        Welcome, {firstName}

                    </h1>

                    <p className="text-sm
                                  text-kite-secondary
                                  mt-2">

                        Here's an overview of your job search.

                    </p>

                </div>


                <button
                    type="button"
                    onClick={refreshDashboard}
                    disabled={isRefreshing}
                    className="flex items-center
                               gap-2 bg-white
                               border border-kite-border
                               rounded-md px-4 py-2
                               text-sm text-kite-secondary
                               cursor-pointer
                               disabled:opacity-50"
                >

                    <RefreshCw
                        size={16}
                        className={
                            isRefreshing
                                ? "animate-spin"
                                : ""
                        }
                    />

                    Refresh

                </button>

            </div>


            {/* Application statistics */}

            {statsQuery.isPending ? (

                <div className="bg-white
                                border border-kite-border
                                rounded-md p-10
                                flex items-center
                                justify-center gap-3">

                    <LoaderCircle
                        size={24}
                        className="animate-spin
                                   text-kite-blue"
                    />

                    <p className="text-sm text-kite-secondary">

                        Loading statistics...

                    </p>

                </div>

            ) : statsQuery.isError ? (

                <div className="bg-white
                                border border-kite-border
                                rounded-md p-6">

                    <CircleAlert
                        className="text-kite-red mb-3"
                    />

                    <p className="text-sm text-kite-red">

                        {getApiError(statsQuery.error)}

                    </p>

                    <button
                        type="button"
                        onClick={() => statsQuery.refetch()}
                        className="text-kite-blue
                                   text-sm mt-3
                                   cursor-pointer"
                    >

                        Try again

                    </button>

                </div>

            ) : statistics ? (

                <>

                    <div className="grid grid-cols-1
                                    sm:grid-cols-2
                                    xl:grid-cols-4
                                    gap-4">

                        <StatCard
                            title="Total Applications"
                            value={statistics.totalApplications}
                            icon={Files}
                            color="text-kite-blue"
                            description="All submitted applications"
                        />

                        <StatCard
                            title="Pending Review"
                            value={statistics.pendingReview}
                            icon={Clock}
                            color="text-kite-orange"
                            description="Awaiting recruiter review"
                        />

                        <StatCard
                            title="Shortlisted"
                            value={statistics.statusCounts.SHORTLISTED}
                            icon={ListChecks}
                            color="text-kite-blue"
                            description="Shortlisted by recruiters"
                        />

                        <StatCard
                            title="Selected"
                            value={statistics.statusCounts.SELECTED}
                            icon={CircleCheck}
                            color="text-kite-green"
                            description="Successful applications"
                        />

                    </div>


                    <ApplicationOverview
                        statistics={statistics}
                    />

                </>

            ) : null}


            {/* Recent applications */}

            {applicationsQuery.isPending ? (

                <div className="bg-white
                                border border-kite-border
                                rounded-md p-10
                                flex items-center
                                justify-center gap-3">

                    <LoaderCircle
                        size={24}
                        className="animate-spin
                                   text-kite-blue"
                    />

                    <p className="text-sm text-kite-secondary">

                        Loading applications...

                    </p>

                </div>

            ) : applicationsQuery.isError ? (

                <div className="bg-white
                                border border-kite-border
                                rounded-md p-6">

                    <CircleAlert
                        className="text-kite-red mb-3"
                    />

                    <p className="text-sm text-kite-red">

                        {getApiError(applicationsQuery.error)}

                    </p>

                    <button
                        type="button"
                        onClick={() => applicationsQuery.refetch()}
                        className="text-sm text-kite-blue
                                   mt-3 cursor-pointer"
                    >

                        Try again

                    </button>

                </div>

            ) : (

                <RecentApplications
                    applications={
                        applicationsQuery.data?.applications ?? []
                    }
                />

            )}


            {/* Explore jobs */}

            <section className="bg-white
                                border border-kite-border
                                rounded-md p-6
                                flex flex-wrap
                                items-center
                                justify-between gap-4">

                <div>

                    <h2 className="text-lg font-medium
                                   text-kite-text">

                        Find your next opportunity

                    </h2>

                    <p className="text-sm
                                  text-kite-secondary
                                  mt-2">

                        Explore available jobs and apply
                        using your resume.

                    </p>

                </div>

                <Link
                    to="/user/jobs"
                    className="bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white text-sm
                               px-5 py-3 rounded-md"
                >

                    Explore Jobs

                </Link>

            </section>

        </div>

    );

}

