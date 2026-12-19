JobTrack AI
Open the live demo · Candidate registration · Recruiter registration · Sign in

JobTrack AI lets candidates apply with a PDF and follow each application from submission to review. Recruiters can see where a candidate used a skill, compare that evidence with the job description and update the application status.

A recruiter looking for PostgreSQL experience might find it listed as “Postgres” under skills and mentioned again in an internship. JobTrack counts the skill once and keeps both sources for review. The recruiter makes the hiring decision.
Trying the demo? Use a fictional resume. The hosted app sends extracted resume text to Groq for processing. The first request may take a little longer if the service has been idle.

Architecture · Matching · Setup · Docker · API · Deployment
Who uses it?
Role Workflow
Candidate · USER Browse open jobs, inspect eligibility, upload a PDF up to 5 MB, see application counts and statuses, and withdraw eligible applications.
Recruiter · CLIENT Register a company, get verified, publish jobs with optional salary and deadline fields, review applicants and update decisions.
Administrator · ADMIN Review company profiles and approve or reject recruiter verification requests.
Candidates often lose track of applications across different company portals. Recruiters face a related problem when the same skill appears under different names across resumes. JobTrack brings the job description, resume evidence and application history together for each opening.
Architecture
One production container serves the React build and the Express API. The browser calls relative paths under /api/v1, so the frontend and backend share the same origin.

```mermaid
flowchart TD
    Browser["React in the browser"] -->|Pages and assets| Web["Express on Bun"]
    Browser -->|API requests| Web
    Web --> Auth["Authentication and role checks"]
    Auth --> Jobs["Jobs and applications"]
    Jobs --> DB["Prisma and Neon PostgreSQL"]
    Jobs --> Extract["PDF parsing and structured extraction"]
    Extract --> Provider{"AI provider"}
    Provider --> Groq["Groq on Render deployments"]
    Provider --> Ollama["Ollama for local development"]
    Extract --> Match["Skill comparison and context report"]
    Match --> DB
```

Layer Tools
Interface React, React Router, Tailwind CSS, Lucide
Forms and data React Hook Form, Zod, Axios, TanStack Query
Server Bun, TypeScript, Express, Multer, JWT
Storage PostgreSQL on Neon, Prisma, PostgreSQL driver adapter
Delivery GitHub Actions, Docker Hub, Render
Repository map
Path Responsibility
apps/frontend Pages, layouts, session state, API client and query hooks
[index.ts](apps/backend/index.ts) Express startup, health endpoint, routers and production static files
apps/backend/routes Authentication, candidate, recruiter and administrator endpoints
apps/backend/services AI provider, job extraction, skill matching and application processing
apps/backend/schemas Zod contracts for structured data
packages/db Shared @repo/db client, Prisma schema and migrations
Dockerfile Combined production build
[ci.yml](.github/workflows/ci.yml) Image checks, publishing and deployment trigger
Database design
The following diagram shows the core business relationships. See the [Prisma schema](packages/db/prisma/schema.prisma) for exact fields and constraints.

```mermaid
erDiagram
    USER ||--o| CLIENT_PROFILE : "registers a company"
    USER ||--o{ JOB : publishes
    USER ||--o{ APPLICATION : submits
    JOB ||--o{ APPLICATION : receives
```

A recruiter owns the posting. A candidate owns the submission. The unique pair (userId, jobId) prevents two applications for the same candidate and job, including submissions made from two browser tabs. The backend saves the resume and application together in a transaction.
How matching works

1. Publish the job. A verified recruiter enters the description and responsibilities. The backend extracts required and preferred skills separately. Explicit experience limits take precedence over inferred values, including a minimum of zero years.
2. Read the PDF. The API accepts a multipart field named resume, extracts text and validates the structured response with Zod. A text-based PDF works best.
3. Collect evidence. The matcher reads the skills section, project technologies and employment records. It normalizes aliases and retains each distinct source.
4. Compare skills. The backend checks required and preferred skills independently. A missing mention means the resume did not provide evidence for that skill.
5. Review context. The model examines relevant projects, education and employment. If contextual analysis fails, the report can still return skill matches with analysisStatus: "PARTIAL" and a warning.
Example report
Suppose a job requires React, Node.js and PostgreSQL, with Docker preferred. A fictional resume lists React.js and Postgres and describes a project built with Node.js.
Requirement Evidence Interpretation
React React.js in frameworks Required skill found
Node.js Chat project technologies Required skill found
PostgreSQL Postgres in databases Required skill found
Docker No mention Preferred skill lacks evidence
The example covers all three required skills. It leaves production experience and the depth of the candidate's knowledge open for discussion.
Application progress
The API extracts the resume before acknowledging submission. After the application is saved, an in-process task builds the report. Active application views poll every five seconds while the status is APPLIED or PROCESSING. A report can be partial while the application is already UNDER_REVIEW.
Local setup
Use Git, Bun and a development PostgreSQL database. Choose Groq for hosted inference or Ollama for local inference. The commands below use PowerShell.
6. Install the workspace
git clone <https://github.com/Atik812/job-apply-track.git>
Set-Location job-apply-track
bun install --frozen-lockfile
7. Configure the database and server
Create packages/db/.env for Prisma and apps/backend/.env for the running server. Set the same development DATABASE_URL in both files. Keep both files out of Git.

# packages/db/.env

DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=verify-full

# apps/backend/.env

DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=verify-full
JWT_SECRET=replace_with_a_random_local_secret
NODE_ENV=development
PORT=4000
SERVE_FRONTEND=false
FRONTEND_URL=<http://localhost:51732>
AI_PROVIDER=groq
GROQ_API_KEY=replace_with_your_own_key
GROQ_MODEL=openai/gpt-oss-20b
Replace the example connection strings with your database provider's connection string. Generate a fresh JWT secret locally and copy the output into the backend file.
bun -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
For local inference, set AI_PROVIDER=ollama, OLLAMA_HOST=<http://127.0.0.1:11434> and OLLAMA_MODEL=qwen2.5:3b. Start Ollama and run ollama pull qwen2.5:3b. A Groq key is only needed for the Groq provider.
3. Apply the committed migrations
Confirm that the URL points to your development database. Run from the repository root.
Push-Location packages/db
bunx prisma validate --config prisma7.config.ts
bunx prisma migrate deploy --config prisma7.config.ts
bunx prisma generate --config prisma7.config.ts
Pop-Location
4. Start both apps
In one PowerShell terminal, start the API from the repository root.
Set-Location apps/backend
bun index.ts
In a second terminal, start the frontend from the repository root.
Set-Location apps/frontend
$env:BUN_PUBLIC_API_URL = "<http://localhost:4000/api/v1>"
bun run dev
Open the local app and check API health. Only public configuration belongs in BUN_PUBLIC_* variables.

For a local recruiter walkthrough, inspect [the admin creation script](apps/backend/scripts/createAdmin.ts) for its required inputs. Run bun scripts/createAdmin.ts from apps/backend against your development database. Register a recruiter, sign in as the administrator to verify the company, then publish a sample job as the recruiter.
Docker
Build the combined production image from the repository root. The example assumes the Groq settings above and a database that the container can reach.
docker build -t jobtrack-ai:local .
docker run --rm -d --name jobtrack-preview `
-p 127.0.0.1:8080:4000 `
  --env-file apps/backend/.env `
-e NODE_ENV=production -e PORT=4000 `
  -e SERVE_FRONTEND=true `
-e FRONTEND_URL=http://localhost:8080 `
  jobtrack-ai:local

docker logs jobtrack-preview
Invoke-RestMethod <http://localhost:8080/health>
Open the container preview. Stop it with docker stop jobtrack-preview. For Ollama running on the Docker Desktop host, add -e OLLAMA_HOST=<http://host.docker.internal:11434> before the image name.
API reference
The hosted API uses <https://jobtrack-ai-latest.onrender.com/api/v1>. The health endpoint sits outside that prefix. Send Authorization: Bearer <token> for protected requests.
Method Path relative to the API base Purpose
POST /auth/register/user Register a candidate
POST /auth/register/client Register a recruiter
POST /auth/login Obtain a session token and user profile
POST /client/jobs Publish a job as a verified recruiter
GET /user/jobs/:id Read an open job and check whether the candidate has applied
POST /user/jobs/:id/apply Submit a PDF as multipart form data
GET /user/applications/stats Get application counts
GET /user/applications List the candidate's applications
GET /user/applications/:id Read one application
PATCH /user/applications/:id/withdraw Withdraw an eligible application
For example, with a local candidate token in Env: Jobtrack Token, an open job ID in $jobId and a fictional PDF in the current directory, submit an application using PowerShell.
curl.exe -fS -H "Authorization: Bearer $env:JOBTRACK_TOKEN" `
-F "resume=@sample-resume.pdf" `
  "<http://localhost:4000/api/v1/user/jobs/$jobId/apply>"
Deployment
GitHub Actions builds the combined image, loads the Prisma client, starts a temporary container and checks the health response, React entry point, login fallback and API 404 handling.

```mermaid
flowchart TD
    A["Pull request, manual run or push to main"] --> B["Build image and run smoke checks"]
    B --> C{"Checks passed?"}
    C -->|No| D["Show logs and stop"]
    C -->|Yes| E{"Push to main?"}
    E -->|No| F["Finish without publishing"]
    E -->|Yes| G["Push commit SHA and latest tags to Docker Hub"]
    G --> H["Trigger Render with the commit SHA tag"]
    H --> I["Verify the deployment in Render Events"]
```

- GitHub Actions uses repository secrets DOCKERHUB_USERNAME, DOCKERHUB_TOKEN and RENDER_DEPLOY_HOOK_URL.
- Render runs the combined image with NODE_ENV=production, SERVE_FRONTEND=true, the service port, and FRONTEND_URL=<https://jobtrack-ai-latest.onrender.com>. Configure the database, JWT and Groq credentials in the service environment.
- Release verification includes checking the deployed tag in Render Events and opening the health endpoint. The hook confirms that Render accepted the request. The health response checks the running server. Neither check exercises a full resume submission.
Apply pending database migrations separately using the target database configuration. The image publishing workflow does not migrate production data.
Known limits and next steps
- Move background analysis to a durable queue so a restart cannot leave a report waiting indefinitely.
- Add end-to-end tests for recruiter verification, duplicate applications, withdrawal during analysis and provider failures.
- Add OCR for scanned PDFs and a preview for correcting extraction errors.
- Define retention and deletion controls before collecting real resumes through the public demo.
Author Atik Attar · Source code · Live demo
