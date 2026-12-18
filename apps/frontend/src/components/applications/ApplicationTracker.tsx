
import {

    Circle,

    CircleCheck,

    CircleDot,

    CircleX,

    LogOut

} from "lucide-react";

import type {
    ApplicationStatus
} from "../../types/application";

import {
    APPLICATION_STATUS_INFO
} from "../../utils/applicationStatus";


const stages: {

    status: ApplicationStatus;

    label: string;

}[] = [

    {

        status: "APPLIED",

        label: "Application Submitted"

    },

    {

        status: "PROCESSING",

        label: "Resume Processing"

    },

    {

        status: "UNDER_REVIEW",

        label: "Recruiter Review"

    },

    {

        status: "SHORTLISTED",

        label: "Shortlisted"

    },

    {

        status: "SELECTED",

        label: "Selected"

    }

];


interface ApplicationTrackerProps {

    status: ApplicationStatus;

}


export default function ApplicationTracker({

    status

}: ApplicationTrackerProps) {

    if (
        status === "REJECTED" ||
        status === "WITHDRAWN"
    ) {

        const Icon = status === "REJECTED"
            ? CircleX
            : LogOut;

        return (

            <div className="flex items-start
                            gap-3 rounded-md
                            bg-kite-bg p-4">

                <Icon

                    size={26}

                    className={
                        status === "REJECTED"

                            ? "text-kite-red"

                            : "text-kite-muted"
                    }

                />

                <div>

                    <p className="font-medium text-kite-text">

                        {APPLICATION_STATUS_INFO[status].label}

                    </p>

                    <p className="text-sm
                                  text-kite-secondary mt-2">

                        {APPLICATION_STATUS_INFO[status].description}

                    </p>

                </div>

            </div>

        );

    }


    const currentIndex =
        stages.findIndex(stage =>

            stage.status === status

        );


    return (

        <div>

            {stages.map((stage, index) => {

                const completed = index < currentIndex;

                const current = index === currentIndex;

                const Icon = completed

                    ? CircleCheck

                    : current

                        ? CircleDot

                        : Circle;


                return (

                    <div

                        key={stage.status}

                        className="flex gap-4"

                    >

                        <div className="flex flex-col
                                        items-center">

                            <Icon

                                size={23}

                                className={

                                    completed

                                        ? "text-kite-green"

                                        : current

                                            ? "text-kite-blue"

                                            : "text-gray-300"

                                }

                            />

                            {index < stages.length - 1 && (

                                <div className={`w-0.5 h-10
                                                ${
                                                    completed

                                                        ? "bg-kite-green"

                                                        : "bg-gray-200"
                                                }`}

                                />

                            )}

                        </div>


                        <div className="pb-5">

                            <p className={`text-sm
                                           ${
                                               current

                                                   ? "font-medium text-kite-blue"

                                                   : completed

                                                       ? "text-kite-text"

                                                       : "text-kite-muted"
                                           }`}>

                                {stage.label}

                            </p>

                            <p className="text-xs
                                          text-kite-muted mt-1">

                                {completed

                                    ? "Previous stage"

                                    : current

                                        ? "Current stage"

                                        : "Not reached"}

                            </p>

                        </div>

                    </div>

                );

            })}

        </div>

    );

}
