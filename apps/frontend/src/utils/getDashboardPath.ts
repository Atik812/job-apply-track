import type { Role } from "../types/auth";

export function getDashboardPath(role: Role): string {

    switch (role) {

        case "USER":
            return "/user/dashboard";

        case "CLIENT":
            return "/client/dashboard";

        case "ADMIN":
            return "/admin/dashboard";

        default:
            return "/";

    }

}