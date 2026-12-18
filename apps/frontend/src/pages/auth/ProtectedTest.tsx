
import { ShieldCheck } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";


export default function ProtectedTest() {

    const { user, logout } = useAuth();

    return (

        <section className="min-h-screen bg-kite-bg
                            flex items-center justify-center
                            px-4">

            <div className="w-full max-w-md bg-white
                            border border-kite-border
                            rounded-md p-8">

                <ShieldCheck
                    size={48}
                    className="mx-auto text-kite-green mb-4"
                />

                <h1 className="text-xl font-medium
                               text-kite-text text-center">

                    Protected Dashboard

                </h1>

                <p className="text-sm text-kite-secondary
                              text-center mt-2">

                    Only authenticated users can access this page.

                </p>

                <div className="mt-6 space-y-4
                                border-y border-kite-border
                                py-5 text-sm">

                    <p>
                        Name: {user?.name}
                    </p>

                    <p>
                        Email: {user?.email}
                    </p>

                    <p>
                        Role: {user?.role}
                    </p>

                    <p>
                        Verification:{" "}
                        {user?.verificationStatus ?? "N/A"}
                    </p>

                </div>

                <button
                    type="button"
                    onClick={logout}
                    className="mt-6 w-full
                               border border-kite-red
                               text-kite-red rounded-md
                               py-2 cursor-pointer"
                >

                    Logout

                </button>

            </div>

        </section>

    );

}
