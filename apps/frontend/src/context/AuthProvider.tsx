
import {
    useEffect,
    useState,
    useCallback
} from "react";

import type { ReactNode } from "react";

import { useQueryClient } from "@tanstack/react-query";

import { toast } from "sonner";

import axios from "axios";

import { AuthContext } from "./AuthContext";

import type {
    AuthUser,
    LoginResponse
} from "../types/auth";

import {
    saveToken,
    getToken,
    removeToken
} from "../utils/tokenStorage";

import {
    AUTH_UNAUTHORIZED_EVENT
} from "../utils/authEvents";

import {
    getCurrentUser
} from "../services/authService";

import {
    isTokenExpired,
    getRemainingSessionTime
} from "../utils/tokenExpiry";


interface AuthProviderProps {
    children: ReactNode;
}


export default function AuthProvider({
    children
}: AuthProviderProps) {

    const queryClient = useQueryClient();

    const [user, setUser] =
        useState<AuthUser | null>(null);

    const [token, setToken] =
        useState<string | null>(null);

    const [isLoading, setIsLoading] =
        useState(true);

    const [sessionError, setSessionError] =
        useState<string | null>(null);

    const isAuthenticated =
        user !== null && token !== null;


    // Logout

    const logout = useCallback(() => {

        removeToken();

        queryClient.clear();

        setUser(null);

        setToken(null);

        setSessionError(null);

        setIsLoading(false);

    }, [queryClient]);


    // Handle expired or invalid sessions

    const expireSession = useCallback(() => {

        logout();

        toast.error(
            "Your session has expired or is invalid. Please log in again.",
            {
                id: "session-expired"
            }
        );

    }, [logout]);


    // Login

    function login(data: LoginResponse) {

        if (isTokenExpired(data.token)) {

            expireSession();

            return;

        }

        queryClient.clear();

        saveToken(data.token);

        setUser(data.user);

        setToken(data.token);

        setSessionError(null);

        setIsLoading(false);

    }


    // Listen for unauthorized API responses

    useEffect(() => {

        function handleUnauthorized() {

            expireSession();

        }

        window.addEventListener(
            AUTH_UNAUTHORIZED_EVENT,
            handleUnauthorized
        );

        return () => {

            window.removeEventListener(
                AUTH_UNAUTHORIZED_EVENT,
                handleUnauthorized
            );

        };

    }, [expireSession]);


    // Restore session on page refresh

    useEffect(() => {

        let cancelled = false;

        async function restoreSession() {

            const storedToken = getToken();

            if (!storedToken) {

                setIsLoading(false);

                return;

            }


            // Check expiration before calling backend

            if (isTokenExpired(storedToken)) {

                expireSession();

                return;

            }


            try {

                const data =
                    await getCurrentUser(storedToken);

                if (
                    cancelled ||
                    getToken() !== storedToken
                ) return;


                // Token may expire during the request

                if (isTokenExpired(storedToken)) {

                    expireSession();

                    return;

                }


                const currentUser: AuthUser = {

                    id: data.user.id,

                    name: data.user.name,

                    email: data.user.email,

                    role: data.user.role,

                    verificationStatus:
                        data.user.verificationStatus ??
                        data.user.clientProfile
                            ?.verificationStatus ??
                        null

                };

                setUser(currentUser);

                setToken(storedToken);

                setSessionError(null);

            } catch (error) {

                if (
                    cancelled ||
                    getToken() !== storedToken
                ) return;

                if (
                    axios.isAxiosError(error) &&
                    error.response?.status === 401
                ) {

                    expireSession();

                } else {

                    setSessionError(
                        "Unable to restore session. Refresh to retry."
                    );

                    setUser(null);

                    setToken(null);

                }

            } finally {

                if (!cancelled) {

                    setIsLoading(false);

                }

            }

        }

        void restoreSession();

        return () => {

            cancelled = true;

        };

    }, [expireSession]);


    // Automatic session expiration

    useEffect(() => {

        if (!token) {
            return;
        }

        let timeoutId: number | undefined;


        function checkSession() {

            if (!token || getToken() !== token) {
                return;
            }

            if (timeoutId !== undefined) {
                window.clearTimeout(timeoutId);
            }

            const remainingTime =
                getRemainingSessionTime(token);

            if (remainingTime <= 0) {

                expireSession();

                return;

            }

            timeoutId = window.setTimeout(
                checkSession,
                Math.min(
                    remainingTime,
                    2147483647
                )
            );

        }


        // Check when returning to the browser tab

        function handleVisibilityChange() {

            if (
                document.visibilityState === "visible"
            ) {

                checkSession();

            }

        }


        checkSession();

        window.addEventListener(
            "focus",
            checkSession
        );

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );


        // Cleanup

        return () => {

            if (timeoutId !== undefined) {

                window.clearTimeout(timeoutId);

            }

            window.removeEventListener(
                "focus",
                checkSession
            );

            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );

        };

    }, [token, expireSession]);


    return (

        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated,
                isLoading,
                sessionError,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

