/*
  Warnings:

  - You are about to drop the column `operationEmballageId` on the `LigneVente` table. All the data in the column will be lost.
  - You are about to drop the `EmballageOperation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "EmballageOperation" DROP CONSTRAINT "EmballageOperation_emballageId_fkey";

-- DropForeignKey
ALTER TABLE "EmballageOperation" DROP CONSTRAINT "EmballageOperation_produitFiniId_fkey";

-- DropForeignKey
ALTER TABLE "LigneVente" DROP CONSTRAINT "LigneVente_operationEmballageId_fkey";

-- DropForeignKey
ALTER TABLE "Mouvement" DROP CONSTRAINT "Mouvement_emballageOpId_fkey";

-- AlterTable
ALTER TABLE "LigneVente" DROP COLUMN "operationEmballageId";

-- DropTable
DROP TABLE "EmballageOperation";
