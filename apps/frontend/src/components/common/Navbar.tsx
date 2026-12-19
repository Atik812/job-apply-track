import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export function Brand() {
    return <span className="inline-flex items-center gap-2.5 text-[22px] font-bold tracking-tight text-[#132f50]">
        <svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect width="40" height="40" rx="11" fill="#2668c5" />
            <path d="M6 18 34 8 23 32 18 22Z" fill="white" />
            <path d="M18 22 34 8 15 20 15 29Z" fill="#96caff" />
        </svg>
        <span>JobTrack <span className="text-[#2668c5]">AI</span></span>
    </span>;
}

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const { user } = useAuth();
    const close = () => setOpen(false);
    const action = "rounded-lg bg-[#2465bf] px-5 py-2.5 text-center text-white hover:bg-[#164b97]";
    return (
        <header className="relative z-10 border-b border-[#dce7f2] bg-white">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-4">
                <Link to="/" onClick={close} className="flex"><Brand /></Link>
                <button className="p-2 md:hidden" aria-label="Toggle navigation"
                    aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>
                <div id="main-navigation" className={`${open ? "flex" : "hidden"} w-full flex-col gap-5 pt-5 text-sm font-medium text-[#213c58] md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pt-0`}>
                    {user ? <>
                        {user.role === "USER" && <Link to="/user/jobs" onClick={close}>Find jobs</Link>}
                        <Link to="/dashboard" className={action} onClick={close}>Dashboard</Link>
                    </> : <>
                        <a href="/#how-it-works" onClick={close}>How it works</a>
                        <Link to="/register?role=CLIENT" onClick={close}>For employers</Link>
                        <Link to="/login" onClick={close} className="md:border-l md:border-[#dce7f2] md:pl-8">Log in</Link>
                        <Link to="/register" onClick={close} className={action}>Register</Link>
                    </>}
                </div>
            </nav>
        </header>
    );
}
