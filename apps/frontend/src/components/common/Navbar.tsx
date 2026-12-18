import { useState } from "react";
import { Link } from "react-router";
import { Briefcase, Menu, X } from "lucide-react";

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b
                           border-kite-border bg-white">

            <nav className="max-w-7xl mx-auto px-6 h-18
                            flex items-center justify-between">

                {/* Logo */}

                <Link
                    to="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsOpen(false)}
                >
                    <div className="bg-kite-blue p-2
                                    rounded-lg text-white">
                        <Briefcase size={22} />
                    </div>

                    <span className="text-xl font-bold
                                     text-kite-text">
                        JobTrack AI
                    </span>
                </Link>

                {/* Desktop Navigation */}

                <div className="hidden md:flex
                                items-center gap-8">

                    <Link
                        to="/register?role=USER"
                        className="text-kite-secondary
                                   hover:text-kite-blue"
                    >
                        Find jobs
                    </Link>

                    <Link
                        to="/register?role=CLIENT"
                        className="text-kite-secondary
                                   hover:text-kite-blue"
                    >
                        For employers
                    </Link>

                </div>

                {/* Desktop Authentication */}

                <div className="hidden md:flex
                                items-center gap-4">

                    <Link
                        to="/login"
                        className="font-medium text-kite-text"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="bg-kite-blue text-white
                                   px-5 py-2.5 rounded-lg
                                   hover:bg-kite-blue-hover"
                    >
                        Get started
                    </Link>

                </div>

                {/* Mobile Menu Button */}

                <button
                    className="md:hidden p-2"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                >
                    {isOpen ? <X /> : <Menu />}
                </button>

            </nav>

            {/* Mobile Navigation */}

            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="md:hidden border-t bg-white
                               px-6 py-5 flex flex-col gap-5"
                >

                    <Link
                        to="/register?role=USER"
                        onClick={() => setIsOpen(false)}
                    >
                        Find jobs
                    </Link>

                    <Link
                        to="/register?role=CLIENT"
                        onClick={() => setIsOpen(false)}
                    >
                        For employers
                    </Link>

                    <Link
                        to="/login"
                        onClick={() => setIsOpen(false)}
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        onClick={() => setIsOpen(false)}
                        className="bg-kite-blue text-white
                                   rounded-lg py-3 text-center"
                    >
                        Get started
                    </Link>

                </div>
            )}

        </header>
    );
}