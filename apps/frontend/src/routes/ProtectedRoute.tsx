
import {
    Navigate,
    Outlet,
    useLocation
} from "react-router";

import { useAuth } from "../hooks/useAuth";

import PageLoader from "../components/common/PageLoader";


export default function ProtectedRoute() {

    const {
        isAuthenticated,
        isLoading,
        sessionError,
        logout
    } = useAuth();

    const location = useLocation();


    // Wait until session restoration completes

    if (isLoading) {

        return (
            <PageLoader
                message="Restoring your session..."
            />
        );

    }


    // Handle temporary backend connection errors

    if (sessionError) {

        return (
            <div className="min-h-screen flex flex-col
                            items-center justify-center
                            bg-kite-bg px-4 gap-4">

                <h2 className="text-xl font-medium
                               text-kite-text">

                    Unable to restore session

                </h2>

                <p className="text-sm text-kite-secondary
                              text-center">

                    {sessionError}

                </p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white px-6 py-2
                               rounded-md cursor-pointer"
                >

                    Retry

                </button>

                <button
                    type="button"
                    onClick={logout}
                    className="text-kite-blue
                               text-sm cursor-pointer"
                >

                    Return to login

                </button>

            </div>
        );

    }


    // Redirect unauthenticated users

    if (!isAuthenticated) {

        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );

    }


    // Render protected child routes

    return <Outlet />;

}
