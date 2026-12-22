import {useCelebrate} from "../../layouts/Celebration";

import { ArrowLeft } from "lucide-react";

import { Link, useNavigate } from "react-router";

import { toast } from "sonner";

import { useCreateJob } from "../../hooks/useClient";

import JobForm from "../../components/client/JobForm";

import type { CreateJobInput } from "../../types/client";

import { getApiError } from "../../utils/getApiError";


export default function CreateJob() {

    const celebrate = useCelebrate();
    const navigate = useNavigate();

    const createJobMutation = useCreateJob();


    async function handleCreateJob(
        data: CreateJobInput
    ) {

        try {

            const response =
                await createJobMutation.mutateAsync(data);

            if (response.job.status === "PUBLISHED") celebrate("published");
            else toast.success(response.message);

            navigate(
                `/client/jobs/${response.job.id}`,
                { replace: true }
            );

        } catch (error) {

            toast.error(getApiError(error));

        }

    }


    return (

        <div className="max-w-4xl mx-auto space-y-6">

            <Link

                to="/client/jobs"

                className="flex items-center gap-2
                           text-kite-blue text-sm"

            >

                <ArrowLeft size={17} />

                Back to My Jobs

            </Link>


            <div>

                <h1 className="text-2xl font-medium text-kite-text">

                    Post a New Job

                </h1>

                <p className="text-sm text-kite-secondary mt-2">

                    Create a new job opportunity for candidates.

                </p>

            </div>


            {createJobMutation.isError && (

                <div className="bg-red-50 border
                                border-red-200 rounded-md
                                p-4 text-sm text-kite-red">

                    {getApiError(createJobMutation.error)}

                    <p className="mt-2">

                        If the request timed out, check My Jobs
                        before publishing again.

                    </p>

                </div>

            )}


            <JobForm

                onSubmit={handleCreateJob}

                isPending={createJobMutation.isPending}

            />

        </div>

    );

}
