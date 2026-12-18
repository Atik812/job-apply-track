import axios from "axios";
import type { ApiError } from "../types/auth";

export function getApiError(error: unknown): string {

    if (axios.isAxiosError<ApiError>(error)) {

        if (!error.response) {
            return "Unable to connect to the server";
        }

        const message = error.response.data?.message;

        if (typeof message === "string") {
            return message;
        }

        return "Request failed. Please try again.";

    }

    return "Something went wrong. Please try again.";

}