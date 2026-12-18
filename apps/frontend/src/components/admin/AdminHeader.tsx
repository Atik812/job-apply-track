import {
    Menu,
    X,
    ShieldCheck
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

interface AdminHeaderProps {
    menuOpen: boolean;
    onMenuClick: () => void;
}

export default function AdminHeader({
    menuOpen,
    onMenuClick
}: AdminHeaderProps) {
    const { user } = useAuth();

    return (
        <header className="h-16 sticky top-0 z-40
                           bg-white border-b border-kite-border
                           flex items-center justify-between px-5">

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    className="lg:hidden text-kite-text"
                >
                    {menuOpen
                        ? <X size={23} />
                        : <Menu size={23} />
                    }
                </button>

                <ShieldCheck
                    size={22}
                    className="text-kite-blue"
                />

                <span className="font-medium text-kite-text">
                    Admin Portal
                </span>
            </div>

            <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                    <p className="text-sm font-medium">
                        {user?.name}
                    </p>

                    <p className="text-xs text-kite-muted">
                        Administrator
                    </p>
                </div>

                <div className="w-9 h-9 rounded-full
                                bg-kite-blue-light
                                text-kite-blue
                                flex items-center justify-center">
                    {user?.name.charAt(0).toUpperCase() ?? "A"}
                </div>
            </div>
        </header>
    );
}