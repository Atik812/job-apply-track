import { useState } from "react";

import { Outlet } from "react-router";

import ClientHeader from "../components/client/ClientHeader";

import ClientSidebar from "../components/client/ClientSidebar";

import { useClientVerification } from "../hooks/useClient";


export default function ClientLayout() {

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const verification = useClientVerification();

    const isVerified =
        verification.data?.clientProfile.verificationStatus
            === "VERIFIED";


    return (

        <div className="min-h-screen bg-kite-bg">

            <ClientHeader

                menuOpen={sidebarOpen}

                onMenuClick={() =>
                    setSidebarOpen(previous => !previous)
                }

            />


            <div className="flex">

                {/* Desktop sidebar */}

                <div className="hidden md:block
                                sticky top-16
                                h-[calc(100dvh-4rem)]">

                    <ClientSidebar
                        isVerified={isVerified}
                    />

                </div>


                {/* Mobile sidebar */}

                {sidebarOpen && (

                    <div className="fixed inset-0 top-16
                                    z-40 md:hidden flex">

                        <button

                            type="button"

                            aria-label="Close navigation"

                            onClick={() => setSidebarOpen(false)}

                            className="absolute inset-0
                                       bg-black/30"

                        />


                        <div className="relative z-10 h-full">

                            <ClientSidebar

                                isVerified={isVerified}

                                onNavigate={() =>
                                    setSidebarOpen(false)
                                }

                            />

                        </div>

                    </div>

                )}


                {/* Main content */}

                <main className="flex-1 min-w-0
                                 p-4 sm:p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}