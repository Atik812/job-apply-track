
import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getApplicants,
    getApplicantStats,
    getApplicantDetails,
    updateApplicantStatus
} from "../services/applicantService";

import { useAuth } from "./useAuth";

import { useClientVerification } from "./useClient";

import type {
    ApplicantFilters
} from "../types/applicant";


export function useApplicants(

    jobId: string,

    filters: ApplicantFilters = {}

) {

    const { user, isAuthenticated } = useAuth();

    const verification = useClientVerification();

    return useQuery({

        queryKey: [
            "applicants",
            user?.id,
            "list",
            jobId,
            filters
        ],

        queryFn: ({ signal }) =>
            getApplicants(jobId, filters, signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT" &&
            Boolean(jobId) &&
            verification.data?.clientProfile?.verificationStatus
                === "VERIFIED",

        staleTime: 10000,

        refetchInterval: query => {

            const applications =
                query.state.data?.applications ?? [];

            return applications.some(application =>

                application.status === "APPLIED" ||
                application.status === "PROCESSING"

            ) ? 5000 : false;

        },

        refetchIntervalInBackground: false

    });

}


export function useApplicantStats(jobId: string) {

    const { user, isAuthenticated } = useAuth();

    const verification = useClientVerification();

    return useQuery({

        queryKey: [
            "applicants",
            user?.id,
            "stats",
            jobId
        ],

        queryFn: ({ signal }) =>
            getApplicantStats(jobId, signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT" &&
            Boolean(jobId) &&
            verification.data?.clientProfile?.verificationStatus
                === "VERIFIED",

        staleTime: 10000,

        refetchInterval: query => {

            const counts =
                query.state.data?.statistics?.statusCounts;

            return counts &&
                (counts.APPLIED > 0 || counts.PROCESSING > 0)

                ? 5000
                : false;

        },

        refetchIntervalInBackground: false

    });

}


export function useApplicantDetails(applicationId: string) {

    const { user, isAuthenticated } = useAuth();

    const verification = useClientVerification();

    return useQuery({

        queryKey: [
            "applicants",
            user?.id,
            "details",
            applicationId
        ],

        queryFn: ({ signal }) =>
            getApplicantDetails(applicationId, signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT" &&
            Boolean(applicationId) &&
            verification.data?.clientProfile?.verificationStatus
                === "VERIFIED",

        staleTime: 0,

        refetchInterval: query => {

            const status =
                query.state.data?.application.status;

            return status === "APPLIED" ||
                   status === "PROCESSING"

                ? 5000
                : false;

        },

        refetchIntervalInBackground: false

    });

}


export function useUpdateApplicantStatus() {

    const queryClient = useQueryClient();

    const { user } = useAuth();

    return useMutation({

        mutationFn: updateApplicantStatus,

        retry: false,

        onSuccess: () => {

            void queryClient.invalidateQueries({

                queryKey: ["applicants", user?.id]

            });

            void queryClient.invalidateQueries({

                queryKey: ["client", user?.id, "jobs"]

            });

        }

    });

}
