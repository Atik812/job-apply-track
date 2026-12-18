export const AUTH_UNAUTHORIZED_EVENT =
    "jobtrack:unauthorized";

export function emitUnauthorized(): void {

    window.dispatchEvent(
        new Event(AUTH_UNAUTHORIZED_EVENT)
    );

}