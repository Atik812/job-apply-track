
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import {
    Building2,
    LoaderCircle,
    Info
} from "lucide-react";

import {
    ClientRegisterSchema,
    type ClientRegisterFormData
} from "../../schemas/authSchema";

import { registerClient } from "../../services/authService";
import { getApiError } from "../../utils/getApiError";

import FormInput from "../common/FormInput";
import FormTextarea from "../common/FormTextarea";

export default function ClientRegisterForm() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm<ClientRegisterFormData>({

        resolver: zodResolver(ClientRegisterSchema),

        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            companyName: "",
            companyEmail: "",
            companyWebsite: "",
            designation: "",
            companyDescription: ""
        }

    });

    const companyDescription =
        watch("companyDescription") ?? "";

    const registerMutation = useMutation({

        mutationFn: registerClient,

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

    function onSubmit(data: ClientRegisterFormData) {

        if (registerMutation.isPending) return;

        registerMutation.mutate(data);

    }

    return (
        <div>

            {/* Form header */}

            <div className="text-center mb-8">

                <Building2
                    size={40}
                    className="mx-auto text-kite-blue mb-4"
                />

                <h2 className="text-xl font-medium
                               text-kite-text">

                    Recruiter registration

                </h2>

                <p className="text-sm text-kite-secondary mt-2">

                    Create your employer account

                </p>

            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
                noValidate
            >

                {/* Personal information */}

                <div>

                    <h3 className="text-base font-medium
                                   text-kite-text mb-5">

                        Personal information

                    </h3>

                    <div className="grid grid-cols-1
                                    sm:grid-cols-2 gap-5">

                        <FormInput
                            id="name"
                            label="Full name"
                            placeholder="Enter your name"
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
                            placeholder="Re-enter password"
                            autoComplete="new-password"
                            {...register("confirmPassword")}
                            error={errors.confirmPassword?.message}
                            disabled={registerMutation.isPending}
                        />

                    </div>

                </div>

                {/* Company information */}

                <div className="border-t border-kite-border pt-6">

                    <h3 className="text-base font-medium
                                   text-kite-text mb-5">

                        Company information

                    </h3>

                    <div className="grid grid-cols-1
                                    sm:grid-cols-2 gap-5">

                        <FormInput
                            id="companyName"
                            label="Company name"
                            placeholder="Enter company name"
                            autoComplete="organization"
                            {...register("companyName")}
                            error={errors.companyName?.message}
                            disabled={registerMutation.isPending}
                        />

                        <FormInput
                            id="companyEmail"
                            label="Company email"
                            type="email"
                            placeholder="hr@company.com"
                            {...register("companyEmail")}
                            error={errors.companyEmail?.message}
                            disabled={registerMutation.isPending}
                        />

                        <FormInput
                            id="companyWebsite"
                            label="Company website (optional)"
                            type="url"
                            placeholder="https://company.com"
                            {...register("companyWebsite")}
                            error={errors.companyWebsite?.message}
                            disabled={registerMutation.isPending}
                        />

                        <FormInput
                            id="designation"
                            label="Designation"
                            placeholder="HR Manager"
                            autoComplete="organization-title"
                            {...register("designation")}
                            error={errors.designation?.message}
                            disabled={registerMutation.isPending}
                        />

                    </div>

                    <div className="mt-5">

                        <FormTextarea
                            id="companyDescription"
                            label="Company description (optional)"
                            placeholder="Tell us about your company"
                            rows={4}
                            maxLength={2000}
                            {...register("companyDescription")}
                            error={errors.companyDescription?.message}
                            disabled={registerMutation.isPending}
                        />

                        <p className="text-xs text-kite-muted
                                      text-right mt-1">

                            {companyDescription.length}/2000

                        </p>

                    </div>

                </div>

                {/* Verification information */}

                <div className="flex items-start gap-3
                                bg-kite-blue-light
                                border border-kite-border
                                rounded-md p-4">

                    <Info
                        size={20}
                        className="text-kite-blue shrink-0"
                    />

                    <div>

                        <p className="text-sm font-medium
                                      text-kite-text">

                            Account verification required

                        </p>

                        <p className="text-sm text-kite-secondary
                                      mt-1 leading-relaxed">

                            Your recruiter account must be verified
                            by an administrator before you can
                            publish jobs and manage applications.

                        </p>

                    </div>

                </div>

                {/* Submit button */}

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

                            Creating recruiter account...
                        </>

                    ) : (

                        "Register as recruiter"

                    )}

                </button>

            </form>

        </div>
    );
}
