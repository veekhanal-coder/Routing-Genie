import sqlite3
from datetime import datetime
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / "routing_genie.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"

SQLALCHEMY_DATABASE_URL = f"sqlite:///{DB_PATH}"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def now_str() -> str:
    """Matches the format SQLite's datetime('now') produces, so rows
    written by the ORM and rows written by raw SQL (seed.py) sort and
    compare the same way."""
    return datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")


def init_db() -> None:
    """Create the SQLite file (if needed) by running the real schema.sql
    DDL directly, rather than letting an ORM improvise the table layout.
    This keeps schema.sql as the single source of truth for the database
    design, which is what you'd show off/hand to a DBA in a real project.
    """
    conn = sqlite3.connect(DB_PATH)
    try:
        with open(SCHEMA_PATH, "r") as f:
            conn.executescript(f.read())
        conn.commit()
    finally:
        conn.close()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
