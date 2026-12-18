

import {
    getClientVerification,
    getClientJobStats,
    getClientJobs
} from "../services/clientService";

import { useAuth } from "./useAuth";
import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    createJob,
    getClientJobDetails,
    closeJob
} from "../services/clientService";
export function useClientVerification() {

    const { user, isAuthenticated } = useAuth();

    return useQuery({

        queryKey: ["client", user?.id, "verification"],

        queryFn: ({ signal }) =>
            getClientVerification(signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT",

        staleTime: 0,

        refetchInterval: query => {

            const status =
                query.state.data?.clientProfile.verificationStatus;

            return status === "PENDING"
                ? 15000
                : false;

        },

        refetchIntervalInBackground: false

    });

}


export function useClientJobStats() {

    const { user, isAuthenticated } = useAuth();

    const verification = useClientVerification();

    return useQuery({

        queryKey: ["client", user?.id, "jobs", "stats"],

        queryFn: ({ signal }) =>
            getClientJobStats(signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT" &&
            verification.data?.clientProfile.verificationStatus
                === "VERIFIED",

        staleTime: 30000

    });

}


export function useClientJobs() {

    const { user, isAuthenticated } = useAuth();

    const verification = useClientVerification();

    return useQuery({

        queryKey: ["client", user?.id, "jobs", "list"],

        queryFn: ({ signal }) =>
            getClientJobs(signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT" &&
            verification.data?.clientProfile.verificationStatus
                === "VERIFIED",

        staleTime: 30000

    });

}

export function useCreateJob() {

    const queryClient = useQueryClient();

    const { user } = useAuth();

    return useMutation({

        mutationFn: createJob,

        retry: false,

        onSuccess: () => {

            void queryClient.invalidateQueries({

                queryKey: ["client", user?.id, "jobs"]

            });

        }

    });

}


export function useClientJobDetails(
    jobId: string
) {

    const { user, isAuthenticated } = useAuth();

    const verification = useClientVerification();

    return useQuery({

        queryKey: [
            "client",
            user?.id,
            "jobs",
            "details",
            jobId
        ],

        queryFn: ({ signal }) =>
            getClientJobDetails(jobId, signal),

        enabled:
            isAuthenticated &&
            user?.role === "CLIENT" &&
            Boolean(jobId) &&
            verification.data?.clientProfile.verificationStatus
                === "VERIFIED",

        staleTime: 0

    });

}


export function useCloseJob() {

    const queryClient = useQueryClient();

    const { user } = useAuth();

    return useMutation({

        mutationFn: closeJob,

        retry: false,

        onSuccess: () => {

            void queryClient.invalidateQueries({

                queryKey: ["client", user?.id, "jobs"]

            });

        }

    });

}
