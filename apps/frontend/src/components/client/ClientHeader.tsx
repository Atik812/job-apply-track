import {
    Briefcase,
    Menu,
    X
} from "lucide-react";

import { Link } from "react-router";

import { useAuth } from "../../hooks/useAuth";


interface ClientHeaderProps {

    menuOpen: boolean;

    onMenuClick: () => void;

}


export default function ClientHeader({

    menuOpen,
    onMenuClick

}: ClientHeaderProps) {

    const { user } = useAuth();

    return (

        <header className="sticky top-0 z-30
                           h-16 bg-white
                           border-b border-kite-border
                           flex items-center
                           justify-between px-4 sm:px-6">

            <div className="flex items-center gap-4">

                <button

                    type="button"

                    aria-label="Toggle navigation"

                    aria-expanded={menuOpen}

                    onClick={onMenuClick}

                    className="md:hidden
                               text-kite-secondary
                               cursor-pointer"

                >

                    {menuOpen
                        ? <X size={23} />
                        : <Menu size={23} />}

                </button>


                <Link

                    to="/client/dashboard"

                    className="flex items-center
                               gap-2 text-kite-blue"

                >

                    <Briefcase size={24} />

                    <span className="font-semibold text-lg">

                        JobTrack AI

                    </span>

                </Link>

            </div>


            <div className="flex items-center gap-3">

                <div className="hidden sm:block text-right">

                    <p className="text-sm text-kite-text">

                        {user?.name}

                    </p>

                    <p className="text-xs text-kite-muted">

                        Recruiter

                    </p>

                </div>


                <div className="w-10 h-10 rounded-full
                                bg-kite-blue-light
                                text-kite-blue
                                flex items-center
                                justify-center font-medium">

                    {user?.name.charAt(0).toUpperCase() ?? "C"}

                </div>

            </div>

        </header>

    );

}