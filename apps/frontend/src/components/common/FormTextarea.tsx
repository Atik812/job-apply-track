import type { ComponentProps } from "react";

interface FormTextareaProps
    extends ComponentProps<"textarea"> {

    label: string;
    error?: string;

}

export default function FormTextarea({
    label,
    error,
    id,
    rows = 4,
    ...props
}: FormTextareaProps) {

    return (
        <div>

            <label
                htmlFor={id}
                className="block text-sm text-kite-text mb-2"
            >
                {label}
            </label>

            <textarea
                {...props}
                id={id}
                rows={rows}
                aria-invalid={!!error}
                aria-describedby={
                    error ? `${id}-error` : undefined
                }
                className={`w-full border rounded-md
                    px-4 py-3 text-sm outline-none
                    resize-y focus:border-kite-blue
                    disabled:bg-kite-bg
                    ${
                        error
                            ? "border-kite-red"
                            : "border-kite-border"
                    }`}
            />

            {error && (
                <p
                    id={`${id}-error`}
                    className="text-kite-red text-xs mt-2"
                >
                    {error}
                </p>
            )}

        </div>
    );
}