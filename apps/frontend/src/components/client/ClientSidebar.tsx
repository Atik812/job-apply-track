import {
    LayoutDashboard,
    Briefcase,
    PlusCircle,
    Lock
} from "lucide-react";

import { NavLink } from "react-router";

import LogoutButton from "../auth/LogoutButton";


interface ClientSidebarProps {

    isVerified: boolean;

    onNavigate?: () => void;

}


const navigation = [

    {
        label: "Dashboard",
        path: "/client/dashboard",
        icon: LayoutDashboard,
        requiresVerification: false
    },

    {
        label: "My Jobs",
        path: "/client/jobs",
        icon: Briefcase,
        requiresVerification: true
    },

    {
        label: "Post Job",
        path: "/client/jobs/create",
        icon: PlusCircle,
        requiresVerification: true
    }

];


export default function ClientSidebar({

    isVerified,
    onNavigate

}: ClientSidebarProps) {

    return (

        <aside className="w-60 h-full bg-white
                          border-r border-kite-border
                          flex flex-col p-4">

            <p className="text-xs uppercase
                          text-kite-muted px-3 mb-4">

                Recruitment

            </p>

            <nav className="space-y-2">

                {navigation.map(item => {

                    const Icon = item.icon;

                    const locked =
                        item.requiresVerification &&
                        !isVerified;

                    if (locked) {

                        return (

                            <div
                                key={item.path}
                                aria-disabled="true"
                                title="Account verification required"
                                className="flex items-center
                                           gap-3 px-3 py-3
                                           text-sm text-kite-muted
                                           cursor-not-allowed"
                            >

                                <Icon size={19} />

                                <span className="flex-1">

                                    {item.label}

                                </span>

                                <Lock size={14} />

                            </div>

                        );

                    }

                    return (

                        <NavLink

                            key={item.path}

                            to={item.path}

                            end={item.path === "/client/jobs"}

                            onClick={onNavigate}

                            className={({ isActive }) =>

                                `flex items-center gap-3
                                 px-3 py-3 rounded-md text-sm
                                 ${
                                     isActive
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


            <div className="mt-auto pt-6">

                <LogoutButton className="w-full" />

            </div>

        </aside>

    );

}