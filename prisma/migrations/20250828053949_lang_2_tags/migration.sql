/*
  Warnings:

  - You are about to drop the column `languages` on the `projects` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "projects" DROP COLUMN "languages",
ADD COLUMN     "tags" TEXT[];
