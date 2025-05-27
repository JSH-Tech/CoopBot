# actions/db.py
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Remplace par ta vraie URL de connexion PostgreSQL
DATABASE_URL = "postgresql://postgres:Bel99291007@localhost:5432/postgres"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
