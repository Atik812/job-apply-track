
import {
    LoaderCircle,
    CloudUpload
} from "lucide-react";


interface ApplicationProgressProps {

    progress: number | null;

}


export default function ApplicationProgress({

    progress

}: ApplicationProgressProps) {

    const processing = progress === 100;

    return (

        <div
            role="status"
            className="border border-kite-border
                       rounded-md bg-kite-bg p-5
                       space-y-4"
        >

            <div className="flex items-center gap-3">

                {processing ? (

                    <LoaderCircle

                        size={24}

                        className="animate-spin text-kite-blue"

                    />

                ) : (

                    <CloudUpload

                        size={24}

                        className="text-kite-blue"

                    />

                )}


                <div>

                    <h3 className="text-sm font-medium
                                   text-kite-text">

                        {processing
                            ? "Waiting for resume processing..."
                            : "Uploading your resume..."}

                    </h3>

                    <p className="text-xs
                                  text-kite-secondary mt-1">

                        {processing
                            ? "The server is preparing your application."
                            : "Please wait while your PDF is uploaded."}

                    </p>

                </div>

            </div>


            {progress !== null && !processing && (

                <>

                    <div className="flex justify-between
                                    text-xs text-kite-secondary">

                        <span>Upload progress</span>

                        <span>{progress}%</span>

                    </div>

                    <div

                        role="progressbar"

                        aria-label="Resume upload"

                        aria-valuemin={0}

                        aria-valuemax={100}

                        aria-valuenow={progress}

                        className="h-2 bg-gray-200
                                   rounded-full overflow-hidden"

                    >

                        <div

                            className="h-full bg-kite-blue
                                       rounded-full
                                       transition-all"

                            style={{
                                width: `${progress}%`
                            }}

                        />

                    </div>

                </>

            )}


            <p className="text-xs text-kite-muted">

                This may take a few minutes.
                Please do not refresh or close this page.

            </p>

        </div>

    );

}
