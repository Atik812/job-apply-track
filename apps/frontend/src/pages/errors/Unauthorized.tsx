
import { ShieldAlert, ArrowLeft } from "lucide-react";

import { Link } from "react-router";

import { useAuth } from "../../hooks/useAuth";

import {
    getDashboardPath
} from "../../utils/getDashboardPath";


export default function Unauthorized() {

    const { user } = useAuth();

    const dashboardPath = user
        ? getDashboardPath(user.role)
        : "/login";


    return (

        <section className="jt-error min-h-screen bg-kite-bg
                            flex items-center justify-center
                            px-4">

            <div className="w-full max-w-md bg-white
                            border border-kite-border
                            rounded-md p-8 text-center">

                <ShieldAlert
                    size={56}
                    className="mx-auto text-kite-red mb-5"
                />

                <h1 className="text-5xl font-medium
                               text-kite-text">

                    403

                </h1>

                <h2 className="text-xl font-medium
                               text-kite-text mt-4">

                    Access Denied

                </h2>

                <p className="text-sm text-kite-secondary
                              mt-3">

                    You do not have permission to
                    access this page.

                </p>

                {user && (

                    <p className="text-sm
                                  text-kite-muted mt-3">

                        Current role: {user.role}

                    </p>

                )}

                <Link
                    to={dashboardPath}
                    className="mt-6 inline-flex
                               items-center justify-center
                               gap-2 bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white px-6 py-3
                               rounded-md text-sm"
                >

                    <ArrowLeft size={16} />

                    {user
                        ? "Back to dashboard"
                        : "Back to login"}

                </Link>

            </div>

        </section>

    );

}
