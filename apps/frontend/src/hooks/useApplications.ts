
import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getApplicationStats,
    getApplications,
    applyForJob,
    getApplicationDetails,
    withdrawApplication
} from "../services/applicationService";

import { useAuth } from "./useAuth";

import type {
    ApplicationFilters
} from "../types/application";


// 1. Application Statistics

export function useApplicationStats() {

    const { user, isAuthenticated } = useAuth();

    return useQuery({

        queryKey: [
            "applications",
            user?.id,
            "stats"
        ],

        queryFn: getApplicationStats,

        enabled:
            isAuthenticated &&
            user?.role === "USER",

        staleTime: 30000

    });

}


// 2. Application List

export function useApplications(
    filters: ApplicationFilters = {}
) {

    const { user, isAuthenticated } = useAuth();

    return useQuery({

        queryKey: [
            "applications",
            user?.id,
            "list",
            filters
        ],

        queryFn: () => getApplications(filters),

        enabled:
            isAuthenticated &&
            user?.role === "USER",

        staleTime: 30000,

        refetchInterval: query => {

            const applications =
                query.state.data?.applications ?? [];

            const hasProcessingApplications =
                applications.some(application =>

                    application.status === "APPLIED" ||
                    application.status === "PROCESSING"

                );

            return hasProcessingApplications
                ? 5000
                : false;

        },

        refetchIntervalInBackground: false

    });

}


// 3. Apply for Job

interface ApplyJobInput {

    jobId: string;

    resume: File;

    onProgress?: (progress: number) => void;

}


export function useApplyForJob() {

    const queryClient = useQueryClient();

    const { user } = useAuth();

    return useMutation({

        mutationFn: ({
            jobId,
            resume,
            onProgress
        }: ApplyJobInput) =>

            applyForJob(
                jobId,
                resume,
                onProgress
            ),

        retry: false,

        onSuccess: (_, variables) => {

            void queryClient.invalidateQueries({

                queryKey: [
                    "applications",
                    user?.id
                ]

            });

            void queryClient.invalidateQueries({

                queryKey: [
                    "jobs",
                    user?.id,
                    "details",
                    variables.jobId
                ]

            });

        }

    });

}


// 4. Individual Application Details

export function useApplicationDetails(
    applicationId: string
) {

    const { user, isAuthenticated } = useAuth();

    return useQuery({

        queryKey: [
            "applications",
            user?.id,
            "details",
            applicationId
        ],

        queryFn: ({ signal }) =>

            getApplicationDetails(
                applicationId,
                signal
            ),

        enabled:
            isAuthenticated &&
            user?.role === "USER" &&
            Boolean(applicationId),

        staleTime: 0,

        refetchInterval: query => {

            const status =
                query.state.data?.application.status;

            if (
                status === "APPLIED" ||
                status === "PROCESSING"
            ) {

                return 5000;

            }

            return false;

        },

        refetchIntervalInBackground: false

    });

}


// 5. Withdraw Application

export function useWithdrawApplication() {

    const queryClient = useQueryClient();

    const { user } = useAuth();

    return useMutation({

        mutationFn: withdrawApplication,

        retry: false,

        onSuccess: () => {

            void queryClient.invalidateQueries({

                queryKey: [
                    "applications",
                    user?.id
                ]

            });

            void queryClient.invalidateQueries({

                queryKey: [
                    "jobs",
                    user?.id
                ]

            });

        }

    });

}

