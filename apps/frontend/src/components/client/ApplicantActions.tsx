
import { useState, useEffect, useRef } from "react";

import {
    ListChecks,
    CircleCheck,
    CircleX,
    LoaderCircle
} from "lucide-react";

import type {
    ApplicationStatus
} from "../../types/application";

import type {
    RecruiterDecision
} from "../../types/applicant";

import ApplicationStatusBadge
    from "../dashboard/ApplicationStatusBadge";


interface ApplicantActionsProps {

    status: ApplicationStatus;

    isPending: boolean;

    onUpdate: (status: RecruiterDecision) => Promise<void>;

}


const allowedActions: Partial<
    Record<ApplicationStatus, RecruiterDecision[]>
> = {

    UNDER_REVIEW: ["SHORTLISTED", "REJECTED"],

    SHORTLISTED: ["SELECTED", "REJECTED"]

};


const actionConfig = {

    SHORTLISTED: {
        label: "Shortlist Candidate",
        icon: ListChecks,
        style: "bg-kite-blue text-white"
    },

    SELECTED: {
        label: "Select Candidate",
        icon: CircleCheck,
        style: "bg-kite-green text-white"
    },

    REJECTED: {
        label: "Reject Application",
        icon: CircleX,
        style: "border border-kite-red text-kite-red"
    }

};


export default function ApplicantActions({

    status,
    isPending,
    onUpdate

}: ApplicantActionsProps) {

    const [decision, setDecision] =
        useState<RecruiterDecision | null>(null);

    const dialogRef = useRef<HTMLDialogElement>(null);

    const submittingRef = useRef(false);

    const actions = allowedActions[status] ?? [];


    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (decision && !dialog.open) {

            dialog.showModal();

        } else if (!decision && dialog.open) {

            dialog.close();

        }

    }, [decision]);


    async function confirmDecision() {

        if (
            !decision ||
            isPending ||
            submittingRef.current ||
            !actions.includes(decision)
        ) return;

        submittingRef.current = true;

        try {

            await onUpdate(decision);

        } finally {

            submittingRef.current = false;

            setDecision(null);

        }

    }


    return (

        <section className="bg-white border
                            border-kite-border
                            rounded-md p-5 space-y-5">

            <h2 className="font-medium text-kite-text">

                Application Decision

            </h2>

            <ApplicationStatusBadge status={status} />


            <p className="text-xs text-kite-secondary">

                Review the candidate's job-relevant
                qualifications before making a decision.

            </p>


            {actions.map(action => {

                const config = actionConfig[action];

                const Icon = config.icon;

                return (

                    <button

                        key={action}

                        type="button"

                        disabled={isPending}

                        onClick={() => setDecision(action)}

                        className={`w-full flex items-center
                                    justify-center gap-2
                                    rounded-md py-3 text-sm
                                    cursor-pointer
                                    disabled:opacity-50
                                    ${config.style}`}

                    >

                        <Icon size={18} />

                        {config.label}

                    </button>

                );

            })}


            {actions.length === 0 && (

                <p className="text-sm text-kite-muted">

                    {status === "APPLIED" ||
                     status === "PROCESSING"

                        ? "Waiting for application processing."

                        : "No further recruiter actions available."}

                </p>

            )}


            <dialog

                ref={dialogRef}

                aria-labelledby="decision-title"

                onCancel={event => {

                    event.preventDefault();

                    if (!isPending) setDecision(null);

                }}

                className="fixed inset-0 m-auto
                           w-[calc(100%-2rem)] max-w-md
                           bg-white rounded-md p-6
                           border border-kite-border
                           backdrop:bg-black/40"

            >

                <h2

                    id="decision-title"

                    className="text-xl font-medium"

                >

                    Confirm Decision

                </h2>

                <p className="text-sm text-kite-secondary mt-4">

                    {decision
                        ? actionConfig[decision].label
                        : ""}

                    ?

                </p>

                <p className="text-sm text-kite-secondary mt-3">

                    The candidate will see the updated
                    application status.

                    Selection and rejection are final
                    in the current workflow.

                </p>


                <div className="flex justify-end gap-3 mt-6">

                    <button

                        type="button"

                        autoFocus

                        disabled={isPending}

                        onClick={() => setDecision(null)}

                        className="border border-kite-border
                                   rounded-md px-4 py-2 text-sm"

                    >

                        Cancel

                    </button>


                    <button

                        type="button"

                        disabled={
                            isPending ||
                            !decision ||
                            !actions.includes(decision)
                        }

                        onClick={confirmDecision}

                        className="flex items-center gap-2
                                   bg-kite-blue text-white
                                   rounded-md px-4 py-2 text-sm
                                   disabled:opacity-50"

                    >

                        {isPending && (

                            <LoaderCircle

                                size={16}

                                className="animate-spin"

                            />

                        )}

                        {isPending ? "Updating..." : "Confirm"}

                    </button>

                </div>

            </dialog>

        </section>

    );

}
