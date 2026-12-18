
import { useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { useAuth } from "../../hooks/useAuth";

import {
    Briefcase,
    Eye,
    EyeOff,
    LoaderCircle
} from "lucide-react";

import {
    LoginSchema,
    type LoginFormData
} from "../../schemas/authSchema";

import { login } from "../../services/authService";
import { getApiError } from "../../utils/getApiError";

export default function Login() {

    // Global authentication state
    const { login: setAuth } = useAuth();

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginFormData>({

        resolver: zodResolver(LoginSchema),

        defaultValues: {
            email: "",
            password: ""
        }

    });

    const loginMutation = useMutation({

        mutationFn: login,

        onSuccess: (data) => {

            // Store user and JWT in AuthContext
            setAuth(data);

            toast.success(data.message);

            console.log("Logged in as:", data.user.role);

        },

        onError: (error) => {

            toast.error(getApiError(error));

        }

    });

    function onSubmit(data: LoginFormData) {

        if (loginMutation.isPending) return;

        loginMutation.mutate(data);

    }

    return (
        <section className="min-h-[80vh] bg-kite-bg
                            flex items-center justify-center
                            px-4 py-12">

            <div className="w-full max-w-md bg-white
                            border border-kite-border
                            rounded-md p-6 sm:p-8">

                {/* Header */}

                <div className="text-center mb-8">

                    <Briefcase
                        size={42}
                        className="mx-auto text-kite-blue mb-4"
                    />

                    <h1 className="text-2xl font-medium
                                   text-kite-text">

                        Login to JobTrack AI

                    </h1>

                    <p className="text-kite-secondary
                                  text-sm mt-2">

                        Welcome back to your account

                    </p>

                </div>

                {/* Login form */}

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                >

                    {/* Email */}

                    <div>

                        <label
                            htmlFor="email"
                            className="block text-sm
                                       text-kite-text mb-2"
                        >
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Enter your email"
                            {...register("email")}
                            aria-invalid={!!errors.email}
                            className={`w-full border rounded-md
                                px-4 py-3 text-sm outline-none
                                focus:border-kite-blue
                                ${
                                    errors.email
                                        ? "border-kite-red"
                                        : "border-kite-border"
                                }`}
                        />

                        {errors.email && (

                            <p className="text-kite-red
                                          text-xs mt-2">

                                {errors.email.message}

                            </p>

                        )}

                    </div>

                    {/* Password */}

                    <div>

                        <label
                            htmlFor="password"
                            className="block text-sm
                                       text-kite-text mb-2"
                        >
                            Password
                        </label>

                        <div className="relative">

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                {...register("password")}
                                aria-invalid={!!errors.password}
                                className={`w-full border rounded-md
                                    px-4 py-3 pr-12 text-sm
                                    outline-none focus:border-kite-blue
                                    ${
                                        errors.password
                                            ? "border-kite-red"
                                            : "border-kite-border"
                                    }`}
                            />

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
                                className="absolute right-4
                                           top-1/2 -translate-y-1/2
                                           text-kite-muted
                                           cursor-pointer"
                            >

                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }

                            </button>

                        </div>

                        {errors.password && (

                            <p className="text-kite-red
                                          text-xs mt-2">

                                {errors.password.message}

                            </p>

                        )}

                    </div>

                    {/* Submit button */}

                    <button
                        type="submit"
                        disabled={loginMutation.isPending}
                        className="w-full bg-kite-blue
                                   hover:bg-kite-blue-hover
                                   text-white py-3 rounded-md
                                   flex items-center justify-center
                                   gap-2 transition-colors
                                   cursor-pointer
                                   disabled:opacity-60
                                   disabled:cursor-not-allowed"
                    >

                        {loginMutation.isPending ? (

                            <>
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin"
                                />

                                Logging in...
                            </>

                        ) : (

                            "Login"

                        )}

                    </button>

                </form>

                {/* Registration link */}

                <div className="border-t border-kite-border
                                mt-8 pt-6 text-center">

                    <p className="text-sm text-kite-secondary">

                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="text-kite-blue
                                       hover:underline"
                        >
                            Create an account
                        </Link>

                    </p>

                </div>

            </div>

        </section>
    );
}

