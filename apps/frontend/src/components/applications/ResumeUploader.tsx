
import { useRef, useState } from "react";

import {
    CloudUpload,
    FileText,
    Trash2,
    CircleCheck,
    CircleAlert
} from "lucide-react";

import {
    validateResume,
    formatFileSize
} from "../../utils/validateResume";


interface ResumeUploaderProps {

    file: File | null;

    onChange: (file: File | null) => void;

    disabled?: boolean;

}


export default function ResumeUploader({

    file,

    onChange,

    disabled = false

}: ResumeUploaderProps) {

    const inputRef =
        useRef<HTMLInputElement>(null);

    const [dragging, setDragging] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);


    function handleFile(selectedFile: File) {

        if (disabled) return;

        const validationError =
            validateResume(selectedFile);

        if (validationError) {

            setError(validationError);

            onChange(null);

            return;

        }

        setError(null);

        onChange(selectedFile);

    }


    function removeFile() {

        onChange(null);

        setError(null);

        if (inputRef.current) {

            inputRef.current.value = "";

        }

    }


    return (

        <div className="space-y-4">

            <input

                ref={inputRef}

                type="file"

                accept=".pdf,application/pdf"

                disabled={disabled}

                aria-label="Upload resume"

                className="hidden"

                onChange={event => {

                    const selectedFile =
                        event.target.files?.[0];

                    if (selectedFile) {

                        handleFile(selectedFile);

                    }

                    event.target.value = "";

                }}

            />


            <div

                onDragOver={event => {

                    event.preventDefault();

                    if (!disabled) {

                        setDragging(true);

                    }

                }}

                onDragLeave={() =>
                    setDragging(false)
                }

                onDrop={event => {

                    event.preventDefault();

                    setDragging(false);

                    if (disabled) return;

                    if (event.dataTransfer.files.length !== 1) {

                        setError(
                            "Please upload only one resume."
                        );

                        onChange(null);

                        return;

                    }

                    const selectedFile =
                        event.dataTransfer.files[0];

                    if (selectedFile) {

                        handleFile(selectedFile);

                    }

                }}

                className={`border-2 border-dashed
                            rounded-md p-8 text-center
                            transition-colors
                            ${
                                dragging
                                    ? "border-kite-blue bg-kite-blue-light"
                                    : "border-kite-border bg-kite-bg"
                            }
                            ${
                                disabled
                                    ? "opacity-60"
                                    : ""
                            }`}

            >

                <CloudUpload

                    size={45}

                    className="mx-auto text-kite-blue mb-4"

                />

                <h3 className="font-medium text-kite-text">

                    Drag and drop your resume

                </h3>

                <p className="text-sm
                              text-kite-secondary mt-2">

                    Or browse files from your device

                </p>


                <button

                    type="button"

                    disabled={disabled}

                    onClick={() =>
                        inputRef.current?.click()
                    }

                    className="mt-5 bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white text-sm
                               px-5 py-2 rounded-md
                               cursor-pointer
                               disabled:cursor-not-allowed"

                >

                    {file ? "Replace Resume" : "Choose PDF"}

                </button>


                <p className="text-xs text-kite-muted mt-4">

                    PDF only · Maximum 5 MB

                </p>

            </div>


            {error && (

                <div
                    role="alert"
                    className="flex items-center gap-2
                               text-sm text-kite-red"
                >

                    <CircleAlert size={17} />

                    {error}

                </div>

            )}


            {file && (

                <div className="flex items-center gap-3
                                border border-kite-border
                                rounded-md p-4 bg-white">

                    <FileText

                        size={30}

                        className="text-kite-blue shrink-0"

                    />


                    <div className="flex-1 min-w-0">

                        <p className="text-sm font-medium
                                      text-kite-text truncate">

                            {file.name}

                        </p>

                        <p className="text-xs
                                      text-kite-muted mt-1">

                            {formatFileSize(file.size)}
                            {" · Ready to upload"}

                        </p>

                    </div>


                    <CircleCheck

                        size={20}

                        className="text-kite-green shrink-0"

                    />


                    <button

                        type="button"

                        disabled={disabled}

                        aria-label="Remove resume"

                        onClick={removeFile}

                        className="text-kite-red
                                   cursor-pointer
                                   disabled:opacity-50"

                    >

                        <Trash2 size={19} />

                    </button>

                </div>

            )}

        </div>

    );

}
