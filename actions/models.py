from sqlalchemy import Column, Integer, String, Enum as SqlEnum
from sqlalchemy.orm import declarative_base
from enum import Enum

# Création de la base de déclaration pour SQLAlchemy
Base = declarative_base()

# Définition d'une énumération pour le type de réponse
class TypeReponse(str, Enum):
    standard = "standard"
    redirection = "redirection"
    incertaine = "incertaine"

# Définition du modèle RepertoireFAQ
class RepertoireFAQ(Base):
    __tablename__ = "RepertoireFAQ"  # Nom de la table dans la base de données
    # Identifiant unique, clé primaire
    id = Column(Integer, primary_key=True, index=True)  
    # Champ pour la question, obligatoire
    question = Column(String, nullable=False)  
    # Champ pour la réponse, obligatoire
    reponse = Column(String, nullable=False)  
     # Champ pour la catégorie, optionnel
    categorie = Column(String, nullable=True) 
    # Type de réponse, obligatoire, utilise l'énumération
    type_reponse = Column(SqlEnum(TypeReponse), nullable=False)  
    # Identifiant du modérateur
    moderateur_id = Column(Integer)  
