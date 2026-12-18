
import { useState } from "react";

import { Outlet } from "react-router";

import DashboardHeader
    from "../components/dashboard/DashboardHeader";

import UserSidebar
    from "../components/dashboard/UserSidebar";


export default function UserLayout() {

    const [sidebarOpen, setSidebarOpen] =
        useState(false);


    return (

        <div className="min-h-screen bg-kite-bg">

            <DashboardHeader
                onMenuClick={() =>
                    setSidebarOpen(previous => !previous)
                }
                menuOpen={sidebarOpen}
            />


            <div className="flex">


                {/* Desktop sidebar */}

                <div className="hidden md:block
                                sticky top-16
                                h-[calc(100dvh-4rem)]
                                shrink-0">

                    <UserSidebar />

                </div>


                {/* Mobile sidebar */}

                {sidebarOpen && (

                    <div className="fixed inset-0
                                    top-16 z-40
                                    md:hidden">

                        <button
                            type="button"
                            aria-label="Close navigation"
                            onClick={() =>
                                setSidebarOpen(false)
                            }
                            className="absolute inset-0
                                       bg-black/30"
                        />

                        <div className="relative
                                        h-full w-60">

                            <UserSidebar
                                onNavigate={() =>
                                    setSidebarOpen(false)
                                }
                            />

                        </div>

                    </div>

                )}


                {/* Page content */}

                <main className="flex-1 min-w-0
                                 p-4 sm:p-6 lg:p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}
