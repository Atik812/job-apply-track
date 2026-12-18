
import { useQuery } from "@tanstack/react-query";

import {
    getJobs,
    getJobDetails
} from "../services/jobService";

import { useAuth } from "./useAuth";

import type { JobFilters } from "../types/job";


export function useJobs(
    filters: JobFilters = {}
) {

    const { user, isAuthenticated } = useAuth();

    return useQuery({

        queryKey: [
            "jobs",
            user?.id,
            "list",
            filters
        ],

        queryFn: ({ signal }) =>
            getJobs(filters, signal),

        enabled:
            isAuthenticated &&
            user?.role === "USER",

        staleTime: 30000

    });

}


export function useJobDetails(jobId: string) {

    const { user, isAuthenticated } = useAuth();

    return useQuery({

        queryKey: [
            "jobs",
            user?.id,
            "details",
            jobId
        ],

        queryFn: ({ signal }) =>
            getJobDetails(jobId, signal),

        enabled:
            isAuthenticated &&
            user?.role === "USER" &&
            Boolean(jobId),

        staleTime: 0

    });

}
