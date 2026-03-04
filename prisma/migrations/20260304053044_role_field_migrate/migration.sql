/*
  Warnings:

  - You are about to drop the column `profile` on the `user` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'USER');

-- AlterTable
ALTER TABLE "user" DROP COLUMN "profile",
ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'USER';
