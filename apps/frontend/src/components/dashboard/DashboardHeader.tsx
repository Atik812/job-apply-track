
import {
    Briefcase,
    Menu
} from "lucide-react";

import { Link } from "react-router";

import { useAuth } from "../../hooks/useAuth";


interface DashboardHeaderProps {

    onMenuClick: () => void;

    menuOpen: boolean;

}


export default function DashboardHeader({
    onMenuClick,
    menuOpen
}: DashboardHeaderProps) {

    const { user } = useAuth();

    const initial =
        user?.name?.charAt(0).toUpperCase() || "U";


    return (

        <header className="h-16 bg-white
                           border-b border-kite-border
                           flex items-center
                           justify-between
                           px-4 sm:px-6
                           sticky top-0 z-30">

            <div className="flex items-center gap-3">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    className="md:hidden
                               text-kite-secondary
                               cursor-pointer"
                >

                    <Menu size={24} />

                </button>


                <Link
                    to="/user/dashboard"
                    className="flex items-center gap-2"
                >

                    <Briefcase
                        size={25}
                        className="text-kite-blue"
                    />

                    <span className="text-lg
                                     font-medium
                                     text-kite-text">

                        JobTrack AI

                    </span>

                </Link>

            </div>


            <div className="flex items-center gap-3">

                <div className="hidden sm:block
                                text-right">

                    <p className="text-sm
                                  font-medium
                                  text-kite-text">

                        {user?.name}

                    </p>

                    <p className="text-xs text-kite-muted">

                        Candidate

                    </p>

                </div>


                <div className="w-9 h-9 rounded-full
                                bg-kite-blue-light
                                text-kite-blue
                                flex items-center
                                justify-center
                                font-medium">

                    {initial}

                </div>

            </div>

        </header>

    );

}
