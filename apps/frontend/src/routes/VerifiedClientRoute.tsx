import {
    Navigate,
    Outlet
} from "react-router";

import { useClientVerification } from "../hooks/useClient";

import PageLoader from "../components/common/PageLoader";


export default function VerifiedClientRoute() {

    const verification = useClientVerification();

    if (verification.isPending) {

        return (

            <PageLoader
                message="Checking recruiter verification..."
            />

        );

    }


    if (verification.isError) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <p className="text-kite-red">

                    Unable to verify your account status.

                </p>

                <button

                    type="button"

                    onClick={() => verification.refetch()}

                    className="mt-4 text-kite-blue
                               text-sm cursor-pointer"

                >

                    Try Again

                </button>

            </div>

        );

    }


    if (
        verification.data?.clientProfile.verificationStatus
            !== "VERIFIED"
    ) {

        return (

            <Navigate
                to="/client/dashboard"
                replace
            />

        );

    }


    return <Outlet />;

}