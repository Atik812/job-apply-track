import {
    ShieldCheck,
    ShieldX,
    Clock,
    RefreshCw
} from "lucide-react";

import type {
    ClientVerification
} from "../../types/client";


interface VerificationBannerProps {

    profile: ClientVerification;

    onRefresh: () => void;

    isRefreshing: boolean;

}


export default function VerificationBanner({

    profile,
    onRefresh,
    isRefreshing

}: VerificationBannerProps) {

    const status = profile.verificationStatus;

    const config = {

        PENDING: {
            icon: Clock,
            title: "Verification Pending",
            description:
                "Your company details are awaiting administrator approval.",
            color: "text-kite-orange",
            background: "bg-orange-50",
            border: "border-orange-200"
        },

        VERIFIED: {
            icon: ShieldCheck,
            title: "Account Verified",
            description:
                "You can publish jobs and manage applicants.",
            color: "text-kite-green",
            background: "bg-green-50",
            border: "border-green-200"
        },

        REJECTED: {
            icon: ShieldX,
            title: "Verification Rejected",
            description:
                "Your company verification request was rejected.",
            color: "text-kite-red",
            background: "bg-red-50",
            border: "border-red-200"
        }

    };

    const current = config[status];

    const Icon = current.icon;

    return (

        <div className={`border rounded-md p-5
                         ${current.background}
                         ${current.border}`}>

            <div className="flex items-start gap-4">

                <Icon
                    size={28}
                    className={`${current.color} shrink-0`}
                />

                <div className="flex-1">

                    <h2 className={`font-medium ${current.color}`}>

                        {current.title}

                    </h2>

                    <p className="text-sm text-kite-secondary mt-2">

                        {current.description}

                    </p>

                    <p className="text-sm text-kite-text mt-2">

                        Company: {profile.companyName}

                    </p>

                    {status === "REJECTED" &&
                     profile.rejectionReason && (

                        <div className="mt-4 text-sm">

                            <p className="font-medium text-kite-red">

                                Rejection Reason

                            </p>

                            <p className="mt-1 text-kite-secondary">

                                {profile.rejectionReason}

                            </p>

                        </div>

                    )}

                </div>

                <button

                    type="button"

                    aria-label="Refresh verification status"

                    onClick={onRefresh}

                    disabled={isRefreshing}

                    className="text-kite-secondary
                               cursor-pointer
                               disabled:opacity-50"

                >

                    <RefreshCw
                        size={18}
                        className={
                            isRefreshing ? "animate-spin" : ""
                        }
                    />

                </button>

            </div>

        </div>

    );

}