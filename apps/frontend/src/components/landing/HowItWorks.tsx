import {
    UserPlus,
    FileUp,
    ChartNoAxesCombined
} from "lucide-react";

const steps = [
    {
        number: "01",
        icon: UserPlus,
        title: "Create your account",
        description:
            "Register as a candidate and get started."
    },
    {
        number: "02",
        icon: FileUp,
        title: "Find and apply",
        description:
            "Explore available jobs and apply using your resume."
    },
    {
        number: "03",
        icon: ChartNoAxesCombined,
        title: "Track your progress",
        description:
            "Follow application updates from your personal dashboard."
    }
];

export default function HowItWorks() {

    return (
        <section className="bg-kite-bg py-20 px-6">

            <div className="max-w-6xl mx-auto">

                <h2 className="text-3xl md:text-4xl
                               font-bold text-center
                               text-kite-text mb-14">

                    How it works

                </h2>

                <div className="grid grid-cols-1
                                md:grid-cols-3 gap-10">

                    {steps.map((step) => {

                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="text-center"
                            >

                                <div className="w-16 h-16
                                                rounded-2xl
                                                bg-kite-blue-light
                                                text-kite-blue
                                                mx-auto flex
                                                items-center
                                                justify-center">

                                    <Icon size={30} />

                                </div>

                                <p className="text-kite-blue
                                              font-semibold mt-5">

                                    STEP {step.number}

                                </p>

                                <h3 className="text-xl
                                               font-semibold mt-3">

                                    {step.title}

                                </h3>

                                <p className="text-kite-secondary mt-3">

                                    {step.description}

                                </p>

                            </div>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}