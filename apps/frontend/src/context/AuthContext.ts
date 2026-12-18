import { createContext } from "react";

import type {
    AuthUser,
    LoginResponse
} from "../types/auth";

export interface AuthContextType {

    user: AuthUser | null;

    token: string | null;

    isAuthenticated: boolean;

    isLoading: boolean;

    sessionError: string | null;

    login: (data: LoginResponse) => void;

    logout: () => void;

}

export const AuthContext =
    createContext<AuthContextType | undefined>(undefined);