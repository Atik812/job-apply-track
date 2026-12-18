import { Navigate } from "react-router";

import { useAuth } from "../hooks/useAuth";

import {
    getDashboardPath
} from "../utils/getDashboardPath";


export default function DashboardRedirect() {

    const { user } = useAuth();

    if (!user) {

        return <Navigate to="/login" replace />;

    }

    return (
        <Navigate
            to={getDashboardPath(user.role)}
            replace
        />
    );

}