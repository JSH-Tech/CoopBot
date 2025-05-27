/*
  Warnings:

  - You are about to drop the column `timestamp` on the `Interaction` table. All the data in the column will be lost.
  - You are about to drop the column `visitor_id` on the `Interaction` table. All the data in the column will be lost.
  - You are about to drop the column `mod_id` on the `RepertoireFAQ` table. All the data in the column will be lost.
  - You are about to drop the column `visible` on the `RepertoireFAQ` table. All the data in the column will be lost.
  - You are about to drop the column `mot_de_passe_hash` on the `Utilisateur` table. All the data in the column will be lost.
  - Added the required column `moderateur_id` to the `RepertoireFAQ` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "RepertoireFAQ" DROP CONSTRAINT "RepertoireFAQ_mod_id_fkey";

-- AlterTable
ALTER TABLE "Interaction" DROP COLUMN "timestamp",
DROP COLUMN "visitor_id",
ADD COLUMN     "heure_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "RepertoireFAQ" DROP COLUMN "mod_id",
DROP COLUMN "visible",
ADD COLUMN     "moderateur_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Utilisateur" DROP COLUMN "mot_de_passe_hash",
ADD COLUMN     "mot_de_passe" TEXT;

-- AddForeignKey
ALTER TABLE "RepertoireFAQ" ADD CONSTRAINT "RepertoireFAQ_moderateur_id_fkey" FOREIGN KEY ("moderateur_id") REFERENCES "Utilisateur"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
