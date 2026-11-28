/*
  Warnings:

  - A unique constraint covering the columns `[passwordResetTokenHash]` on the table `Member` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Member" ADD COLUMN     "passwordResetExpiresAt" TIMESTAMP(3),
ADD COLUMN     "passwordResetTokenHash" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Member_passwordResetTokenHash_key" ON "Member"("passwordResetTokenHash");
