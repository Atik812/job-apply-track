import { Link } from "react-router";
import {
    ArrowRight,
    CheckCircle,
    Sparkles
} from "lucide-react";

export default function Hero() {

    return (
        <section className="bg-white px-6 py-24 md:py-32">

            <div className="max-w-4xl mx-auto text-center">

                <div className="inline-flex items-center gap-2
                                bg-kite-blue-light text-kite-blue
                                rounded-full px-4 py-2 text-sm
                                font-medium mb-6">

                    <Sparkles size={16} />

                    AI-powered recruitment platform

                </div>

                <h1 className="text-4xl md:text-6xl
                               font-bold tracking-tight
                               text-kite-text leading-tight">

                    Find the right job.

                    <span className="block text-kite-blue">
                        Build your future.
                    </span>

                </h1>

                <p className="mt-6 text-lg text-kite-secondary
                              max-w-2xl mx-auto">

                    Discover career opportunities, apply with
                    your resume and track your entire recruitment
                    journey — all in one place.

                </p>

                <div className="flex flex-col sm:flex-row
                                justify-center gap-4 mt-10">

                    <Link
                        to="/register?role=USER"
                        className="inline-flex items-center
                                   justify-center gap-2
                                   bg-kite-blue text-white
                                   px-7 py-4 rounded-xl
                                   font-medium hover:bg-kite-blue-hover"
                    >
                        Explore jobs

                        <ArrowRight size={18} />
                    </Link>

                    <Link
                        to="/register?role=CLIENT"
                        className="border border-kite-border
                                   bg-white px-7 py-4 rounded-xl
                                   font-medium text-kite-text
                                   hover:bg-kite-bg"
                    >
                        Hire talent
                    </Link>

                </div>

                <div className="mt-10 flex flex-wrap
                                justify-center gap-6
                                text-sm text-kite-secondary">

                    <span className="flex items-center gap-2">
                        <CheckCircle
                            size={16}
                            className="text-kite-green"
                        />
                        Smart resume analysis
                    </span>

                    <span className="flex items-center gap-2">
                        <CheckCircle
                            size={16}
                            className="text-kite-green"
                        />
                        Verified recruiters
                    </span>

                    <span className="flex items-center gap-2">
                        <CheckCircle
                            size={16}
                            className="text-kite-green"
                        />
                        Application tracking
                    </span>

                </div>

            </div>

        </section>
    );
}
