import {
    LayoutDashboard,
    Users,
    ShieldCheck
} from "lucide-react";

import { NavLink } from "react-router";

import LogoutButton from "../auth/LogoutButton";

interface AdminSidebarProps {
    onNavigate?: () => void;
}

const navigation = [
    {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard
    },
    {
        label: "Recruiters",
        path: "/admin/recruiters",
        icon: Users
    }
];

export default function AdminSidebar({
    onNavigate
}: AdminSidebarProps) {
    return (
        <aside className="h-full flex flex-col bg-white
                          border-r border-kite-border">

            <div className="p-5 border-b border-kite-border">
                <div className="flex items-center gap-3">
                    <ShieldCheck
                        size={28}
                        className="text-kite-blue"
                    />

                    <div>
                        <h2 className="font-medium">
                            JobTrack AI
                        </h2>

                        <p className="text-xs text-kite-muted">
                            Administrator
                        </p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navigation.map(item => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onNavigate}
                            className={({ isActive }) =>
                                `flex items-center gap-3
                                 rounded-md px-4 py-3 text-sm
                                 ${isActive
                                    ? "bg-kite-blue-light text-kite-blue"
                                    : "text-kite-secondary hover:bg-kite-bg"
                                 }`
                            }
                        >
                            <Icon size={19} />
                            {item.label}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-kite-border">
                <LogoutButton />
            </div>
        </aside>
    );
}