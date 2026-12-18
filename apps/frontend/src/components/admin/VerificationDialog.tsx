import {
    useEffect,
    useRef
} from "react";

import {
    ShieldCheck,
    ShieldX,
    LoaderCircle
} from "lucide-react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    RejectRecruiterSchema,
    type RejectRecruiterForm
} from "../../schemas/adminSchema";

interface VerificationDialogProps {
    action: "VERIFY" | "REJECT" | null;

    companyName: string;

    isPending: boolean;

    onClose: () => void;

    onConfirm: (
        rejectionReason?: string
    ) => Promise<void>;
}

export default function VerificationDialog({
    action,
    companyName,
    isPending,
    onClose,
    onConfirm
}: VerificationDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const submittingRef = useRef(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<RejectRecruiterForm>({
        resolver: zodResolver(RejectRecruiterSchema),

        defaultValues: {
            rejectionReason: ""
        }
    });

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (action && !dialog.open) {
            reset();
            dialog.showModal();
        } else if (!action && dialog.open) {
            dialog.close();
        }
    }, [action, reset]);

    const disabled = isPending || isSubmitting;

    async function confirm(reason?: string) {
        if (!action || isPending || submittingRef.current) {
            return;
        }

        submittingRef.current = true;

        try {
            await onConfirm(reason);
        } finally {
            submittingRef.current = false;
        }
    }

    const rejecting = action === "REJECT";

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="verification-title"

            onCancel={event => {
                event.preventDefault();

                if (!disabled) onClose();
            }}

            className="fixed inset-0 m-auto
                       w-[calc(100%-2rem)] max-w-md
                       bg-white border border-kite-border
                       rounded-md p-6 backdrop:bg-black/40"
        >
            {rejecting ? (
                <ShieldX size={32} className="text-kite-red" />
            ) : (
                <ShieldCheck size={32} className="text-kite-green" />
            )}

            <h2
                id="verification-title"
                className="text-xl font-medium mt-4"
            >
                {rejecting
                    ? "Reject Recruiter?"
                    : "Verify Recruiter?"
                }
            </h2>

            <p className="text-sm text-kite-secondary mt-3">
                {rejecting
                    ? `Reject the verification request from ${companyName}.`
                    : `Allow ${companyName} to publish jobs and manage applicants.`
                }
            </p>

            <form
                className="mt-5 space-y-4"

                onSubmit={event => {
                    if (rejecting) {
                        void handleSubmit(data =>
                            confirm(data.rejectionReason)
                        )(event);
                    } else {
                        event.preventDefault();
                        void confirm();
                    }
                }}
            >
                {rejecting && (
                    <div>
                        <label
                            htmlFor="rejectionReason"
                            className="block text-sm font-medium mb-2"
                        >
                            Rejection Reason *
                        </label>

                        <textarea
                            id="rejectionReason"
                            rows={4}
                            maxLength={500}
                            disabled={disabled}
                            placeholder="Explain why verification was unsuccessful..."
                            {...register("rejectionReason")}
                            className="w-full border border-kite-border
                                       rounded-md p-3 text-sm
                                       focus:outline-none
                                       focus:border-kite-blue"
                        />

                        {errors.rejectionReason && (
                            <p className="text-xs text-kite-red mt-2">
                                {errors.rejectionReason.message}
                            </p>
                        )}

                        <p className="text-xs text-kite-muted mt-2">
                            This reason will be visible to the recruiter.
                        </p>
                    </div>
                )}

                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        autoFocus
                        disabled={disabled}
                        onClick={onClose}
                        className="border border-kite-border
                                   rounded-md px-4 py-2 text-sm"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={disabled || !action}
                        className={`flex items-center gap-2
                                    rounded-md px-4 py-2 text-sm
                                    text-white disabled:opacity-50
                                    ${rejecting
                                        ? "bg-kite-red"
                                        : "bg-kite-green"
                                    }`}
                    >
                        {disabled && (
                            <LoaderCircle
                                size={16}
                                className="animate-spin"
                            />
                        )}

                        {disabled
                            ? "Updating..."
                            : rejecting
                                ? "Reject"
                                : "Approve"
                        }
                    </button>
                </div>
            </form>
        </dialog>
    );
}