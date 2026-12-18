
import type {
    ApplicationStatistics
} from "../../types/application";


interface ApplicationOverviewProps {

    statistics: ApplicationStatistics;

}


export default function ApplicationOverview({
    statistics
}: ApplicationOverviewProps) {

    const items = [

        {
            label: "Pending Review",
            value: statistics.pendingReview,
            color: "bg-kite-orange"
        },

        {
            label: "Shortlisted",
            value: statistics.statusCounts.SHORTLISTED,
            color: "bg-kite-blue"
        },

        {
            label: "Selected",
            value: statistics.statusCounts.SELECTED,
            color: "bg-kite-green"
        },

        {
            label: "Rejected",
            value: statistics.statusCounts.REJECTED,
            color: "bg-kite-red"
        },

        {
            label: "Withdrawn",
            value: statistics.statusCounts.WITHDRAWN,
            color: "bg-kite-muted"
        }

    ];


    return (

        <section className="bg-white
                            border border-kite-border
                            rounded-md p-5 sm:p-6">

            <h2 className="text-lg font-medium
                           text-kite-text">

                Application Overview

            </h2>

            <p className="text-sm text-kite-muted mt-1">

                Distribution of your application statuses

            </p>


            <div className="mt-6 space-y-5">

                {items.map(item => {

                    const percentage =
                        statistics.totalApplications > 0
                            ? (
                                item.value /
                                statistics.totalApplications
                              ) * 100
                            : 0;

                    return (

                        <div key={item.label}>

                            <div className="flex
                                            justify-between
                                            items-center
                                            mb-2 text-sm">

                                <span className="text-kite-secondary">

                                    {item.label}

                                </span>

                                <span className="text-kite-text
                                                 font-medium">

                                    {item.value}

                                </span>

                            </div>


                            <div
                                role="progressbar"
                                aria-label={item.label}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={Math.round(percentage)}
                                className="h-2
                                           bg-kite-bg
                                           rounded-full
                                           overflow-hidden"
                            >

                                <div
                                    className={`h-full
                                                rounded-full
                                                ${item.color}`}
                                    style={{
                                        width: `${percentage}%`
                                    }}
                                />

                            </div>

                        </div>

                    );

                })}

            </div>

        </section>

    );

}
