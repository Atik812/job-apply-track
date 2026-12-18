import {
    extractCandidateSkills
} from "../services/extractCandidateSkills";
import { matchSkills } from "../services/matchSkills";
const resumeData = {

    skills: {
        languages: [
            "JavaScript",
            "TypeScript",
            "Java"
        ],

        frameworks: [
            "React.js",
            "Express.js"
        ],

        databases: [
            "MongoDB",
            "Postgres"
        ]
    },

    projects: [
        {
            title: "Realtime Chat App",

            technologies: [
                "ReactJS",
                "Node.js",
                "Socket.io",
                "MongoDB"
            ]
        },

        {
            title: "ThinkBoard",

            technologies: [
                "React",
                "Express",
                "Tailwind CSS"
            ]
        }
    ],

    experience: [
        {
            company: "Example Technologies",

            technologies: [
                "Docker",
                "Git",
                "REST APIs"
            ]
        }
    ]

};

const result = extractCandidateSkills(resumeData);

console.log(JSON.stringify(result, null, 2));

const requiredSkills = [
    "React",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "Kubernetes"
];

const matchingResult = matchSkills(
    requiredSkills,
    result.skills
);

console.log(
    JSON.stringify(matchingResult, null, 2)
);