
import {
    LayoutDashboard,
    Briefcase,
    FileText
} from "lucide-react";

import { NavLink } from "react-router";

import LogoutButton from "../auth/LogoutButton";


const navigationItems = [

    {
        label: "Dashboard",
        path: "/user/dashboard",
        icon: LayoutDashboard
    },

    {
        label: "Find Jobs",
        path: "/user/jobs",
        icon: Briefcase
    },

    {
        label: "Applications",
        path: "/user/applications",
        icon: FileText
    }

];


interface UserSidebarProps {

    onNavigate?: () => void;

}


export default function UserSidebar({
    onNavigate
}: UserSidebarProps) {

    return (

        <aside className="flex flex-col
                          h-full bg-white
                          border-r border-kite-border
                          w-60">

            <div className="px-5 py-6">

                <p className="text-xs font-medium
                              text-kite-muted
                              uppercase tracking-wider">

                    Workspace

                </p>

            </div>


            <nav className="flex-1 space-y-1 px-3">

                {navigationItems.map(item => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onNavigate}
                            className={({ isActive }) =>
                                `flex items-center gap-3
                                 px-4 py-3 rounded-md
                                 text-sm transition-colors
                                 ${
                                    isActive
                                        ? "bg-kite-blue-light text-kite-blue font-medium"
                                        : "text-kite-secondary hover:bg-kite-bg hover:text-kite-blue"
                                 }`
                            }
                        >

                            <Icon size={19} />

                            {item.label}

                        </NavLink>

                    );

                })}

            </nav>


            <div className="p-4 border-t
                            border-kite-border">

                <LogoutButton className="w-full" />

            </div>

        </aside>

    );

}
