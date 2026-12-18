
import { FileText } from "lucide-react";


interface ParsedResumeProps {

    fileName: string;

    parsedData: unknown;

}


function formatKey(key: string) {

    const value = key
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/_/g, " ");

    return value.charAt(0).toUpperCase() + value.slice(1);

}


function ResumeValue({ value }: { value: unknown }) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return (

            <p className="text-sm text-kite-muted">

                Not provided

            </p>

        );

    }


    if (Array.isArray(value)) {

        if (value.length === 0) {

            return (

                <p className="text-sm text-kite-muted">

                    Not provided

                </p>

            );

        }

        const simpleArray = value.every(item =>

            typeof item === "string" ||
            typeof item === "number"

        );

        if (simpleArray) {

            return (

                <div className="flex flex-wrap gap-2">

                    {value.map((item, index) => (

                        <span

                            key={index}

                            className="bg-kite-bg rounded-md
                                       px-3 py-1 text-sm
                                       text-kite-secondary"

                        >

                            {String(item)}

                        </span>

                    ))}

                </div>

            );

        }


        return (

            <div className="space-y-3">

                {value.map((item, index) => (

                    <div

                        key={index}

                        className="border border-kite-border
                                   rounded-md p-4"

                    >

                        <ResumeValue value={item} />

                    </div>

                ))}

            </div>

        );

    }


    if (typeof value === "object") {

        return (

            <div className="space-y-4">

                {Object.entries(value).map(([key, item]) => (

                    <div key={key}>

                        <p className="text-sm font-medium
                                      text-kite-text mb-2">

                            {formatKey(key)}

                        </p>

                        <ResumeValue value={item} />

                    </div>

                ))}

            </div>

        );

    }


    return (

        <p className="text-sm text-kite-secondary
                      whitespace-pre-wrap break-words">

            {String(value)}

        </p>

    );

}


const resumeSections = [

    "skills",

    "projects",

    "experience",

    "education",

    "certifications"

];


export default function ParsedResume({

    fileName,
    parsedData

}: ParsedResumeProps) {

    const data =

        parsedData &&
        typeof parsedData === "object" &&
        !Array.isArray(parsedData)

            ? parsedData as Record<string, unknown>

            : null;


    return (

        <section className="bg-white border
                            border-kite-border
                            rounded-md p-6 space-y-6">

            <div className="flex items-center gap-3">

                <FileText
                    size={24}
                    className="text-kite-blue"
                />

                <div>

                    <h2 className="text-lg font-medium">

                        Parsed Resume

                    </h2>

                    <p className="text-xs text-kite-muted mt-1">

                        {fileName}

                    </p>

                </div>

            </div>


            {!data ? (

                <p className="text-sm text-kite-muted">

                    Parsed resume information is unavailable.

                </p>

            ) : (

                resumeSections.map(section => (

                    <div

                        key={section}

                        className="border-t border-kite-border pt-5"

                    >

                        <h3 className="font-medium text-kite-text mb-4">

                            {formatKey(section)}

                        </h3>

                        <ResumeValue value={data[section]} />

                    </div>

                ))

            )}

        </section>

    );

}
