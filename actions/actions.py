from actions.db import SessionLocal
from actions.models import RepertoireFAQ
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
import unicodedata  # <== Ajoute cette ligne


# Fonction pour normaliser le texte en supprimant les espaces inutiles
# et en appliquant la normalisation Unicode (forme NFKC)
def normaliser(texte):
    return unicodedata.normalize("NFKC", texte.strip())

# Action pour répondre à une question FAQ
class ActionRepondreFAQ(Action):
    """Action pour répondre à une question FAQ en utilisant le modèle de données RepertoireFAQ."""
    def name(self) -> str:
        return "action_repondre_faq"
    
    # Méthode pour exécuter l'action
    def run(self, dispatcher: CollectingDispatcher, tracker: Tracker, domain):
        question_utilisateur = normaliser(tracker.latest_message.get("text"))

        with SessionLocal() as session:
            faq = session.query(RepertoireFAQ).filter(
                RepertoireFAQ.question.ilike(f"%{question_utilisateur}%")
            ).first()

        if faq:
            dispatcher.utter_message(text=faq.reponse)
            print(f"Question reçue : {question_utilisateur}")
        else:
            dispatcher.utter_message(
                text="Désolé, je n’ai pas trouvé d’information sur ce sujet. Veuillez consulter la FAQ générale du collège ici :\n👉 https://aide.collegelacite.ca/s/?language=fr_CA"
            )
        return []
