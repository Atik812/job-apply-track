import {
    extractJobRequirements
} from "../services/extractJobRequirements";

const job = {

    title: "Laravel Developer",

    category: "Backend Development",

    description: `
Candidates should have 0-1 years of experience.

Freshers with relevant project work are welcome.

Applicants need a technical qualification such as
BTech, BE, BCA, MCA, MTech, a relevant diploma
or an equivalent qualification.

Strong Core PHP, OOP, Laravel, MySQL, MVC,
REST APIs, JSON, Eloquent, migrations,
Composer and Git are required.

Knowledge of Linux, deployment and application
security is preferred.
    `,

    responsibilities: [
        "Develop Laravel applications",
        "Build RESTful APIs",
        "Manage MySQL databases"
    ],

    minExperience: 0,

    maxExperience: 1

};

try {

    console.time("Extraction Time");

    const result = await extractJobRequirements(job);

    console.timeEnd("Extraction Time");

    console.log(
        JSON.stringify(result, null, 2)
    );

} catch (error) {

    console.error("Extraction failed:", error);

}