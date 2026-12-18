
import type { Role } from "../types/auth";

import { getDashboardPath } from "./getDashboardPath";


interface RedirectLocation {

    pathname?: string;
    search?: string;
    hash?: string;

}


export function getLoginRedirect(
    role: Role,
    from?: RedirectLocation
): string {

    const dashboardPath = getDashboardPath(role);

    const pathname = from?.pathname;

    if (!pathname) {

        return dashboardPath;

    }

    const allowedPrefix = `/${role.toLowerCase()}/`;

    const isSafePath =
        pathname.startsWith(allowedPrefix) &&
        !pathname.includes("\\") &&
        !pathname.includes("%") &&
        !pathname.split("/").some(
            segment => segment === "." || segment === ".."
        ) &&
        !/[?#]/.test(pathname);

    if (isSafePath) {

        const search = from?.search ?? "";
        const hash = from?.hash ?? "";

        if (
            (search && !search.startsWith("?")) ||
            (hash && !hash.startsWith("#"))
        ) {
            return dashboardPath;
        }

        return `${pathname}${search}${hash}`;

    }

    return dashboardPath;

}
