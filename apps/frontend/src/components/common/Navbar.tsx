import { useState } from "react";
import { Link } from "react-router";
import { Briefcase, Menu, X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const { user } = useAuth();
    const close = () => setOpen(false);
    const action = "rounded bg-kite-blue-hover px-5 py-2 text-center text-white hover:bg-blue-800";

    return (
        <header className="sticky top-0 z-50 border-b border-kite-border bg-white">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
                <Link to="/" onClick={close} className="flex items-center gap-2 text-xl font-semibold text-kite-text">
                    <Briefcase className="text-kite-blue" /> JobTrack AI
                </Link>
                <button className="p-2 md:hidden" aria-label="Toggle navigation"
                    aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>
                <div id="main-navigation" className={`${open ? "flex" : "hidden"} w-full flex-col gap-5 pt-5 text-sm text-kite-text md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pt-0`}>
                    <Link to={user?.role === "USER" ? "/user/jobs" : "/"} onClick={close}>Find jobs</Link>
                    {user ? <Link to="/dashboard" className={action} onClick={close}>Dashboard</Link> : <>
                        <Link to="/register?role=CLIENT" onClick={close}>For employers</Link>
                        <Link to="/login" onClick={close}>Log in</Link>
                        <Link to="/register" onClick={close} className={action}>Register</Link>
                    </>}
                </div>
            </nav>
        </header>
    );
}
