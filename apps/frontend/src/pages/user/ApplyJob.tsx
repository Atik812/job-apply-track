import {useCelebrate} from "../../layouts/Celebration";

import { useRef, useState } from "react";

import type { FormEvent } from "react";

import {
    ArrowLeft,
    Building2,
    CircleAlert,
    CircleCheck,
    LoaderCircle
} from "lucide-react";

import {
    Link,
    useParams
} from "react-router";

import { toast } from "sonner";

import axios from "axios";

import { useAuth } from "../../hooks/useAuth";

import { useJobDetails } from "../../hooks/useJobs";

import {
    useApplyForJob
} from "../../hooks/useApplications";

import ResumeUploader
    from "../../components/applications/ResumeUploader";

import ApplicationProgress
    from "../../components/applications/ApplicationProgress";

import ApplicationSuccess
    from "../../components/applications/ApplicationSuccess";

import ApplicationStatusBadge
    from "../../components/dashboard/ApplicationStatusBadge";

import PageLoader
    from "../../components/common/PageLoader";

import {
    validateResume
} from "../../utils/validateResume";

import {
    formatEnum
} from "../../utils/formatJob";

import {
    getApiError
} from "../../utils/getApiError";


export default function ApplyJob() {
    const { jobId } = useParams();
    const { user } = useAuth();
    return <ApplicationForm key={JSON.stringify([user?.id, jobId])} />;
}

