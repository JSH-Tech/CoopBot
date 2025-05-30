# actions/actions.py
from actions.db import SessionLocal
from actions.models import RepertoireFAQ
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
import unicodedata
from sqlalchemy import func


# Fonction pour normaliser le texte (nettoyage Unicode et suppression d'espaces superflus)
def normaliser(texte):
    return unicodedata.normalize("NFKC", texte.strip().lower())


class ActionRepondreFAQ(Action):
    def name(self) -> str:
        return "action_repondre_faq"

    def run(self, dispatcher: CollectingDispatcher, tracker: Tracker, domain):
        # Récupérer et normaliser la question de l'utilisateur
        question_utilisateur = normaliser(tracker.latest_message.get("text"))
        print(f"[DEBUG] Question utilisateur normalisée : {question_utilisateur}")

        with SessionLocal() as session:
            # Requête insensible à la casse et plus robuste
            faqs = session.query(RepertoireFAQ).all()
            for f in faqs:
                if question_utilisateur in normaliser(f.question):
                    faq = f
                    break
            else:
                faq = None

        if faq:
            dispatcher.utter_message(text=faq.reponse)
            print(f"[INFO] Réponse trouvée pour : {question_utilisateur}")
        else:
            dispatcher.utter_message(
                text="Désolé, je n’ai pas trouvé d’information sur ce sujet. Veuillez consulter la FAQ générale du collège ici :\n👉 https://aide.collegelacite.ca/s/?language=fr_CA"
            )
            print(f"[WARN] Aucune réponse trouvée pour : {question_utilisateur}")

        return []
