import { Link } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { Brand } from "./Navbar";

export default function Footer() {
    const { user } = useAuth();
    return <footer className="border-t border-[#e2eaf3] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-8 text-sm text-[#51677d]">
            <Link to="/" className="flex"><Brand /></Link>
            {user ? <Link to="/dashboard">Dashboard</Link> : <div className="flex flex-wrap gap-6">
                <Link to="/register?role=USER">Create candidate account</Link>
                <Link to="/register?role=CLIENT">Register company</Link>
                <Link to="/login">Log in</Link>
            </div>}
            <span>© {new Date().getFullYear()} JobTrack AI</span>
        </div>
    </footer>;
}
