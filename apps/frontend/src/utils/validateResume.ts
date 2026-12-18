
export const MAX_RESUME_SIZE = 5 * 1024 * 1024;


export function validateResume(
    file: File
): string | null {

    if (
        file.type !== "application/pdf" ||
        !file.name.toLowerCase().endsWith(".pdf")
    ) {

        return "Only PDF files are allowed.";

    }

    if (file.size === 0) {

        return "The selected file is empty.";

    }

    if (file.size > MAX_RESUME_SIZE) {

        return "Resume size must not exceed 5 MB.";

    }

    return null;

}


export function formatFileSize(
    bytes: number
): string {

    if (bytes < 1024) {

        return `${bytes} B`;

    }

    if (bytes < 1024 * 1024) {

        return `${(bytes / 1024).toFixed(1)} KB`;

    }

    return `${(
        bytes / (1024 * 1024)
    ).toFixed(2)} MB`;

}
