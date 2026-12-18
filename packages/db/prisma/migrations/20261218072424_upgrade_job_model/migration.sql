/*
  Warnings:

  - Added the required column `category` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `employmentType` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `workMode` to the `Job` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "WorkMode" AS ENUM ('IN_OFFICE', 'REMOTE', 'HYBRID');

-- CreateEnum
CREATE TYPE "EmploymentType" AS ENUM ('FULL_TIME', 'PART_TIME', 'INTERNSHIP', 'CONTRACT');

-- CreateEnum
CREATE TYPE "Eligibility" AS ENUM ('FRESHER', 'EXPERIENCED', 'STUDENT');

-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "aboutCompany" TEXT,
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "currency" TEXT NOT NULL DEFAULT 'INR',
ADD COLUMN     "deadline" TIMESTAMP(3),
ADD COLUMN     "eligibility" "Eligibility"[],
ADD COLUMN     "employmentType" "EmploymentType" NOT NULL,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "maxExperience" DOUBLE PRECISION,
ADD COLUMN     "maxSalary" INTEGER,
ADD COLUMN     "minExperience" DOUBLE PRECISION,
ADD COLUMN     "minSalary" INTEGER,
ADD COLUMN     "openings" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "responsibilities" TEXT[],
ADD COLUMN     "workMode" "WorkMode" NOT NULL;

-- CreateIndex
CREATE INDEX "Job_status_idx" ON "Job"("status");

-- CreateIndex
CREATE INDEX "Job_category_idx" ON "Job"("category");

-- CreateIndex
CREATE INDEX "Job_location_idx" ON "Job"("location");

-- CreateIndex
CREATE INDEX "Job_workMode_idx" ON "Job"("workMode");

-- CreateIndex
CREATE INDEX "Job_employmentType_idx" ON "Job"("employmentType");
