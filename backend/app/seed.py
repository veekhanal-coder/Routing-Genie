"""Seed the SQLite database with demo data.

Run with: python -m app.seed

Uses raw SQL (via sqlite3) for the seed inserts, since this is meant to be
read alongside schema.sql as "the SQL half" of the project — the ORM in
models.py is what the API uses at request time, but the schema and seed
data are plain SQL you can open and read top to bottom.
"""
import sqlite3
from pathlib import Path

from passlib.context import CryptContext

BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / "routing_genie.db"

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

DESTINATIONS = [
    ("Siam Paragon", "Pathum Wan", 13.7460, 100.5347, 1),
    ("MBK Center", "Pathum Wan", 13.7444, 100.5297, 1),
    ("Chatuchak", "Chatuchak", 13.7998, 100.5501, 1),
    ("EmQuartier", "Watthana", 13.7305, 100.5697, 1),
    ("Terminal 21, Asok", "Watthana", 13.7373, 100.5602, 1),
    ("One Bangkok", "Pathum Wan", 13.7247, 100.5459, 1),
    ("Emporium", "Watthana", 13.7304, 100.5691, 0),
    ("Benchasiri Park", "Watthana", 13.7288, 100.5677, 0),
    ("Phra Ram 9", "Huai Khwang", 13.7588, 100.5656, 0),
]

TRAFFIC_ALERTS = [
    (
        "Traffic Near Central Chit Lom",
        "warning",
        "Heavy traffic",
        "expect 5-10 minutes delay",
        "Chit Lom",
    ),
    (
        "Accident on soi 4 Nana",
        "car",
        "Minor accident",
        "expect 5+ minutes delay",
        "Nana",
    ),
]

NOTIFICATIONS = [
    ("pedestrian", "Pedestrian cross walk coming up", "2 minutes delay"),
    ("yield", "Yellow Light right on soi 16", "4-6 minutes delay"),
    ("warning", "Accident on Soi 4 Nana", "Minor accident • 5 minutes delay"),
    ("car", "Traffic cleared near EmQuartier", "no more delays"),
    ("route", "Suggested Route to Trendy Office building", "13 mins"),
]


def seed():
    from .database import init_db

    init_db()

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    # Demo user (idempotent)
    cur.execute("SELECT id FROM users WHERE email = ?", ("demo@routinggenie.app",))
    row = cur.fetchone()
    if row is None:
        cur.execute(
            "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
            ("Sabal", "demo@routinggenie.app", pwd_context.hash("genie123")),
        )
        user_id = cur.lastrowid
    else:
        user_id = row[0]

    # Destinations (idempotent — skip if already seeded)
    cur.execute("SELECT COUNT(*) FROM destinations")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO destinations (name, area, latitude, longitude, is_popular) "
            "VALUES (?, ?, ?, ?, ?)",
            DESTINATIONS,
        )

    # Traffic alerts
    cur.execute("SELECT COUNT(*) FROM traffic_alerts")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO traffic_alerts (title, icon, detail, delay_text, area) "
            "VALUES (?, ?, ?, ?, ?)",
            TRAFFIC_ALERTS,
        )

    # Notifications for the demo user
    cur.execute("SELECT COUNT(*) FROM notifications WHERE user_id = ?", (user_id,))
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO notifications (user_id, icon, title, detail) VALUES (?, ?, ?, ?)",
            [(user_id, icon, title, detail) for icon, title, detail in NOTIFICATIONS],
        )

    conn.commit()
    conn.close()
    print(f"Seeded database at {DB_PATH}")


if __name__ == "__main__":
    seed()
