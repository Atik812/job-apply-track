import { useState } from "react";

import {
    ArrowLeft,
    Building2,
    ShieldCheck,
    ShieldX,
    Globe,
    RefreshCw
} from "lucide-react";

import { Link, useParams } from "react-router";

import { toast } from "sonner";

import {
    useRecruiterDetails,
    useVerifyRecruiter,
    useRejectRecruiter
} from "../../hooks/useAdmin";

import PageLoader from "../../components/common/PageLoader";

import VerificationStatusBadge
    from "../../components/admin/VerificationStatusBadge";

import VerificationDialog
    from "../../components/admin/VerificationDialog";

import { formatDate } from "../../utils/formatJob";

import { getApiError } from "../../utils/getApiError";

function DetailItem({
    label,
    value
}: {
    label: string;
    value?: string | null;
}) {
    return (
        <div>
            <p className="text-xs text-kite-muted">
                {label}
            </p>

            <p className="text-sm text-kite-text mt-1 break-words">
                {value || "Not provided"}
            </p>
        </div>
    );
}

function getSafeWebsite(value?: string | null) {
    if (!value) return null;

    try {
        const url = new URL(value);

        return ["http:", "https:"].includes(url.protocol)
            ? url.href
            : null;
    } catch {
        return null;
    }
}

