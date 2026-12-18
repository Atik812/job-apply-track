
import {
    describe,
    expect,
    test
} from "bun:test";

import {
    validateResume,
    formatFileSize,
    MAX_RESUME_SIZE
} from "../utils/validateResume";


describe("Resume validation", () => {

    test("accepts a valid PDF", () => {

        const file = new File(
            ["resume content"],
            "resume.pdf",
            { type: "application/pdf" }
        );

        expect(validateResume(file)).toBeNull();

    });


    test("rejects a DOCX file", () => {

        const file = new File(
            ["resume"],
            "resume.docx",
            { type: "application/msword" }
        );

        expect(validateResume(file)).not.toBeNull();

    });


    test("rejects an empty PDF", () => {

        const file = new File(
            [],
            "resume.pdf",
            { type: "application/pdf" }
        );

        expect(validateResume(file)).not.toBeNull();

    });


    test("accepts uppercase PDF extension", () => {

        const file = new File(
            ["resume"],
            "resume.PDF",
            { type: "application/pdf" }
        );

        expect(validateResume(file)).toBeNull();

    });


    test("rejects incorrect file extension", () => {

        const file = new File(
            ["resume"],
            "resume.txt",
            { type: "application/pdf" }
        );

        expect(validateResume(file)).not.toBeNull();

    });


    test("accepts exactly 5 MB", () => {

        const file = new File(
            [new Uint8Array(MAX_RESUME_SIZE)],
            "resume.pdf",
            { type: "application/pdf" }
        );

        expect(validateResume(file)).toBeNull();

    });


    test("rejects files larger than 5 MB", () => {

        const file = new File(
            [new Uint8Array(MAX_RESUME_SIZE + 1)],
            "resume.pdf",
            { type: "application/pdf" }
        );

        expect(validateResume(file)).not.toBeNull();

    });

});


describe("File size formatting", () => {

    test("formats bytes", () => {

        expect(formatFileSize(500))
            .toBe("500 B");

    });


    test("formats kilobytes", () => {

        expect(formatFileSize(2048))
            .toBe("2.0 KB");

    });


    test("formats megabytes", () => {

        expect(formatFileSize(1048576))
            .toBe("1.00 MB");

    });

});
