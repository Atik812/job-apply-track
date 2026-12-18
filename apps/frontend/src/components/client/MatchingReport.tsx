
import {
    Brain,
    LoaderCircle,
    AlertTriangle
} from "lucide-react";

import type {
    MatchingAnalysis,
    RequirementEvidence
} from "../../types/applicant";

import type {
    ApplicationStatus
} from "../../types/application";

import SkillCoverage from "./SkillCoverage";

import { formatEnum } from "../../utils/formatJob";


interface MatchingReportProps {

    analysis?: MatchingAnalysis | null;

    status: ApplicationStatus;

}


function EvidenceSection({

    title,
    items

}: {

    title: string;
    items: RequirementEvidence[];

}) {

    return (

        <section className="space-y-3">

            <h3 className="font-medium text-kite-text">

                {title}

            </h3>

            {items.length === 0 && (

                <p className="text-sm text-kite-muted">

                    No evidence comparison available.

                </p>

            )}

            {items.map((item, index) => (

                <div

                    key={index}

                    className="border border-kite-border
                               rounded-md p-4 space-y-3"

                >

                    <div className="flex flex-wrap
                                    justify-between gap-2">

                        <p className="font-medium text-sm">

                            {item.requirement}

                        </p>

                        <span className="text-xs
                                         bg-kite-bg
                                         text-kite-secondary
                                         px-2 py-1 rounded-md">

                            {formatEnum(item.status)}

                        </span>

                    </div>

                    <p className="text-sm text-kite-secondary">

                        {item.explanation}

                    </p>

                    {item.evidence.length > 0 && (

                        <ul className="list-disc pl-5
                                       text-sm text-kite-secondary
                                       space-y-1">

                            {item.evidence.map((evidence, i) => (

                                <li key={i}>{evidence}</li>

                            ))}

                        </ul>

                    )}

                </div>

            ))}

        </section>

    );

}


export default function MatchingReport({

    analysis,
    status

}: MatchingReportProps) {

    const processing =
        status === "APPLIED" ||
        status === "PROCESSING";


    return (

        <section className="bg-white border
                            border-kite-border
                            rounded-md p-6 space-y-6">

            <div className="flex items-center gap-3">

                <Brain
                    size={25}
                    className="text-kite-blue"
                />

                <h2 className="text-lg font-medium">

                    AI Matching Report

                </h2>

            </div>


            <p className="text-xs text-kite-muted">

                This report compares documented resume evidence
                with job requirements. It is not a hiring
                recommendation or a prediction of performance.

            </p>


            {processing ? (

                <div className="flex items-center gap-3
                                bg-kite-bg rounded-md p-5">

                    <LoaderCircle
                        className="animate-spin text-kite-blue"
                    />

                    <div>

                        <p className="text-sm font-medium">

                            Analyzing Resume

                        </p>

                        <p className="text-xs text-kite-secondary mt-1">

                            This page will check for updates
                            every five seconds while active.

                        </p>

                    </div>

                </div>

            ) : !analysis ? (

                <p className="text-sm text-kite-muted">

                    No AI report is available.

                </p>

            ) : analysis.analysisStatus === "FAILED" ? (

                <div className="bg-orange-50
                                rounded-md p-4">

                    <div className="flex items-center gap-2
                                    text-kite-orange">

                        <AlertTriangle size={19} />

                        Analysis Unavailable

                    </div>

                    <p className="text-sm text-kite-secondary mt-2">

                        Automated analysis could not be completed.
                        Review the resume manually.

                    </p>

                </div>

            ) : (

                <>

                    {analysis.analysisStatus === "PARTIAL" && (

                        <p className="text-sm text-kite-orange">

                            Partial report: Some analysis
                            sections may be unavailable.

                        </p>

                    )}


                    {analysis.skillAnalysis && (

                        <div className="grid md:grid-cols-2 gap-4">

                            <SkillCoverage

                                title="Required Skill Coverage"

                                match={analysis.skillAnalysis.required}

                            />

                            <SkillCoverage

                                title="Preferred Skill Coverage"

                                match={analysis.skillAnalysis.preferred}

                            />

                        </div>

                    )}


                    {analysis.contextualAnalysis && (

                        <>

                            <section className="space-y-3">

                                <h3 className="font-medium">

                                    Evidence Summary

                                </h3>

                                <p className="text-sm text-kite-secondary
                                              leading-relaxed">

                                    {analysis.contextualAnalysis.summary}

                                </p>

                            </section>


                            <section className="space-y-3">

                                <h3 className="font-medium">

                                    Project Evidence

                                </h3>

                                {analysis.contextualAnalysis
                                    .projectAnalysis.map((project, index) => (

                                    <div

                                        key={index}

                                        className="border border-kite-border
                                                   rounded-md p-4 space-y-3"

                                    >

                                        <h4 className="font-medium text-sm">

                                            {project.projectTitle}

                                        </h4>

                                        <p className="text-sm text-kite-secondary">

                                            {project.explanation}

                                        </p>

                                        <ul className="list-disc pl-5
                                                       text-sm text-kite-secondary">

                                            {project.evidence.map((item, i) => (

                                                <li key={i}>{item}</li>

                                            ))}

                                        </ul>

                                        <div className="flex flex-wrap gap-2">

                                            {project.relatedResponsibilities
                                                .map((item, i) => (

                                                <span

                                                    key={i}

                                                    className="bg-kite-blue-light
                                                               text-kite-blue
                                                               rounded-md px-2 py-1
                                                               text-xs"

                                                >

                                                    {item}

                                                </span>

                                            ))}

                                        </div>

                                    </div>

                                ))}

                            </section>


                            <EvidenceSection

                                title="Experience Evidence"

                                items={
                                    analysis.contextualAnalysis
                                        .experienceAnalysis
                                }

                            />

                            <EvidenceSection

                                title="Education Evidence"

                                items={
                                    analysis.contextualAnalysis
                                        .educationAnalysis
                                }

                            />

                            <EvidenceSection

                                title="Certification Evidence"

                                items={
                                    analysis.contextualAnalysis
                                        .certificationAnalysis
                                }

                            />

                            <EvidenceSection

                                title="Responsibility Evidence"

                                items={
                                    analysis.contextualAnalysis
                                        .responsibilityAnalysis
                                }

                            />


                            {analysis.contextualAnalysis
                                .uncertainties.length > 0 && (

                                <section className="bg-kite-bg
                                                    rounded-md p-4">

                                    <h3 className="font-medium text-sm">

                                        Items Requiring Verification

                                    </h3>

                                    <ul className="list-disc pl-5 mt-3
                                                   text-sm text-kite-secondary
                                                   space-y-2">

                                        {analysis.contextualAnalysis
                                            .uncertainties.map((item, i) => (

                                            <li key={i}>{item}</li>

                                        ))}

                                    </ul>

                                </section>

                            )}

                        </>

                    )}

                </>

            )}


            {Boolean(analysis?.warnings?.length) && (

                <div className="bg-orange-50
                                rounded-md p-4">

                    <h3 className="text-sm font-medium
                                   text-kite-orange">

                        Analysis Warnings

                    </h3>

                    {analysis?.warnings?.map((warning, i) => (

                        <p key={i}
                           className="text-sm text-kite-secondary mt-2">

                            {warning}

                        </p>

                    ))}

                </div>

            )}

        </section>

    );

}
