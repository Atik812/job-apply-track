import { matchSkills } from "../services/matchSkills";

const requiredSkills = [
    "React",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Docker"
];

const preferredSkills = [
    "Kubernetes",
    "Redis",
    "TypeScript"
];

const candidateSkills = [
    "ReactJS",
    "NodeJS",
    "Express.js",
    "Postgres",
    "MongoDB",
    "TypeScript",
    "K8s"
];

const requiredResult = matchSkills(
    requiredSkills,
    candidateSkills
);

const preferredResult = matchSkills(
    preferredSkills,
    candidateSkills
);

console.log(
    JSON.stringify({
        requiredResult,
        preferredResult
    }, null, 2)
);