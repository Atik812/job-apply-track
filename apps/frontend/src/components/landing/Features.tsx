import {
    Brain,
    Briefcase,
    ChartNoAxesCombined,
    ShieldCheck,
    FileText,
    Users
} from "lucide-react";

const features = [
    {
        icon: Brain,
        title: "AI-powered resume analysis",
        description:
            "Compare resume skills and experience with job requirements."
    },
    {
        icon: Briefcase,
        title: "Discover opportunities",
        description:
            "Explore jobs across industries, experience levels and work modes."
    },
    {
        icon: ChartNoAxesCombined,
        title: "Application tracking",
        description:
            "Track the current status of all your job applications."
    },
    {
        icon: ShieldCheck,
        title: "Verified recruiters",
        description:
            "Recruiter accounts go through an administrator verification process."
    },
    {
        icon: FileText,
        title: "Resume-based applications",
        description:
            "Upload your PDF resume when applying for an opportunity."
    },
    {
        icon: Users,
        title: "Recruitment management",
        description:
            "Publish jobs, review applicants and manage recruitment decisions."
    }
];

export default function Features() {

    return (
        <section className="bg-white py-20 px-6">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-14">

                    <h2 className="text-3xl md:text-4xl
                                   font-bold text-kite-text">

                        Everything you need to succeed

                    </h2>

                    <p className="text-kite-secondary mt-4">

                        Built for job seekers and recruiters.

                    </p>

                </div>

                <div className="grid grid-cols-1
                                md:grid-cols-2 lg:grid-cols-3
                                gap-6">

                    {features.map((feature) => {

                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="border border-kite-border
                                           rounded-2xl p-7
                                           hover:shadow-md
                                           transition-shadow"
                            >

                                <div className="bg-kite-blue-light
                                                text-kite-blue
                                                w-12 h-12 rounded-xl
                                                flex items-center
                                                justify-center mb-5">

                                    <Icon size={24} />

                                </div>

                                <h3 className="text-lg
                                               font-semibold
                                               text-kite-text">

                                    {feature.title}

                                </h3>

                                <p className="text-kite-secondary
                                              mt-3 leading-relaxed">

                                    {feature.description}

                                </p>

                            </div>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}