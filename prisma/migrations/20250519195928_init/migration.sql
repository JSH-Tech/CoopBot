-- CreateEnum
CREATE TYPE "role" AS ENUM ('etudiant', 'moderateur');

-- CreateEnum
CREATE TYPE "type_reponse" AS ENUM ('standard', 'redirection', 'incertaine');

-- CreateTable
CREATE TABLE "Utilisateur" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mot_de_passe_hash" TEXT,
    "programme" TEXT,
    "session" TEXT,
    "date_derniere_connexion" TIMESTAMP(3),
    "role" "role" NOT NULL,

    CONSTRAINT "Utilisateur_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RepertoireFAQ" (
    "id" SERIAL NOT NULL,
    "question" TEXT NOT NULL,
    "reponse" TEXT NOT NULL,
    "categorie" TEXT NOT NULL,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "mod_id" INTEGER NOT NULL,
    "type_reponse" "type_reponse" NOT NULL,

    CONSTRAINT "RepertoireFAQ_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Interaction" (
    "id" SERIAL NOT NULL,
    "visitor_id" TEXT NOT NULL,
    "utilisateur_id" INTEGER,
    "faq_id" INTEGER,
    "question_posee" TEXT NOT NULL,
    "reponse_envoyee" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Interaction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Utilisateur_email_key" ON "Utilisateur"("email");

-- AddForeignKey
ALTER TABLE "RepertoireFAQ" ADD CONSTRAINT "RepertoireFAQ_mod_id_fkey" FOREIGN KEY ("mod_id") REFERENCES "Utilisateur"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Interaction" ADD CONSTRAINT "Interaction_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "Utilisateur"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Interaction" ADD CONSTRAINT "Interaction_faq_id_fkey" FOREIGN KEY ("faq_id") REFERENCES "RepertoireFAQ"("id") ON DELETE SET NULL ON UPDATE CASCADE;
