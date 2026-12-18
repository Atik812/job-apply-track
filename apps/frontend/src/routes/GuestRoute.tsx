
import {
    Navigate,
    Outlet,
    useLocation
} from "react-router";

import { useAuth } from "../hooks/useAuth";

import PageLoader from "../components/common/PageLoader";

import {
    getLoginRedirect
} from "../utils/getLoginRedirect";


export default function GuestRoute() {

    const {
        user,
        isAuthenticated,
        isLoading
    } = useAuth();

    const location = useLocation();


    // Wait for session restoration

    if (isLoading) {

        return (
            <PageLoader
                message="Restoring your session..."
            />
        );

    }


    // Redirect authenticated users

    if (isAuthenticated && user) {

        const redirectPath = getLoginRedirect(
            user.role,
            location.state?.from
        );

        return (
            <Navigate
                to={redirectPath}
                replace
            />
        );

    }


    // Allow guests to access login and register

    return <Outlet />;

}
