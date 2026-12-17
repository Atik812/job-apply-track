import { useState } from "react";
import axios from "axios";

export default function ResumeUpload() {

    const [resume, setResume] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    async function uploadResume() {

        if (!resume) {
            alert("Please select a resume");
            return;
        }

        const formData = new FormData();

        formData.append("resume", resume);

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:4001/api/v1/resume",
                formData
            );

            console.log(response.data);

        } catch (error) {
        if (axios.isAxiosError(error)) {
        console.log("Error message:", error.message);
        console.log("Response:", error.response?.data);
        console.log("Status:", error.response?.status);
    } else {
        console.log(error);
    }
} finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Upload your resume</h1>

            <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => {
                    setResume(e.target.files?.[0] ?? null);
                }}
            />

            <button
                onClick={uploadResume}
                disabled={loading || !resume}
            >
                {loading ? "Uploading..." : "Upload Resume"}
            </button>
        </div>
    );
}