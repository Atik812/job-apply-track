
import { useEffect, useRef } from "react";

import {
    AlertTriangle,
    LoaderCircle
} from "lucide-react";


interface CloseJobDialogProps {

    open: boolean;

    jobTitle: string;

    isPending: boolean;

    onClose: () => void;

    onConfirm: () => void;

}


export default function CloseJobDialog({

    open,
    jobTitle,
    isPending,
    onClose,
    onConfirm

}: CloseJobDialogProps) {

    const dialogRef = useRef<HTMLDialogElement>(null);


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

            aria-labelledby="close-job-title"

            onCancel={event => {

                event.preventDefault();

                if (!isPending) onClose();

            }}

            className="fixed inset-0 m-auto
                       w-[calc(100%-2rem)] max-w-md
                       rounded-md border border-kite-border
                       bg-white p-6 backdrop:bg-black/40"

        >

            <AlertTriangle

                size={30}

                className="text-kite-orange"

            />


            <h2

                id="close-job-title"

                className="text-xl font-medium
                           text-kite-text mt-4"

            >

                Close Job?

            </h2>


            <p className="text-sm text-kite-secondary mt-3">

                Are you sure you want to close
                the job "{jobTitle}"?

            </p>


            <div className="bg-kite-bg rounded-md
                            p-4 mt-4 text-sm
                            text-kite-secondary space-y-2">

                <p>New applications will no longer be accepted.</p>

                <p>Existing applications will remain available.</p>

                <p>Reopening this job is not currently supported.</p>

            </div>


            <div className="flex justify-end gap-3 mt-6">

                <button

                    type="button"

                    autoFocus

                    disabled={isPending}

                    onClick={onClose}

                    className="border border-kite-border
                               rounded-md px-4 py-2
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
                               rounded-md px-4 py-2
                               text-sm cursor-pointer
                               disabled:opacity-50"

                >

                    {isPending && (

                        <LoaderCircle
                            size={16}
                            className="animate-spin"
                        />

                    )}

                    {isPending ? "Closing..." : "Close Job"}

                </button>

            </div>

        </dialog>

    );

}
