
import {
    useForm,
    useFieldArray,
    Controller
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    Plus,
    Trash2,
    LoaderCircle
} from "lucide-react";

import { Link } from "react-router";

import {
    CreateJobSchema,
    type CreateJobFormInput,
    type CreateJobFormData
} from "../../schemas/createJobSchema";

import type {
    CreateJobInput
} from "../../types/client";

import type { Eligibility } from "../../types/job";

import FormInput from "../common/FormInput";

import FormTextarea from "../common/FormTextarea";


interface JobFormProps {

    onSubmit: (data: CreateJobInput) => Promise<void>;

    isPending: boolean;

}


const selectStyle =
    "w-full border border-kite-border rounded-md " +
    "px-3 py-2.5 text-sm bg-white text-kite-text " +
    "focus:outline-none focus:border-kite-blue";

const sectionStyle =
    "bg-white border border-kite-border rounded-md p-5 space-y-5";

const headingStyle =
    "font-medium text-lg text-kite-text";

const eligibilityOptions: Eligibility[] = [
    "FRESHER",
    "EXPERIENCED",
    "STUDENT"
];


export default function JobForm({

    onSubmit,
    isPending

}: JobFormProps) {

    const {

        register,
        control,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }

    } = useForm<
        CreateJobFormInput,
        unknown,
        CreateJobFormData
    >({

        resolver: zodResolver(CreateJobSchema),

        defaultValues: {

            title: "",
            category: "",
            location: "",
            openings: 1,

            minSalary: "",
            maxSalary: "",

            workMode: "IN_OFFICE",
            employmentType: "FULL_TIME",

            eligibility: [],

            minExperience: "",
            maxExperience: "",

            aboutCompany: "",
            description: "",

            responsibilities: [
                { value: "" }
            ],

            deadline: ""

        }

    });


    const { fields, append, remove } = useFieldArray({

        control,
        name: "responsibilities"

    });


    const workMode = watch("workMode");

    const disabled = isPending || isSubmitting;


    async function submit(data: CreateJobFormData) {

        const payload: CreateJobInput = {

            ...data,

            location: data.location || undefined,

            aboutCompany:
                data.aboutCompany || undefined,

            responsibilities:
                data.responsibilities.map(item => item.value),

            deadline: data.deadline
                ? new Date(data.deadline).toISOString()
                : undefined

        };

        await onSubmit(payload);

    }


    return (

        <form onSubmit={handleSubmit(submit)}>

            <fieldset
                disabled={disabled}
                className="space-y-6 min-w-0"
            >

                {/* Basic Information */}

                <section className={sectionStyle}>

                    <h2 className={headingStyle}>
                        Basic Information
                    </h2>

                    <FormInput

                        label="Job Title *"

                        placeholder="Laravel Developer"

                        {...register("title")}

                        error={errors.title?.message}

                    />

                    <div className="grid sm:grid-cols-2 gap-4">

                        <FormInput

                            label="Category *"

                            placeholder="Backend Development"

                            {...register("category")}

                            error={errors.category?.message}

                        />

                        <FormInput

                            label="Openings *"

                            type="number"

                            min={1}

                            {...register("openings", {
                                valueAsNumber: true
                            })}

                            error={errors.openings?.message}

                        />

                    </div>


                    <div className="grid sm:grid-cols-2 gap-4">

                        <div>

                            <label
                                htmlFor="workMode"
                                className="block text-sm mb-2"
                            >
                                Work Mode *
                            </label>

                            <select
                                id="workMode"
                                className={selectStyle}
                                {...register("workMode")}
                            >

                                <option value="IN_OFFICE">
                                    In Office
                                </option>

                                <option value="REMOTE">
                                    Remote
                                </option>

                                <option value="HYBRID">
                                    Hybrid
                                </option>

                            </select>

                        </div>


                        <div>

                            <label
                                htmlFor="employmentType"
                                className="block text-sm mb-2"
                            >
                                Employment Type *
                            </label>

                            <select
                                id="employmentType"
                                className={selectStyle}
                                {...register("employmentType")}
                            >

                                <option value="FULL_TIME">
                                    Full Time
                                </option>

                                <option value="PART_TIME">
                                    Part Time
                                </option>

                                <option value="INTERNSHIP">
                                    Internship
                                </option>

                                <option value="CONTRACT">
                                    Contract
                                </option>

                            </select>

                        </div>

                    </div>


                    <FormInput

                        label={
                            workMode === "REMOTE"
                                ? "Location (optional)"
                                : "Location *"
                        }

                        placeholder="Bengaluru, India"

                        {...register("location")}

                        error={errors.location?.message}

                    />

                </section>


                {/* Salary and Experience */}

                <section className={sectionStyle}>

                    <h2 className={headingStyle}>
                        Salary and Experience
                    </h2>

                    <p className="text-sm text-kite-secondary">

                        Salary and experience fields are optional.
                        Enter annual salary in INR.

                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">

                        <FormInput

                            label="Minimum Salary"

                            type="number"

                            min={0}

                            step={1}

                            placeholder="300000"

                            {...register("minSalary", {

                                setValueAs: value =>
                                    value === ""
                                        ? ""
                                        : Number(value)

                            })}

                            error={errors.minSalary?.message}

                        />

                        <FormInput

                            label="Maximum Salary"

                            type="number"

                            min={0}

                            step={1}

                            placeholder="400000"

                            {...register("maxSalary", {

                                setValueAs: value =>
                                    value === ""
                                        ? ""
                                        : Number(value)

                            })}

                            error={errors.maxSalary?.message}

                        />

                        <FormInput

                            label="Minimum Experience (years)"

                            type="number"

                            min={0}

                            step="any"

                            placeholder="0"

                            {...register("minExperience", {

                                setValueAs: value =>
                                    value === ""
                                        ? ""
                                        : Number(value)

                            })}

                            error={errors.minExperience?.message}

                        />

                        <FormInput

                            label="Maximum Experience (years)"

                            type="number"

                            min={0}

                            step="any"

                            placeholder="1"

                            {...register("maxExperience", {

                                setValueAs: value =>
                                    value === ""
                                        ? ""
                                        : Number(value)

                            })}

                            error={errors.maxExperience?.message}

                        />

                    </div>


                    <div>

                        <p className="text-sm font-medium mb-3">
                            Eligibility *
                        </p>

                        <Controller

                            name="eligibility"

                            control={control}

                            render={({ field }) => (

                                <div className="flex flex-wrap gap-4">

                                    {eligibilityOptions.map(option => (

                                        <label
                                            key={option}
                                            className="flex items-center gap-2 text-sm"
                                        >

                                            <input

                                                type="checkbox"

                                                className="accent-kite-blue"

                                                checked={
                                                    field.value.includes(option)
                                                }

                                                onChange={event => {

                                                    const next =
                                                        event.target.checked

                                                        ? [...field.value, option]

                                                        : field.value.filter(
                                                            value => value !== option
                                                        );

                                                    field.onChange(next);

                                                }}

                                            />

                                            {option.charAt(0) +
                                                option.slice(1).toLowerCase()}

                                        </label>

                                    ))}

                                </div>

                            )}

                        />

                        {errors.eligibility?.message && (

                            <p className="text-xs text-kite-red mt-2">

                                {errors.eligibility.message}

                            </p>

                        )}

                    </div>

                </section>


                {/* Company and Job Description */}

                <section className={sectionStyle}>

                    <h2 className={headingStyle}>
                        Company and Job Description
                    </h2>

                    <FormTextarea

                        label="About Company (optional)"

                        rows={4}

                        placeholder="Describe your company..."

                        {...register("aboutCompany")}

                        error={errors.aboutCompany?.message}

                    />

                    <FormTextarea

                        label="Job Description *"

                        rows={8}

                        placeholder="Describe required skills, qualifications and job requirements..."

                        {...register("description")}

                        error={errors.description?.message}

                    />

                </section>


                {/* Dynamic Responsibilities */}

                <section className={sectionStyle}>

                    <h2 className={headingStyle}>
                        Job Responsibilities
                    </h2>

                    {fields.map((field, index) => (

                        <div
                            key={field.id}
                            className="flex items-start gap-3"
                        >

                            <div className="flex-1 min-w-0">

                                <FormInput

                                    label={`Responsibility ${index + 1}`}

                                    placeholder="Develop REST APIs"

                                    {...register(
                                        `responsibilities.${index}.value`
                                    )}

                                    error={
                                        errors.responsibilities?.[index]
                                            ?.value?.message
                                    }

                                />

                            </div>


                            <button

                                type="button"

                                aria-label={`Remove responsibility ${index + 1}`}

                                disabled={fields.length === 1}

                                onClick={() => remove(index)}

                                className="mt-8 text-kite-red
                                           cursor-pointer
                                           disabled:opacity-30"

                            >

                                <Trash2 size={19} />

                            </button>

                        </div>

                    ))}


                    <button

                        type="button"

                        disabled={fields.length >= 30}

                        onClick={() => append({ value: "" })}

                        className="flex items-center gap-2
                                   text-kite-blue text-sm
                                   cursor-pointer
                                   disabled:opacity-50"

                    >

                        <Plus size={18} />

                        Add Responsibility

                    </button>

                </section>


                {/* Deadline */}

                <section className={sectionStyle}>

                    <h2 className={headingStyle}>
                        Application Deadline
                    </h2>

                    <FormInput

                        label="Deadline (optional)"

                        type="datetime-local"

                        {...register("deadline")}

                        error={errors.deadline?.message}

                    />

                </section>


                {/* Submit */}

                <div className="flex justify-end gap-3">

                    {!disabled && (

                        <Link

                            to="/client/jobs"

                            className="border border-kite-border
                                       rounded-md px-5 py-3
                                       text-sm text-kite-secondary"

                        >

                            Cancel

                        </Link>

                    )}

                    <button

                        type="submit"

                        disabled={disabled}

                        className="flex items-center gap-2
                                   bg-kite-blue
                                   hover:bg-kite-blue-hover
                                   text-white rounded-md
                                   px-6 py-3 text-sm
                                   cursor-pointer
                                   disabled:opacity-50"

                    >

                        {disabled && (

                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />

                        )}

                        {disabled
                            ? "Publishing..."
                            : "Publish Job"}

                    </button>

                </div>

            </fieldset>

        </form>

    );

}
