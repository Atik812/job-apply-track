import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import type {
    InputHTMLAttributes
} from "react";

interface FormInputProps
    extends InputHTMLAttributes<HTMLInputElement> {

    label: string;
    error?: string;

}

export default function FormInput({
    label,
    error,
    type = "text",
    id,
    ...props
}: FormInputProps) {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <div>

            <label
                htmlFor={id}
                className="block text-sm text-kite-text mb-2"
            >
                {label}
            </label>

            <div className="relative">

                <input
                    {...props}
                    id={id}
                    type={
                        isPassword && showPassword
                            ? "text"
                            : type
                    }
                    aria-invalid={!!error}
                    aria-describedby={
                        error ? `${id}-error` : undefined
                    }
                    className={`w-full border rounded-md
                        px-4 py-3 text-sm outline-none
                        focus:border-kite-blue
                        disabled:bg-kite-bg
                        ${isPassword ? "pr-12" : ""}
                        ${
                            error
                                ? "border-kite-red"
                                : "border-kite-border"
                        }`}
                />

                {isPassword && (

                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(prev => !prev)
                        }
                        aria-label={
                            showPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        className="absolute right-4 top-1/2
                                   -translate-y-1/2
                                   text-kite-muted cursor-pointer"
                    >

                        {showPassword
                            ? <EyeOff size={18} />
                            : <Eye size={18} />
                        }

                    </button>

                )}

            </div>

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