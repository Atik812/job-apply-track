import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    getRecruiters,
    getPendingRecruiters,
    getRecruiterDetails,
    verifyRecruiter,
    rejectRecruiter
} from "../services/adminService";

import { useAuth } from "./useAuth";

export function useRecruiters() {
    const { user, isAuthenticated } = useAuth();

    return useQuery({
        queryKey: ["admin", user?.id, "clients", "list"],

        queryFn: ({ signal }) =>
            getRecruiters(signal),

        enabled:
            isAuthenticated &&
            user?.role === "ADMIN",

        staleTime: 10000,

        refetchInterval: 30000,

        refetchIntervalInBackground: false
    });
}

export function usePendingRecruiters() {
    const { user, isAuthenticated } = useAuth();

    return useQuery({
        queryKey: ["admin", user?.id, "clients", "pending"],

        queryFn: ({ signal }) =>
            getPendingRecruiters(signal),

        enabled:
            isAuthenticated &&
            user?.role === "ADMIN",

        staleTime: 10000,

        refetchInterval: 30000,

        refetchIntervalInBackground: false
    });
}

export function useRecruiterDetails(clientId: string) {
    const { user, isAuthenticated } = useAuth();

    return useQuery({
        queryKey: [
            "admin",
            user?.id,
            "clients",
            "details",
            clientId
        ],

        queryFn: ({ signal }) =>
            getRecruiterDetails(clientId, signal),

        enabled:
            isAuthenticated &&
            user?.role === "ADMIN" &&
            Boolean(clientId),

        staleTime: 0
    });
}

export function useVerifyRecruiter() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: verifyRecruiter,

        retry: false,

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: ["admin", user?.id, "clients"]
            });
        }
    });
}

export function useRejectRecruiter() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: rejectRecruiter,

        retry: false,

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: ["admin", user?.id, "clients"]
            });
        }
    });
}