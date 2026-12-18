
import { useState } from "react";

import { api } from "../../api/axios";

import { useAuth } from "../../hooks/useAuth";

import { getApiError } from "../../utils/getApiError";


export default function AuthApiTest() {

    const { isAuthenticated, isLoading } = useAuth();

    const [result, setResult] = useState("");

    const [loading, setLoading] = useState(false);


    async function testEndpoint(endpoint: string) {

        setLoading(true);

        setResult("");

        try {

            const response = await api.get(endpoint);

            setResult(
                `Success: HTTP ${response.status}`
            );

        } catch (error) {

            setResult(getApiError(error));

        } finally {

            setLoading(false);

        }

    }


    return (

        <div className="max-w-md mx-auto my-6
                        border border-kite-border
                        bg-white rounded-md p-5">

            <h2 className="text-lg font-medium
                           text-kite-text mb-4">

                Authentication API Test

            </h2>

            <p className="text-sm text-kite-secondary mb-4">

                Session: {isAuthenticated
                    ? "Authenticated"
                    : "Not authenticated"}

            </p>

            <div className="grid grid-cols-2 gap-3">

                {[
                    { label: "Test Auth", path: "/auth/me" },
                    { label: "Test USER", path: "/user/test" },
                    { label: "Test CLIENT", path: "/client/test" },
                    { label: "Test ADMIN", path: "/admin/test" }
                ].map((item) => (

                    <button
                        key={item.path}
                        type="button"
                        disabled={loading || isLoading}
                        onClick={() => testEndpoint(item.path)}
                        className="bg-kite-blue
                                   hover:bg-kite-blue-hover
                                   text-white rounded-md
                                   py-2 text-sm cursor-pointer
                                   disabled:opacity-50"
                    >

                        {item.label}

                    </button>

                ))}

            </div>

            {loading && (

                <p className="mt-4 text-sm text-kite-muted">

                    Sending request...

                </p>

            )}

            {result && (

                <div className="mt-4 p-3 bg-kite-bg
                                border border-kite-border
                                rounded-md text-sm">

                    {result}

                </div>

            )}

        </div>

    );

}
