import {
    extractResume
} from "../utils/extractResume";


const sampleResume = `

Name: Rahul Sharma

Email: rahul@example.com

Location: Bengaluru, India

Education:
B.Tech in Computer Science
Example Engineering College
2025

Technical Skills:
JavaScript, TypeScript, Java, Python

Frameworks:
React, Express.js, Node.js

Databases:
MongoDB, PostgreSQL

Tools:
Git, Docker, Kubernetes

Projects:

Realtime Chat Application

- Developed a real-time messaging application.
- Implemented WebSocket communication.
- Used React, Node.js and MongoDB.

Experience:

Software Developer Intern
Example Technologies
January 2025 - June 2025

- Developed REST APIs using Express.js.
- Managed PostgreSQL databases.
- Worked with Docker.

`;


async function main() {

    const result = await extractResume(
        sampleResume
    );

    console.log(
        JSON.stringify(result, null, 2)
    );

}


main().catch(error => {

    console.error(error);

    process.exitCode = 1;

});