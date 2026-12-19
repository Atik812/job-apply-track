
import axios from "axios";

import {
    getToken,
    removeToken
} from "../utils/tokenStorage";

import {
    emitUnauthorized
} from "../utils/authEvents";


export const api = axios.create({
    baseURL:
        process.env.BUN_PUBLIC_API_URL ||
        "http://localhost:4000/api/v1",

    timeout: 15000
});


// Public authentication endpoints

function isPublicAuthEndpoint(url?: string): boolean {

    const path = url?.split("?")[0];

    return (
        path === "/auth/login" ||
        path === "/auth/register/user" ||
        path === "/auth/register/client"
    );

}


// Request interceptor

api.interceptors.request.use(

    (config) => {

        const token = getToken();

        if (
            token &&
            !isPublicAuthEndpoint(config.url) &&
            !config.headers.has("Authorization")
        ) {

            config.headers.set(
                "Authorization",
                `Bearer ${token}`
            );

        }

        return config;

    },

    (error) => {

        return Promise.reject(error);

    }

);


// Response interceptor

api.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        if (
            axios.isAxiosError(error) &&
            error.response?.status === 401 &&
            !isPublicAuthEndpoint(error.config?.url)
        ) {

            const currentToken = getToken();

            const requestAuthorization =
                error.config?.headers.get("Authorization");

            if (
                currentToken &&
                requestAuthorization ===
                    `Bearer ${currentToken}`
            ) {

                removeToken();

                emitUnauthorized();

            }

        }

        return Promise.reject(error);

    }

);
