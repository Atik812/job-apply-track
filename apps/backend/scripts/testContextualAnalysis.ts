import {
    analyzeCandidateContext
} from "../services/analyzeCandidateContext";

import type {
    JobRequirements
} from "../schemas/jobRequirementsSchema";

const requirements: JobRequirements = {

    jobCategory: "CODING",

    requiredSkills: [
        "React",
        "Node.js",
        "MongoDB",
        "WebSockets"
    ],

    preferredSkills: [
        "Docker",
        "TypeScript"
    ],

    eligibleDegrees: [
        "B.Tech",
        "B.E",
        "BCA"
    ],

    eligibleBranches: [
        "Computer Science",
        "Information Technology"
    ],

    educationRequired: true,

    equivalentQualificationsAccepted: null,

    minExperience: 0,

    maxExperience: 1,

    softSkills: [],

    certifications: [],

    keyResponsibilities: [
        "Build real-time web applications",
        "Develop REST APIs",
        "Manage databases"
    ]

};

const resumeData = {

    skills: {

        languages: [
            "JavaScript",
            "TypeScript"
        ],

        frameworks: [
            "React",
            "Express"
        ],

        databases: [
            "MongoDB"
        ]

    },

    education: [
        {
            degree: "B.E",
            branch: "Computer Science"
        }
    ],

    projects: [
        {
            title: "Realtime Chat App",

            description: [
                "Built a real-time messaging application",
                "Implemented bidirectional communication using Socket.io",
                "Stored messages in MongoDB"
            ],

            technologies: [
                "React",
                "Node.js",
                "Express",
                "MongoDB",
                "Socket.io"
            ]
        },

        {
            title: "ThinkBoard",

            description: [
                "Developed REST APIs for managing notes",
                "Implemented CRUD operations using MongoDB"
            ],

            technologies: [
                "React",
                "Express",
                "MongoDB"
            ]
        }
    ],

    experience: [],

    certifications: []

};

try {

    console.time("AI Analysis");

    const result = await analyzeCandidateContext({
        jobTitle: "Full Stack Developer",
        requirements,
        resumeData
    });

    console.timeEnd("AI Analysis");

    console.log(
        JSON.stringify(result, null, 2)
    );

} catch (error) {

    console.error("Contextual analysis failed:", error);

}