export default function RecruiterDetails() {
    const { clientId } = useParams();

    const recruiterQuery =
        useRecruiterDetails(clientId ?? "");

    const verifyMutation = useVerifyRecruiter();

    const rejectMutation = useRejectRecruiter();

    const [action, setAction] = useState<
        "VERIFY" | "REJECT" | null
    >(null);

    const isPending =
        verifyMutation.isPending ||
        rejectMutation.isPending;

    async function handleVerification(
        rejectionReason?: string
    ) {
        if (
            !clientId ||
            !action ||
            isPending ||
            recruiterQuery.data?.client.verificationStatus
                !== "PENDING"
        ) return;

        try {
            if (action === "VERIFY") {
                const response =
                    await verifyMutation.mutateAsync(clientId);

                toast.success(response.message);
            } else {
                if (!rejectionReason?.trim()) return;

                const response =
                    await rejectMutation.mutateAsync({
                        clientId,
                        rejectionReason
                    });

                toast.success(response.message);
            }

            setAction(null);

            await recruiterQuery.refetch();
        } catch (error) {
            toast.error(getApiError(error));

            const result = await recruiterQuery.refetch();

            if (
                result.data?.client.verificationStatus
                    !== "PENDING"
            ) {
                setAction(null);
            }
        }
    }

    if (!clientId) {
        return <p>Invalid recruiter ID.</p>;
    }

    if (recruiterQuery.isPending) {
        return <PageLoader message="Loading recruiter details..." />;
    }

    if (recruiterQuery.isError || !recruiterQuery.data) {
        return (
            <div className="bg-white border border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">
                    {getApiError(recruiterQuery.error)}
                </p>

                <Link
                    to="/admin/recruiters"
                    className="inline-block mt-4 text-kite-blue"
                >
                    Back to Recruiters
                </Link>
            </div>
        );
    }

    const recruiter = recruiterQuery.data.client;

    const website = getSafeWebsite(recruiter.companyWebsite);

    return (
        <div className="max-w-7xl mx-auto space-y-6">

            <div className="flex items-center justify-between">
                <Link
                    to="/admin/recruiters"
                    className="flex items-center gap-2
                               text-sm text-kite-blue"
                >
                    <ArrowLeft size={17} />
                    Back to Recruiters
                </Link>

                <button
                    type="button"
                    aria-label="Refresh recruiter"
                    disabled={recruiterQuery.isFetching}
                    onClick={() => recruiterQuery.refetch()}
                    className="text-kite-blue disabled:opacity-50"
                >
                    <RefreshCw
                        size={19}
                        className={
                            recruiterQuery.isFetching
                                ? "animate-spin"
                                : ""
                        }
                    />
                </button>
            </div>

            {/* Company header */}

            <section className="bg-white border border-kite-border
                                rounded-md p-6">

                <div className="flex flex-wrap items-start gap-4">

                    <div className="w-16 h-16 rounded-md
                                    bg-kite-blue-light
                                    flex items-center justify-center">
                        <Building2
                            size={32}
                            className="text-kite-blue"
                        />
                    </div>

                    <div className="flex-1">
                        <h1 className="text-2xl font-medium">
                            {recruiter.companyName}
                        </h1>

                        <p className="text-sm text-kite-secondary mt-2">
                            Registered on{" "}
                            {formatDate(recruiter.createdAt)}
                        </p>
                    </div>

                    <VerificationStatusBadge
                        status={recruiter.verificationStatus}
                    />
                </div>
            </section>

            <div className="grid lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 space-y-6">

                    {/* Company information */}

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6 space-y-5">

                        <h2 className="text-lg font-medium">
                            Company Information
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-5">
                            <DetailItem
                                label="Company Name"
                                value={recruiter.companyName}
                            />

                            <DetailItem
                                label="Company Email"
                                value={recruiter.companyEmail}
                            />

                            <DetailItem
                                label="Designation"
                                value={recruiter.designation}
                            />

                            <div>
                                <p className="text-xs text-kite-muted">
                                    Company Website
                                </p>

                                {website ? (
                                    <a
                                        href={website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2
                                                   text-sm text-kite-blue
                                                   mt-1 break-all"
                                    >
                                        <Globe
                                            size={16}
                                            className="shrink-0"
                                        />

                                        {recruiter.companyWebsite}
                                    </a>
                                ) : (
                                    <p className="text-sm mt-1">
                                        No valid website provided
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="border-t border-kite-border pt-5">
                            <h3 className="font-medium text-sm mb-3">
                                Company Description
                            </h3>

                            <p className="text-sm text-kite-secondary
                                          whitespace-pre-wrap leading-relaxed">
                                {recruiter.companyDescription ||
                                    "No company description provided."}
                            </p>
                        </div>
                    </section>

                    {/* Account information */}

                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-6 space-y-5">

                        <h2 className="text-lg font-medium">
                            Recruiter Account
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-5">
                            <DetailItem
                                label="Full Name"
                                value={recruiter.user.name}
                            />

                            <DetailItem
                                label="Account Email"
                                value={recruiter.user.email}
                            />

                            <DetailItem
                                label="Role"
                                value={recruiter.user.role}
                            />

                            <DetailItem
                                label="User ID"
                                value={recruiter.userId}
                            />
                        </div>
                    </section>
                </div>

                {/* Verification panel */}

                <aside>
                    <section className="bg-white border
                                        border-kite-border
                                        rounded-md p-5 space-y-5
                                        lg:sticky lg:top-24">

                        <h2 className="font-medium">
                            Verification Decision
                        </h2>

                        <VerificationStatusBadge
                            status={recruiter.verificationStatus}
                        />

                        {recruiter.verificationStatus === "PENDING" && (
                            <>
                                <p className="text-sm text-kite-secondary">
                                    Confirm the company's legitimacy
                                    and the recruiter's association
                                    before approving this request.
                                </p>

                                <button
                                    type="button"
                                    disabled={
                                        isPending ||
                                        recruiterQuery.isFetching
                                    }
                                    onClick={() => setAction("VERIFY")}
                                    className="w-full flex items-center
                                               justify-center gap-2
                                               bg-kite-green text-white
                                               rounded-md py-3 text-sm
                                               disabled:opacity-50"
                                >
                                    <ShieldCheck size={18} />
                                    Approve Recruiter
                                </button>

                                <button
                                    type="button"
                                    disabled={
                                        isPending ||
                                        recruiterQuery.isFetching
                                    }
                                    onClick={() => setAction("REJECT")}
                                    className="w-full flex items-center
                                               justify-center gap-2
                                               border border-kite-red
                                               text-kite-red rounded-md
                                               py-3 text-sm
                                               disabled:opacity-50"
                                >
                                    <ShieldX size={18} />
                                    Reject Recruiter
                                </button>
                            </>
                        )}

                        {recruiter.verificationStatus === "VERIFIED" && (
                            <>
                                <p className="text-sm text-kite-green">
                                    This recruiter has been approved.
                                </p>

                                <DetailItem
                                    label="Verified On"
                                    value={
                                        recruiter.verifiedAt
                                            ? formatDate(recruiter.verifiedAt)
                                            : null
                                    }
                                />

                                <p className="text-sm text-kite-secondary">
                                    The recruiter can publish jobs
                                    and manage applications.
                                </p>
                            </>
                        )}

                        {recruiter.verificationStatus === "REJECTED" && (
                            <>
                                <p className="text-sm text-kite-red">
                                    Verification request rejected.
                                </p>

                                <DetailItem
                                    label="Rejection Reason"
                                    value={recruiter.rejectionReason}
                                />
                            </>
                        )}
                    </section>
                </aside>
            </div>

            <VerificationDialog
                action={action}
                companyName={recruiter.companyName}
                isPending={isPending}
                onClose={() => setAction(null)}
                onConfirm={handleVerification}
            />
        </div>
    );
}