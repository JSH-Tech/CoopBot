# This files contains your custom actions which can be used to run
# custom Python code.
#
# See this guide on how to implement these action:
# https://rasa.com/docs/rasa/custom-actions


# This is a simple example for a custom action which utters "Hello World!"

# from typing import Any, Text, Dict, List
#
# from rasa_sdk import Action, Tracker
# from rasa_sdk.executor import CollectingDispatcher
#
#
# class ActionHelloWorld(Action):
#
#     def name(self) -> Text:
#         return "action_hello_world"
#
#     def run(self, dispatcher: CollectingDispatcher,
#             tracker: Tracker,
#             domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
#
#         dispatcher.utter_message(text="Hello World!")
#
#         return []
# actions/actions.py
from actions.db import SessionLocal
from actions.models import RepertoireFAQ
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher

class ActionRepondreFAQ(Action):
    def name(self) -> str:
        return "action_repondre_faq"

    def run(self, dispatcher, tracker: Tracker, domain):
        question_utilisateur = tracker.latest_message.get("text")

        with SessionLocal() as session:
            faq = session.query(RepertoireFAQ).filter(
                RepertoireFAQ.question.ilike(f"%{question_utilisateur}%")
            ).first()

        if faq:
            dispatcher.utter_message(text=faq.reponse)
            print(f"Question reçue : {question_utilisateur}")
        else:
            dispatcher.utter_message(text="Désolé, je n’ai pas trouvé d’information sur ce sujet. Veuillez consulter la FAQ générale du collège ici :\n👉 https://aide.collegelacite.ca/s/?language=fr_CA")
        return []
