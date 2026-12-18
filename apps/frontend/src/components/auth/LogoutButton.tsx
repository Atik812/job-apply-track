
import { LogOut } from "lucide-react";

import { toast } from "sonner";

import { useAuth } from "../../hooks/useAuth";


interface LogoutButtonProps {

    className?: string;

    showIcon?: boolean;

}


export default function LogoutButton({

    className = "",

    showIcon = true

}: LogoutButtonProps) {

    const { logout } = useAuth();


    function handleLogout() {

        logout();

        toast.success(
            "Logged out successfully",
            {
                id: "logout-success"
            }
        );

    }


    return (

        <button
            type="button"
            onClick={handleLogout}
            className={`inline-flex items-center
                        justify-center gap-2
                        border border-kite-red
                        text-kite-red
                        hover:bg-kite-red
                        hover:text-white
                        rounded-md px-5 py-2
                        text-sm cursor-pointer
                        transition-colors
                        ${className}`}
        >

            {showIcon && (

                <LogOut size={16} />

            )}

            Logout

        </button>

    );

}
