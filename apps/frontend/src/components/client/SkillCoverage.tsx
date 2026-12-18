
import { CheckCircle2, CircleHelp } from "lucide-react";

import type { SkillMatch } from "../../types/applicant";


interface SkillCoverageProps {

    title: string;

    match: SkillMatch;

}


export default function SkillCoverage({

    title,
    match

}: SkillCoverageProps) {

    return (

        <section className="border border-kite-border
                            rounded-md p-5 space-y-4">

            <h3 className="font-medium text-kite-text">

                {title}

            </h3>


            {match.coverage === null ? (

                <p className="text-sm text-kite-muted">

                    No explicit skills available for comparison.

                </p>

            ) : (

                <>

                    <div className="flex items-end
                                    justify-between gap-3">

                        <p className="text-3xl font-medium
                                      text-kite-blue">

                            {match.coverage}%

                        </p>

                        <p className="text-sm text-kite-secondary">

                            {match.matchedCount} of {match.totalSkills}

                        </p>

                    </div>


                    <div

                        role="progressbar"

                        aria-label={title}

                        aria-valuemin={0}

                        aria-valuemax={100}

                        aria-valuenow={match.coverage}

                        className="h-2 bg-kite-bg
                                   rounded-full overflow-hidden"

                    >

                        <div

                            className="h-full bg-kite-blue
                                       rounded-full"

                            style={{

                                width: `${Math.max(
                                    0,
                                    Math.min(100, match.coverage)
                                )}%`

                            }}

                        />

                    </div>

                </>

            )}


            <div>

                <h4 className="text-sm font-medium mb-3">

                    Documented Skills

                </h4>

                <div className="flex flex-wrap gap-2">

                    {match.matchedSkills.map(skill => (

                        <span

                            key={skill}

                            className="flex items-center gap-1
                                       bg-green-50 text-kite-green
                                       rounded-md px-3 py-1 text-xs"

                        >

                            <CheckCircle2 size={14} />

                            {skill}

                        </span>

                    ))}

                    {match.matchedSkills.length === 0 && (

                        <p className="text-xs text-kite-muted">

                            No matching skills documented.

                        </p>

                    )}

                </div>

            </div>


            <div>

                <h4 className="text-sm font-medium mb-3">

                    Skills Not Evidenced

                </h4>

                <div className="flex flex-wrap gap-2">

                    {match.missingSkills.map(skill => (

                        <span

                            key={skill}

                            className="flex items-center gap-1
                                       bg-kite-bg text-kite-secondary
                                       rounded-md px-3 py-1 text-xs"

                        >

                            <CircleHelp size={14} />

                            {skill}

                        </span>

                    ))}

                    {match.missingSkills.length === 0 && (

                        <p className="text-xs text-kite-muted">

                            No missing skill evidence identified.

                        </p>

                    )}

                </div>

            </div>

        </section>

    );

}