function ApplicationForm() {

    const { jobId } = useParams();

    const { user } = useAuth();

    const jobQuery = useJobDetails(jobId ?? "");

    const celebrate = useCelebrate();
    const applyMutation = useApplyForJob();


    const [resume, setResume] =
        useState<File | null>(null);

    const [consent, setConsent] =
        useState(false);

    const [progress, setProgress] =
        useState<number | null>(null);

    const [submissionError, setSubmissionError] =
        useState<string | null>(null);

    const submittingRef = useRef(false);


    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        if (
            submittingRef.current ||
            applyMutation.isPending
        ) return;

        setSubmissionError(null);


        if (!jobId || !jobQuery.data) {

            toast.error("Invalid job.");

            return;

        }


        if (!resume) {

            toast.error("Please upload your resume.");

            return;

        }


        const validationError =
            validateResume(resume);

        if (validationError) {

            toast.error(validationError);

            return;

        }


        if (!consent) {

            toast.error(
                "Please confirm before submitting."
            );

            return;

        }


        const { job, hasApplied } =
            jobQuery.data;

        const deadlinePassed =
            job.deadline !== null &&
            new Date(job.deadline).getTime() <= Date.now();


        if (
            hasApplied ||
            job.status !== "PUBLISHED" ||
            deadlinePassed
        ) {

            toast.error(
                "This application is no longer available."
            );

            return;

        }


        submittingRef.current = true;

        setProgress(null);


        try {

            await applyMutation.mutateAsync({

                    jobId,

                    resume,

                    onProgress: setProgress

                });

            celebrate("submitted");

            setResume(null);

        } catch (error) {

            const uncertainResult =
                axios.isAxiosError(error) &&
                (
                    !error.response ||
                    error.response.status >= 500
                );


            const message = uncertainResult

                ? "We could not confirm your submission. " +
                  "Check your application history before trying again."

                : getApiError(error);


            setSubmissionError(message);

            toast.error(message);


            if (
                uncertainResult ||
                (
                    axios.isAxiosError(error) &&
                    error.response?.status === 409
                )
            ) {

                void jobQuery.refetch();

            }

        } finally {

            submittingRef.current = false;

        }

    }


    if (!jobId) {

        return (

            <p className="text-kite-red">

                Invalid job ID.

            </p>

        );

    }


    // Success must be checked before hasApplied,
    // because invalidation may update the job details.

    if (applyMutation.isSuccess && applyMutation.data) {

        return (

            <ApplicationSuccess

                result={applyMutation.data}

                jobTitle={
                    jobQuery.data?.job.title ??
                    "this position"
                }

                company={
                    jobQuery.data?.job.company ?? ""
                }

            />

        );

    }


    if (jobQuery.isPending) {

        return (

            <PageLoader

                message="Loading application..."

            />

        );

    }


    if (jobQuery.isError || !jobQuery.data) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <CircleAlert

                    size={40}

                    className="mx-auto
                               text-kite-red mb-4"

                />

                <h1 className="text-xl text-kite-text">

                    Unable to load application

                </h1>

                <p className="text-sm
                              text-kite-secondary mt-3">

                    {getApiError(jobQuery.error)}

                </p>

                <Link

                    to="/user/jobs"

                    className="inline-block mt-5
                               text-kite-blue text-sm"

                >

                    Back to Jobs

                </Link>

            </div>

        );

    }


    const {
        job,
        hasApplied,
        application
    } = jobQuery.data;


    const deadlinePassed =
        job.deadline !== null &&
        new Date(job.deadline).getTime() <= Date.now();


    if (hasApplied && !applyMutation.isPending) {

        return (

            <div className="max-w-xl mx-auto
                            bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <CircleCheck

                    size={45}

                    className="mx-auto
                               text-kite-green mb-4"

                />

                <h1 className="text-xl font-medium
                               text-kite-text">

                    Already Applied

                </h1>

                <p className="text-sm
                              text-kite-secondary mt-3">

                    You have already submitted an
                    application for {job.title}.

                </p>

                {application && (

                    <div className="mt-4">

                        <ApplicationStatusBadge

                            status={application.status}

                        />

                    </div>

                )}

                <Link

                    to="/user/dashboard"

                    className="inline-block mt-6
                               bg-kite-blue text-white
                               px-5 py-3 rounded-md
                               text-sm"

                >

                    View Dashboard

                </Link>

            </div>

        );

    }


    if (
        !applyMutation.isPending &&
        (
            job.status !== "PUBLISHED" ||
            deadlinePassed
        )
    ) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-8 text-center">

                <h1 className="text-xl text-kite-text">

                    Applications Closed

                </h1>

                <p className="text-sm
                              text-kite-secondary mt-3">

                    This job is no longer accepting
                    applications.

                </p>

                <Link

                    to="/user/jobs"

                    className="inline-block mt-5
                               text-kite-blue"

                >

                    Explore Other Jobs

                </Link>

            </div>

        );

    }


    return (

        <div className="max-w-3xl mx-auto space-y-6">

            <Link

                to={`/user/jobs/${job.id}`}

                className="inline-flex items-center
                           gap-2 text-kite-blue
                           text-sm"

            >

                <ArrowLeft size={17} />

                Back to Job Details

            </Link>


            {/* Job information */}

            <section className="bg-white border
                                border-kite-border
                                rounded-md p-6">

                <div className="flex items-start gap-4">

                    <div className="w-14 h-14
                                    shrink-0 rounded-md
                                    bg-kite-blue-light
                                    flex items-center
                                    justify-center">

                        <Building2

                            size={28}

                            className="text-kite-blue"

                        />

                    </div>


                    <div>

                        <h1 className="text-xl font-medium
                                       text-kite-text">

                            Apply for {job.title}

                        </h1>

                        <p className="text-sm
                                      text-kite-secondary mt-2">

                            {job.company}

                        </p>

                        <p className="text-xs
                                      text-kite-muted mt-2">

                            {job.location ?? "Location not specified"}

                            {" · "}

                            {formatEnum(job.employmentType)}

                            {" · "}

                            {formatEnum(job.workMode)}

                        </p>

                    </div>

                </div>

            </section>


            {/* Application form */}

            <form

                onSubmit={handleSubmit}

                className="bg-white border
                           border-kite-border
                           rounded-md p-5 sm:p-6
                           space-y-6"

            >

                <section className="space-y-4">

                    <h2 className="text-lg font-medium
                                   text-kite-text">

                        Candidate Information

                    </h2>


                    <div>

                        <label

                            htmlFor="candidate-name"

                            className="block text-sm
                                       text-kite-secondary mb-2"

                        >

                            Full Name

                        </label>

                        <input

                            id="candidate-name"

                            value={user?.name ?? ""}

                            readOnly

                            className="w-full bg-kite-bg
                                       border border-kite-border
                                       rounded-md px-3 py-3
                                       text-sm text-kite-text"

                        />

                    </div>


                    <div>

                        <label

                            htmlFor="candidate-email"

                            className="block text-sm
                                       text-kite-secondary mb-2"

                        >

                            Email Address

                        </label>

                        <input

                            id="candidate-email"

                            type="email"

                            value={user?.email ?? ""}

                            readOnly

                            className="w-full bg-kite-bg
                                       border border-kite-border
                                       rounded-md px-3 py-3
                                       text-sm text-kite-text"

                        />

                    </div>

                </section>


                <section className="border-t
                                    border-kite-border
                                    pt-6 space-y-4">

                    <h2 className="text-lg font-medium
                                   text-kite-text">

                        Upload Resume

                    </h2>

                    <p className="text-sm text-kite-secondary">

                        Upload an updated resume containing
                        your relevant skills, education,
                        projects and experience.

                    </p>

                    <ResumeUploader

                        file={resume}

                        onChange={setResume}

                        disabled={applyMutation.isPending}

                    />

                </section>


                <label className="flex items-start
                                  gap-3 cursor-pointer">

                    <input

                        type="checkbox"

                        checked={consent}

                        disabled={applyMutation.isPending}

                        onChange={event =>
                            setConsent(event.target.checked)
                        }

                        className="mt-1 accent-kite-blue"

                    />

                    <span className="text-sm
                                     text-kite-secondary
                                     leading-relaxed">

                        I agree to share my resume with
                        the recruiter and allow Groq and, if needed, Cloudflare Workers AI
                        to process the resume text for this application.

                    </span>

                </label>


                {submissionError && (

                    <div

                        role="alert"

                        className="flex items-start gap-3
                                   bg-red-50 text-kite-red
                                   rounded-md p-4 text-sm"

                    >

                        <CircleAlert

                            size={20}

                            className="shrink-0"

                        />

                        {submissionError}

                    </div>

                )}


                {applyMutation.isPending && (

                    <ApplicationProgress

                        progress={progress}

                    />

                )}


                <button

                    type="submit"

                    disabled={

                        !resume ||

                        !consent ||

                        applyMutation.isPending ||

                        jobQuery.isFetching

                    }

                    className="w-full flex items-center
                               justify-center gap-2
                               bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white rounded-md
                               py-3 text-sm font-medium
                               cursor-pointer
                               disabled:opacity-50
                               disabled:cursor-not-allowed"

                >

                    {applyMutation.isPending ? (

                        <>

                            <LoaderCircle

                                size={19}

                                className="animate-spin"

                            />

                            Submitting Application...

                        </>

                    ) : (

                        "Submit Application"

                    )}

                </button>

            </form>

        </div>

    );

}
