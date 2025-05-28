-- CreateIndex
CREATE INDEX "Interaction_utilisateur_id_idx" ON "Interaction"("utilisateur_id");

-- CreateIndex
CREATE INDEX "Interaction_faq_id_idx" ON "Interaction"("faq_id");

-- CreateIndex
CREATE INDEX "Interaction_heure_date_idx" ON "Interaction"("heure_date");

-- CreateIndex
CREATE INDEX "RepertoireFAQ_categorie_idx" ON "RepertoireFAQ"("categorie");
