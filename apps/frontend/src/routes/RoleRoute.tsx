
import { Navigate, Outlet } from "react-router";

import { useAuth } from "../hooks/useAuth";

import type { Role } from "../types/auth";


interface RoleRouteProps {
    allowedRoles: Role[];
}


export default function RoleRoute({
    allowedRoles
}: RoleRouteProps) {

    const { user } = useAuth();

    // Check if user exists

    if (!user) {

        return <Navigate to="/login" replace />;

    }


    // Check whether the user's role is allowed

    if (!allowedRoles.includes(user.role)) {

        return (
            <Navigate
                to="/unauthorized"
                replace
            />
        );

    }


    // Render the requested child route

    return <Outlet />;

}
