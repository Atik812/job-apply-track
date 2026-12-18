
export function getTokenExpiry(
    token: string
): number | null {

    try {

        const parts = token.split(".");

        if (parts.length !== 3) {
            return null;
        }

        const payload = parts[1];

        if (!payload) {
            return null;
        }

        // Convert Base64URL into standard Base64

        const base64 = payload
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const padded = base64.padEnd(
            Math.ceil(base64.length / 4) * 4,
            "="
        );

        const decoded = JSON.parse(
            atob(padded)
        );

        if (
            typeof decoded?.exp !== "number" ||
            !Number.isFinite(decoded.exp) ||
            decoded.exp <= 0
        ) {
            return null;
        }

        const expiry = decoded.exp * 1000;

        return Number.isFinite(expiry)
            ? expiry
            : null;

    } catch {

        return null;

    }

}


export function getRemainingSessionTime(
    token: string,
    now: number = Date.now()
): number {

    const expiry = getTokenExpiry(token);

    if (expiry === null) {
        return 0;
    }

    return Math.max(0, expiry - now);

}


export function isTokenExpired(
    token: string,
    now: number = Date.now()
): boolean {

    return getRemainingSessionTime(token, now) === 0;

}
