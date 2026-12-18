import { Link } from "react-router";
import { Briefcase } from "lucide-react";

export default function Footer() {

    return (
        <footer className="bg-white border-t
                           border-kite-border px-6 py-12">

            <div className="max-w-7xl mx-auto">

                <div className="grid grid-cols-1
                                md:grid-cols-3 gap-10">

                    <div>

                        <Link
                            to="/"
                            className="flex items-center gap-2"
                        >

                            <Briefcase
                                className="text-kite-blue"
                            />

                            <span className="text-xl font-bold">
                                JobTrack AI
                            </span>

                        </Link>

                        <p className="text-kite-secondary mt-4
                                      max-w-xs">

                            Connecting job seekers and recruiters
                            through AI-assisted recruitment.

                        </p>

                    </div>

                    <div className="flex flex-col gap-3">

                        <h3 className="font-semibold mb-2">
                            For candidates
                        </h3>

                        <Link to="/register?role=USER">
                            Find jobs
                        </Link>

                        <Link to="/register?role=USER">
                            Create account
                        </Link>

                        <Link to="/login">
                            Login
                        </Link>

                    </div>

                    <div className="flex flex-col gap-3">

                        <h3 className="font-semibold mb-2">
                            For employers
                        </h3>

                        <Link to="/register?role=CLIENT">
                            Register company
                        </Link>

                        <Link to="/login">
                            Recruiter login
                        </Link>

                    </div>

                </div>

                <div className="border-t border-kite-border
                                mt-10 pt-6 text-sm
                                text-kite-secondary text-center">

                    © {new Date().getFullYear()} JobTrack AI.
                    All rights reserved.

                </div>

            </div>

        </footer>
    );
}