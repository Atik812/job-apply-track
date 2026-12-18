
import { useAuth } from "../../hooks/useAuth";
import {
    getTokenExpiry
} from "../../utils/tokenExpiry";
export default function AuthDebug() {

    const {
        user,
        token,
        isAuthenticated,
        isLoading,
        sessionError,
        logout
    } = useAuth();
const expiry = token
    ? getTokenExpiry(token)
    : null;
    return (
        <div className="max-w-md mx-auto my-6
                        border border-kite-border
                        bg-white rounded-md p-5">

            <h2 className="text-lg font-medium
                           text-kite-text mb-4">

                Authentication Debug

            </h2>

            <div className="space-y-3 text-sm">

                <p>
                    Loading: {isLoading ? "Yes" : "No"}
                </p>

                {sessionError && (
                    <p className="text-kite-red">
                        {sessionError}
                    </p>
                )}

                <p>
                    Authenticated:{" "}

                    <span className={
                        isAuthenticated
                            ? "text-kite-green"
                            : "text-kite-red"
                    }>
                        {isAuthenticated ? "Yes" : "No"}
                    </span>
                </p>

                <p>
                    Name: {user?.name ?? "Not logged in"}
                </p>

                <p>
                    Email: {user?.email ?? "Not logged in"}
                </p>

                <p>
                    Role: {user?.role ?? "None"}
                </p>

                <p>
                    Verification:{" "}
                    {user?.verificationStatus ?? "N/A"}
                </p>

                <p>
                    Token: {token ? "Available" : "Missing"}
                </p>
                <p>
                            Session expires:{" "}

                            {expiry !== null
                        ? new Date(expiry).toLocaleString()
                                    : "N/A"}
                </p>

            </div>

            {isAuthenticated && (
                <button
                    type="button"
                    onClick={logout}
                    className="mt-5 w-full border
                               border-kite-red text-kite-red
                               rounded-md py-2 cursor-pointer"
                >
                    Logout
                </button>
            )}

        </div>
    );
}
