
import {
    ArrowLeft,
    Building2,
    MapPin,
    Briefcase,
    Clock,
    Users,
    IndianRupee,
    CalendarDays,
    CircleAlert,
    CheckCircle
} from "lucide-react";

import { Link, useParams } from "react-router";

import { useJobDetails } from "../../hooks/useJobs";

import PageLoader from "../../components/common/PageLoader";

import ApplicationStatusBadge
    from "../../components/dashboard/ApplicationStatusBadge";

import {
    formatEnum,
    formatSalary,
    formatExperience,
    formatDate
} from "../../utils/formatJob";

import { getApiError } from "../../utils/getApiError";


export default function JobDetails() {

    const { jobId } = useParams();

    const jobQuery = useJobDetails(jobId ?? "");


    if (!jobId) {

        return (
            <p className="text-kite-red">
                Invalid job ID.
            </p>
        );

    }


    if (jobQuery.isPending) {

        return <PageLoader message="Loading job details..." />;

    }


    if (jobQuery.isError || !jobQuery.data) {

        return (

            <div className="bg-white border
                            border-kite-border
                            rounded-md p-10 text-center">

                <CircleAlert
                    size={40}
                    className="mx-auto text-kite-red mb-4"
                />

                <h1 className="text-xl text-kite-text">

                    Unable to load job

                </h1>

                <p className="text-sm text-kite-secondary mt-3">

                    {getApiError(jobQuery.error)}

                </p>

                <Link
                    to="/user/jobs"
                    className="inline-block mt-5 text-kite-blue"
                >
                    Back to Jobs
                </Link>

            </div>

        );

    }


    const {
        job,
        hasApplied,
        application
    } = jobQuery.data;


    const deadlinePassed =
        job.deadline !== null &&
        new Date(job.deadline).getTime() <= Date.now();


    const canApply =
        !hasApplied &&
        job.status === "PUBLISHED" &&
        !deadlinePassed;


    const information = [

        {
            label: "Location",
            value: job.location ??
                (job.workMode === "REMOTE"
                    ? "Remote"
                    : "Not specified"),
            icon: MapPin
        },

        {
            label: "Salary",
            value: formatSalary(
                job.minSalary,
                job.maxSalary,
                job.currency
            ),
            icon: IndianRupee
        },

        {
            label: "Work Mode",
            value: formatEnum(job.workMode),
            icon: Building2
        },

        {
            label: "Employment Type",
            value: formatEnum(job.employmentType),
            icon: Briefcase
        },

        {
            label: "Experience",
            value: formatExperience(
                job.minExperience,
                job.maxExperience
            ),
            icon: Clock
        },

        {
            label: "Openings",
            value: String(job.openings),
            icon: Users
        },

        {
            label: "Application Deadline",
            value: job.deadline
                ? formatDate(job.deadline)
                : "Not specified",
            icon: CalendarDays
        }

    ];


    return (

        <div className="max-w-6xl mx-auto space-y-6">

            <Link
                to="/user/jobs"
                className="inline-flex items-center
                           gap-2 text-kite-blue text-sm"
            >

                <ArrowLeft size={17} />

                Back to Jobs

            </Link>


            {/* Job heading */}

            <section className="bg-white border
                                border-kite-border
                                rounded-md p-6">

                <div className="flex items-start gap-4">

                    <div className="w-16 h-16 shrink-0
                                    rounded-md
                                    bg-kite-blue-light
                                    flex items-center
                                    justify-center">

                        <Building2
                            size={32}
                            className="text-kite-blue"
                        />

                    </div>

                    <div>

                        <h1 className="text-2xl
                                       font-medium
                                       text-kite-text">

                            {job.title}

                        </h1>

                        <p className="text-kite-secondary mt-2">

                            {job.company}

                        </p>

                        <p className="text-sm
                                      text-kite-muted mt-1">

                            {job.category}

                        </p>

                    </div>

                </div>


                <div className="grid grid-cols-1
                                sm:grid-cols-2
                                lg:grid-cols-3 gap-6
                                mt-6 pt-6 border-t
                                border-kite-border">

                    {information.map(item => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={item.label}
                                className="flex gap-3"
                            >

                                <Icon
                                    size={20}
                                    className="text-kite-muted"
                                />

                                <div>

                                    <p className="text-xs
                                                  text-kite-muted">

                                        {item.label}

                                    </p>

                                    <p className="text-sm
                                                  text-kite-text
                                                  font-medium mt-1">

                                        {item.value}

                                    </p>

                                </div>

                            </div>

                        );

                    })}

                </div>

            </section>


            <div className="grid grid-cols-1
                            lg:grid-cols-[1fr_300px]
                            gap-6 items-start">

                <div className="bg-white border
                                border-kite-border
                                rounded-md p-6
                                space-y-6">


                    {/* Company introduction */}

                    {job.aboutCompany && (

                        <section>

                            <h2 className="text-lg
                                           font-medium
                                           text-kite-text">

                                About the Company

                            </h2>

                            <p className="mt-3 text-sm
                                          text-kite-secondary
                                          leading-relaxed
                                          whitespace-pre-wrap
                                          break-words">

                                {job.aboutCompany}

                            </p>

                        </section>

                    )}


                    {/* Job description */}

                    <section>

                        <h2 className="text-lg
                                       font-medium
                                       text-kite-text">

                            Job Description

                        </h2>

                        <p className="mt-3 text-sm
                                      text-kite-secondary
                                      leading-relaxed
                                      whitespace-pre-wrap
                                      break-words">

                            {job.description}

                        </p>

                    </section>


                    {/* Responsibilities */}

                    <section>

                        <h2 className="text-lg
                                       font-medium
                                       text-kite-text">

                            Responsibilities

                        </h2>

                        <ul className="list-disc pl-5
                                       mt-3 space-y-2
                                       text-sm
                                       text-kite-secondary">

                            {job.responsibilities.map(
                                (responsibility, index) => (

                                    <li key={index}>

                                        {responsibility}

                                    </li>

                                )
                            )}

                        </ul>

                    </section>


                    {/* Eligibility */}

                    <section>

                        <h2 className="text-lg
                                       font-medium
                                       text-kite-text">

                            Eligibility

                        </h2>

                        <div className="flex flex-wrap
                                        gap-2 mt-3">

                            {job.eligibility.map(item => (

                                <span
                                    key={item}
                                    className="bg-kite-blue-light
                                               text-kite-blue
                                               rounded-full
                                               px-3 py-1 text-sm"
                                >

                                    {formatEnum(item)}

                                </span>

                            ))}

                        </div>

                    </section>

                </div>


                {/* Application panel */}

                <aside className="bg-white border
                                  border-kite-border
                                  rounded-md p-5
                                  lg:sticky lg:top-24">

                    <h2 className="text-lg
                                   font-medium
                                   text-kite-text">

                        Interested in this job?

                    </h2>


                    {hasApplied ? (

                        <div className="mt-5 space-y-4">

                            <div className="flex items-center
                                            gap-2 text-kite-green">

                                <CheckCircle size={20} />

                                <span className="text-sm">

                                    Application already submitted

                                </span>

                            </div>

                            {application && (

                                <ApplicationStatusBadge
                                    status={application.status}
                                />

                            )}

                            <Link
                                to="/user/applications"
                                className="block text-center
                                           border border-kite-blue
                                           text-kite-blue
                                           rounded-md py-2
                                           text-sm"
                            >

                                View Applications

                            </Link>

                        </div>

                    ) : canApply ? (

                        <>

                            <p className="text-sm
                                          text-kite-secondary
                                          mt-3">

                                Submit your resume to apply
                                for this opportunity.

                            </p>

                            <Link
                                to={`/user/jobs/${job.id}/apply`}
                                className="block text-center
                                           mt-5 bg-kite-blue
                                           hover:bg-kite-blue-hover
                                           text-white py-3
                                           rounded-md text-sm"
                            >

                                Apply Now

                            </Link>

                        </>

                    ) : (

                        <button
                            type="button"
                            disabled
                            className="w-full mt-5 bg-gray-100
                                       text-kite-muted py-3
                                       rounded-md text-sm
                                       cursor-not-allowed"
                        >

                            Applications Closed

                        </button>

                    )}

                    <p className="text-xs
                                  text-kite-muted mt-4">

                        Posted on {formatDate(job.createdAt)}

                    </p>

                </aside>

            </div>

        </div>

    );

}
