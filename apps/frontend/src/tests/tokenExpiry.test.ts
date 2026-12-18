
import {
    describe,
    expect,
    test
} from "bun:test";

import {
    getTokenExpiry,
    getRemainingSessionTime,
    isTokenExpired
} from "../utils/tokenExpiry";


// Creates unsigned sample tokens for testing.
// These are not valid authentication credentials.

function createTestToken(payload: object): string {

    const header = btoa(
        JSON.stringify({
            alg: "HS256",
            typ: "JWT"
        })
    );

    const body = btoa(
        JSON.stringify(payload)
    )
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

    return `${header}.${body}.test-signature`;

}


const NOW = 1800000000000;


describe("JWT expiration utilities", () => {

    test("reads token expiration", () => {

        const token = createTestToken({
            exp: NOW / 1000 + 3600
        });

        expect(
            getTokenExpiry(token)
        ).toBe(NOW + 3600000);

    });


    test("calculates remaining session time", () => {

        const token = createTestToken({
            exp: NOW / 1000 + 60
        });

        expect(
            getRemainingSessionTime(token, NOW)
        ).toBe(60000);

    });


    test("identifies active token", () => {

        const token = createTestToken({
            exp: NOW / 1000 + 60
        });

        expect(
            isTokenExpired(token, NOW)
        ).toBe(false);

    });


    test("identifies expired token", () => {

        const token = createTestToken({
            exp: NOW / 1000 - 60
        });

        expect(
            isTokenExpired(token, NOW)
        ).toBe(true);

    });


    test("handles exact expiration time", () => {

        const token = createTestToken({
            exp: NOW / 1000
        });

        expect(
            isTokenExpired(token, NOW)
        ).toBe(true);

    });


    test("handles malformed token", () => {

        expect(
            getTokenExpiry("invalid-token")
        ).toBeNull();

    });


    test("handles missing expiration", () => {

        const token = createTestToken({
            role: "USER"
        });

        expect(
            getTokenExpiry(token)
        ).toBeNull();

    });


    test("rejects nonnumeric expiration", () => {

        const token = createTestToken({
            exp: "invalid"
        });

        expect(
            getTokenExpiry(token)
        ).toBeNull();

    });


    test("handles invalid payload", () => {

        expect(
            getTokenExpiry("header.!!!.signature")
        ).toBeNull();

    });


    test("never returns negative remaining time", () => {

        const token = createTestToken({
            exp: NOW / 1000 - 100
        });

        expect(
            getRemainingSessionTime(token, NOW)
        ).toBe(0);

    });


    test("treats malformed tokens as expired", () => {

        expect(
            isTokenExpired("invalid-token", NOW)
        ).toBe(true);

    });

});
