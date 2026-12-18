import {
    Users,
    Clock,
    ShieldCheck,
    ShieldX,
    RefreshCw
} from "lucide-react";

import { Link } from "react-router";

import { useAuth } from "../../hooks/useAuth";
import { useRecruiters } from "../../hooks/useAdmin";

import StatCard from "../../components/dashboard/StatCard";
import PageLoader from "../../components/common/PageLoader";
import RecruiterCard from "../../components/admin/RecruiterCard";

import type { AdminStatistics } from "../../types/admin";

import { getApiError } from "../../utils/getApiError";

export default function AdminDashboard() {
    const { user } = useAuth();

    const recruitersQuery = useRecruiters();

    if (recruitersQuery.isPending) {
        return <PageLoader message="Loading admin dashboard..." />;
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
                    className="text-kite-blue mt-4"
                >
                    Try Again
                </button>
            </div>
        );
    }

    const recruiters = recruitersQuery.data.clients;

    const pending = recruiters.filter(
        recruiter => recruiter.verificationStatus === "PENDING"
    );

    const statistics: AdminStatistics = {
        totalRecruiters: recruiters.length,

        pendingRecruiters: pending.length,

        verifiedRecruiters: recruiters.filter(
            recruiter =>
                recruiter.verificationStatus === "VERIFIED"
        ).length,

        rejectedRecruiters: recruiters.filter(
            recruiter =>
                recruiter.verificationStatus === "REJECTED"
        ).length
    };

    const recentPending = [...pending]
        .sort((a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        )
        .slice(0, 5);

    return (
        <div className="max-w-7xl mx-auto space-y-6">

            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-medium text-kite-text">
                        Welcome, {user?.name}
                    </h1>

                    <p className="text-sm text-kite-secondary mt-2">
                        Manage recruiter verification requests.
                    </p>
                </div>

                <button
                    type="button"
                    aria-label="Refresh dashboard"
                    disabled={recruitersQuery.isFetching}
                    onClick={() => recruitersQuery.refetch()}
                    className="text-kite-blue disabled:opacity-50"
                >
                    <RefreshCw
                        size={20}
                        className={
                            recruitersQuery.isFetching
                                ? "animate-spin"
                                : ""
                        }
                    />
                </button>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard
                    title="Total Recruiters"
                    value={statistics.totalRecruiters}
                    icon={Users}
                />

                <StatCard
                    title="Pending Verification"
                    value={statistics.pendingRecruiters}
                    icon={Clock}
                    color="text-kite-orange"
                />

                <StatCard
                    title="Verified Recruiters"
                    value={statistics.verifiedRecruiters}
                    icon={ShieldCheck}
                    color="text-kite-green"
                />

                <StatCard
                    title="Rejected Recruiters"
                    value={statistics.rejectedRecruiters}
                    icon={ShieldX}
                    color="text-kite-red"
                />
            </div>

            {/* Recent requests */}

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium">
                        Pending Verification Requests
                    </h2>

                    <Link
                        to="/admin/recruiters?status=PENDING"
                        className="text-sm text-kite-blue"
                    >
                        View All
                    </Link>
                </div>

                {recentPending.length === 0 ? (
                    <div className="bg-white border
                                    border-kite-border
                                    rounded-md p-10 text-center">

                        <ShieldCheck
                            size={40}
                            className="mx-auto text-kite-green"
                        />

                        <h3 className="font-medium mt-4">
                            No Pending Requests
                        </h3>

                        <p className="text-sm text-kite-muted mt-2">
                            All recruiter verification requests
                            have been reviewed.
                        </p>
                    </div>
                ) : (
                    <div className="grid xl:grid-cols-2 gap-4">
                        {recentPending.map(recruiter => (
                            <RecruiterCard
                                key={recruiter.id}
                                recruiter={recruiter}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
