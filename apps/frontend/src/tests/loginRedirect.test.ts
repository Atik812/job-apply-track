
import {
    describe,
    expect,
    test
} from "bun:test";

import {
    getLoginRedirect
} from "../utils/getLoginRedirect";


describe("Login redirect", () => {

    test("redirects USER to candidate dashboard", () => {

        expect(
            getLoginRedirect("USER")
        ).toBe("/user/dashboard");

    });


    test("redirects CLIENT to recruiter dashboard", () => {

        expect(
            getLoginRedirect("CLIENT")
        ).toBe("/client/dashboard");

    });


    test("redirects ADMIN to admin dashboard", () => {

        expect(
            getLoginRedirect("ADMIN")
        ).toBe("/admin/dashboard");

    });


    test("preserves an allowed USER route", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/user/jobs"
            })
        ).toBe("/user/jobs");

    });


    test("preserves search parameters", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/user/jobs",
                search: "?page=2"
            })
        ).toBe("/user/jobs?page=2");

    });


    test("preserves URL hash", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/user/jobs",
                hash: "#details"
            })
        ).toBe("/user/jobs#details");

    });


    test("prevents cross-role redirects", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/admin/dashboard"
            })
        ).toBe("/user/dashboard");

    });


    test("prevents external redirects", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "https://example.com"
            })
        ).toBe("/user/dashboard");

    });


    test("prevents protocol-relative redirects", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "//example.com"
            })
        ).toBe("/user/dashboard");

    });


    test("prevents path traversal", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/user/../admin/dashboard"
            })
        ).toBe("/user/dashboard");

    });


    test("prevents encoded path traversal", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/user/%2e%2e/admin/dashboard"
            })
        ).toBe("/user/dashboard");

    });


    test("prevents redirecting back to login", () => {

        expect(
            getLoginRedirect("USER", {
                pathname: "/login"
            })
        ).toBe("/user/dashboard");

    });


    test("handles common dashboard route", () => {

        expect(
            getLoginRedirect("ADMIN", {
                pathname: "/dashboard"
            })
        ).toBe("/admin/dashboard");

    });

});
