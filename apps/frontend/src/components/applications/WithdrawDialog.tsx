
import { useEffect, useRef } from "react";

import {

    TriangleAlert,

    LoaderCircle

} from "lucide-react";


interface WithdrawDialogProps {

    open: boolean;

    jobTitle: string;

    isPending: boolean;

    onClose: () => void;

    onConfirm: () => void;

}


export default function WithdrawDialog({

    open,

    jobTitle,

    isPending,

    onClose,

    onConfirm

}: WithdrawDialogProps) {

    const dialogRef =
        useRef<HTMLDialogElement>(null);


    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) {

            dialog.showModal();

        } else if (!open && dialog.open) {

            dialog.close();

        }

    }, [open]);


    return (

        <dialog

            ref={dialogRef}

            aria-labelledby="withdraw-title"

            onCancel={event => {

                event.preventDefault();

                if (!isPending) {

                    onClose();

                }

            }}

            className="fixed inset-0 m-auto
                       w-[calc(100%-2rem)]
                       max-w-md bg-white
                       border border-kite-border
                       rounded-lg p-6
                       shadow-xl
                       backdrop:bg-black/40"

        >

            <TriangleAlert

                size={35}

                className="text-kite-red mb-4"

            />


            <h2

                id="withdraw-title"

                className="text-xl font-medium
                           text-kite-text"

            >

                Withdraw Application?

            </h2>


            <p className="text-sm
                          text-kite-secondary mt-3">

                Are you sure you want to withdraw
                your application for {jobTitle}?

            </p>


            <p className="text-sm text-kite-secondary
                          bg-kite-bg rounded-md p-4 mt-4">

                You will no longer be considered
                for this position. You cannot reapply
                to this job after withdrawing.

            </p>


            <div className="flex flex-wrap
                            justify-end gap-3 mt-6">

                <button

                    type="button"

                    autoFocus

                    disabled={isPending}

                    onClick={onClose}

                    className="border border-kite-border
                               text-kite-secondary
                               px-4 py-2 rounded-md
                               text-sm cursor-pointer
                               disabled:opacity-50"

                >

                    Cancel

                </button>


                <button

                    type="button"

                    disabled={isPending}

                    onClick={onConfirm}

                    className="flex items-center gap-2
                               bg-kite-red text-white
                               px-4 py-2 rounded-md
                               text-sm cursor-pointer
                               disabled:opacity-50"

                >

                    {isPending && (

                        <LoaderCircle

                            size={17}

                            className="animate-spin"

                        />

                    )}

                    {isPending

                        ? "Withdrawing..."

                        : "Withdraw Application"}

                </button>

            </div>

        </dialog>

    );

}
