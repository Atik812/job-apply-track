import { useState } from "react";
import { Outlet } from "react-router";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-kite-bg">

            <AdminHeader
                menuOpen={sidebarOpen}
                onMenuClick={() =>
                    setSidebarOpen(previous => !previous)
                }
            />

            <div className="flex">

                {/* Desktop sidebar */}

                <div className="hidden lg:block w-64
                                shrink-0 sticky top-16
                                h-[calc(100dvh-4rem)]">

                    <AdminSidebar />
                </div>

                {/* Mobile sidebar */}

                {sidebarOpen && (
                    <div className="fixed inset-0 top-16
                                    z-30 lg:hidden">

                        <button
                            type="button"
                            aria-label="Close navigation"
                            onClick={() => setSidebarOpen(false)}
                            className="absolute inset-0 bg-black/30"
                        />

                        <div className="relative w-64 h-full">
                            <AdminSidebar
                                onNavigate={() =>
                                    setSidebarOpen(false)
                                }
                            />
                        </div>
                    </div>
                )}

                {/* Page content */}

                <main className="flex-1 min-w-0 p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}