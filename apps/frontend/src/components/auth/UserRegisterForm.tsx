
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import {
    UserRound,
    LoaderCircle
} from "lucide-react";

import {
    RegisterSchema,
    type RegisterFormData
} from "../../schemas/authSchema";

import { registerUser } from "../../services/authService";
import { getApiError } from "../../utils/getApiError";

import FormInput from "../common/FormInput";

export default function UserRegisterForm() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterFormData>({

        resolver: zodResolver(RegisterSchema),

        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        }

    });

    const registerMutation = useMutation({

        mutationFn: registerUser,

        onSuccess: (data) => {

            toast.success(data.message);

            navigate("/login", {
                replace: true
            });

        },

        onError: (error) => {

            toast.error(getApiError(error));

        }

    });

    function onSubmit(data: RegisterFormData) {

        if (registerMutation.isPending) return;

        registerMutation.mutate(data);

    }

    return (
        <div className="max-w-md mx-auto">

            {/* Form header */}

            <div className="text-center mb-8">

                <UserRound
                    size={40}
                    className="mx-auto text-kite-blue mb-4"
                />

                <h2 className="text-xl font-medium
                               text-kite-text">

                    Candidate registration

                </h2>

                <p className="text-sm text-kite-secondary mt-2">

                    Start your career journey with JobTrack AI

                </p>

            </div>

            {/* Registration form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
            >

                <FormInput
                    id="name"
                    label="Full name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    {...register("name")}
                    error={errors.name?.message}
                    disabled={registerMutation.isPending}
                />

                <FormInput
                    id="email"
                    label="Email address"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    {...register("email")}
                    error={errors.email?.message}
                    disabled={registerMutation.isPending}
                />

                <FormInput
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                    {...register("password")}
                    error={errors.password?.message}
                    disabled={registerMutation.isPending}
                />

                <FormInput
                    id="confirmPassword"
                    label="Confirm password"
                    type="password"
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    {...register("confirmPassword")}
                    error={errors.confirmPassword?.message}
                    disabled={registerMutation.isPending}
                />

                <button
                    type="submit"
                    disabled={registerMutation.isPending}
                    className="w-full bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white py-3 rounded-md
                               flex items-center justify-center
                               gap-2 transition-colors
                               cursor-pointer
                               disabled:opacity-60
                               disabled:cursor-not-allowed"
                >

                    {registerMutation.isPending ? (

                        <>
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />

                            Creating account...
                        </>

                    ) : (

                        "Create account"

                    )}

                </button>

            </form>

        </div>
    );
}
