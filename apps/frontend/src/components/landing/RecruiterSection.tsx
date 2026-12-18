import { Link } from "react-router";
import { CheckCircle, ArrowRight } from "lucide-react";

const benefits = [
    "Publish and manage job openings",
    "Review AI-assisted resume analysis",
    "Manage candidate application statuses",
    "Track recruitment statistics"
];

export default function RecruiterSection() {

    return (
        <section className="bg-kite-bg text-kite-text
                            border-y border-kite-border
                            py-20 px-6">

            <div className="max-w-6xl mx-auto
                            grid grid-cols-1 md:grid-cols-2
                            items-center gap-12">

                <div>

                    <p className="text-kite-blue
                                  font-medium mb-4">

                        FOR EMPLOYERS

                    </p>

                    <h2 className="text-3xl md:text-5xl
                                   font-bold leading-tight
                                   text-kite-text">

                        Find your next great hire.

                    </h2>

                    <p className="text-kite-secondary mt-5
                                  leading-relaxed">

                        Simplify recruitment with job management,
                        candidate tracking and AI-assisted resume
                        analysis while keeping hiring decisions
                        in your hands.

                    </p>

                    <Link
                        to="/register?role=CLIENT"
                        className="inline-flex items-center
                                   gap-2 mt-8 bg-kite-blue
                                   hover:bg-kite-blue-hover
                                   text-white px-6 py-3
                                   rounded-md transition-colors"
                    >

                        Register as recruiter

                        <ArrowRight size={18} />

                    </Link>

                </div>

                <div className="bg-white rounded-md
                                border border-kite-border p-8">

                    {benefits.map((benefit) => (

                        <div
                            key={benefit}
                            className="flex items-center
                                       gap-3 py-4"
                        >

                            <CheckCircle
                                size={22}
                                className="text-kite-green
                                           shrink-0"
                            />

                            <span className="text-kite-text">
                                {benefit}
                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}