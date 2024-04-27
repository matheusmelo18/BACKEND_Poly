/*
  Warnings:

  - Added the required column `description` to the `Test` table without a default value. This is not possible if the table is not empty.
  - Added the required column `question` to the `Test` table without a default value. This is not possible if the table is not empty.
  - Added the required column `scoreTotal` to the `Test` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Test" ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "question" TEXT NOT NULL,
ADD COLUMN     "scoreTotal" INTEGER NOT NULL;
