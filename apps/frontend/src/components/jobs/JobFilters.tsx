
import { useState } from "react";

import {
    Search,
    SlidersHorizontal,
    RotateCcw
} from "lucide-react";

import type {
    JobFilters as Filters,
    WorkMode,
    EmploymentType,
    Eligibility
} from "../../types/job";


interface JobFiltersProps {

    onApply: (filters: Filters) => void;

}


const inputClass =
    "w-full border border-kite-border rounded-md " +
    "px-3 py-2 text-sm bg-white outline-none " +
    "focus:border-kite-blue text-kite-text";


export default function JobFilters({
    onApply
}: JobFiltersProps) {

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("");

    const [workMode, setWorkMode] =
        useState<WorkMode | "">("");

    const [employmentType, setEmploymentType] =
        useState<EmploymentType | "">("");

    const [eligibility, setEligibility] =
        useState<Eligibility | "">("");

    const [experience, setExperience] = useState("");
    const [salary, setSalary] = useState("");

    const [showFilters, setShowFilters] = useState(false);


    function applyFilters() {

        onApply({

            search: search.trim() || undefined,

            location: location.trim() || undefined,

            category: category.trim() || undefined,

            workMode: workMode || undefined,

            employmentType: employmentType || undefined,

            eligibility: eligibility || undefined,

            experience: experience !== ""
                ? Number(experience)
                : undefined,

            minSalary: salary !== ""
                ? Math.round(Number(salary) * 100000)
                : undefined

        });

    }


    function resetFilters() {

        setSearch("");
        setLocation("");
        setCategory("");
        setWorkMode("");
        setEmploymentType("");
        setEligibility("");
        setExperience("");
        setSalary("");

        onApply({});

    }


    return (

        <form
            onSubmit={event => {

                event.preventDefault();

                applyFilters();

            }}
            className="bg-white border
                       border-kite-border
                       rounded-md p-4 space-y-4"
        >

            <div className="flex flex-wrap gap-3">

                <div className="relative flex-1 min-w-48">

                    <Search
                        size={19}
                        className="absolute left-3 top-3
                                   text-kite-muted"
                    />

                    <input
                        type="search"
                        aria-label="Search jobs"
                        value={search}
                        onChange={event =>
                            setSearch(event.target.value)
                        }
                        placeholder="Search jobs, companies or skills"
                        className={`${inputClass} pl-10`}
                    />

                </div>

                <button
                    type="submit"
                    className="bg-kite-blue text-white
                               px-5 py-2 rounded-md
                               text-sm cursor-pointer"
                >
                    Search
                </button>

                <button
                    type="button"
                    aria-expanded={showFilters}
                    onClick={() =>
                        setShowFilters(previous => !previous)
                    }
                    className="flex items-center gap-2
                               border border-kite-border
                               rounded-md px-4 py-2
                               text-sm text-kite-secondary
                               cursor-pointer"
                >

                    <SlidersHorizontal size={17} />

                    Filters

                </button>

            </div>


            {showFilters && (

                <>

                    <div className="grid grid-cols-1
                                    sm:grid-cols-2
                                    lg:grid-cols-3 gap-4">

                        <label className="space-y-2">

                            <span className="text-sm">
                                Location
                            </span>

                            <input
                                value={location}
                                onChange={event =>
                                    setLocation(event.target.value)
                                }
                                placeholder="e.g. Bengaluru"
                                className={inputClass}
                            />

                        </label>


                        <label className="space-y-2">

                            <span className="text-sm">
                                Category
                            </span>

                            <input
                                value={category}
                                onChange={event =>
                                    setCategory(event.target.value)
                                }
                                placeholder="e.g. Backend Development"
                                className={inputClass}
                            />

                        </label>


                        <label className="space-y-2">

                            <span className="text-sm">
                                Work Mode
                            </span>

                            <select
                                value={workMode}
                                onChange={event =>
                                    setWorkMode(
                                        event.target.value as WorkMode | ""
                                    )
                                }
                                className={inputClass}
                            >

                                <option value="">All modes</option>
                                <option value="IN_OFFICE">In Office</option>
                                <option value="REMOTE">Remote</option>
                                <option value="HYBRID">Hybrid</option>

                            </select>

                        </label>


                        <label className="space-y-2">

                            <span className="text-sm">
                                Employment Type
                            </span>

                            <select
                                value={employmentType}
                                onChange={event =>
                                    setEmploymentType(
                                        event.target.value as EmploymentType | ""
                                    )
                                }
                                className={inputClass}
                            >

                                <option value="">All types</option>
                                <option value="FULL_TIME">Full Time</option>
                                <option value="PART_TIME">Part Time</option>
                                <option value="INTERNSHIP">Internship</option>
                                <option value="CONTRACT">Contract</option>

                            </select>

                        </label>


                        <label className="space-y-2">

                            <span className="text-sm">
                                Eligibility
                            </span>

                            <select
                                value={eligibility}
                                onChange={event =>
                                    setEligibility(
                                        event.target.value as Eligibility | ""
                                    )
                                }
                                className={inputClass}
                            >

                                <option value="">Everyone</option>
                                <option value="FRESHER">Fresher</option>
                                <option value="EXPERIENCED">Experienced</option>
                                <option value="STUDENT">Student</option>

                            </select>

                        </label>


                        <label className="space-y-2">

                            <span className="text-sm">
                                Your Experience (Years)
                            </span>

                            <input
                                type="number"
                                min="0"
                                step="0.5"
                                value={experience}
                                onChange={event =>
                                    setExperience(event.target.value)
                                }
                                placeholder="e.g. 0"
                                className={inputClass}
                            />

                        </label>


                        <label className="space-y-2">

                            <span className="text-sm">
                                Minimum Salary (LPA)
                            </span>

                            <input
                                type="number"
                                min="0"
                                step="0.1"
                                value={salary}
                                onChange={event =>
                                    setSalary(event.target.value)
                                }
                                placeholder="e.g. 3"
                                className={inputClass}
                            />

                        </label>

                    </div>


                    <div className="flex flex-wrap gap-3
                                    justify-end">

                        <button
                            type="button"
                            onClick={resetFilters}
                            className="flex items-center
                                       gap-2 text-sm
                                       text-kite-secondary
                                       cursor-pointer"
                        >

                            <RotateCcw size={16} />

                            Reset Filters

                        </button>

                        <button
                            type="submit"
                            className="bg-kite-blue
                                       text-white text-sm
                                       px-5 py-2 rounded-md
                                       cursor-pointer"
                        >
                            Apply Filters
                        </button>

                    </div>

                </>

            )}

        </form>

    );

}
