-- ============================================================
-- Routing Genie — database schema
-- SQLite dialect (works unmodified on the file-based demo DB;
-- see notes at the bottom for the small tweaks needed on
-- Postgres/MySQL if you outgrow SQLite).
-- ============================================================

PRAGMA foreign_keys = ON;

-- Users -------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    name            TEXT    NOT NULL,
    email           TEXT    NOT NULL UNIQUE,
    password_hash   TEXT    NOT NULL,
    created_at      TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Destinations --------------------------------------------------
-- Seeded with well-known Bangkok landmarks, matching the mockups'
-- "Popular destinations" list.
CREATE TABLE IF NOT EXISTS destinations (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT    NOT NULL,
    area        TEXT    NOT NULL,
    latitude    REAL    NOT NULL,
    longitude   REAL    NOT NULL,
    is_popular  INTEGER NOT NULL DEFAULT 0   -- 0/1 boolean
);

-- Recent searches ------------------------------------------------
-- One row per search a user has made, newest first via searched_at.
CREATE TABLE IF NOT EXISTS searches (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    destination_id  INTEGER REFERENCES destinations(id) ON DELETE SET NULL,
    query_text      TEXT    NOT NULL,
    searched_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Routes -----------------------------------------------------
-- A computed/suggested route between two points for a user.
CREATE TABLE IF NOT EXISTS routes (
    id                          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id                     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    origin_name                 TEXT    NOT NULL,
    origin_detail               TEXT,
    destination_name            TEXT    NOT NULL,
    destination_detail          TEXT,
    eta_minutes                 INTEGER NOT NULL,
    traffic_countdown_minutes   INTEGER NOT NULL,
    label                       TEXT,                       -- e.g. "Fastest", "Avoids tolls"
    status                      TEXT NOT NULL DEFAULT 'suggested'
                                     CHECK (status IN ('suggested', 'active', 'skipped', 'completed')),
    created_at                  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Traffic alerts -----------------------------------------------
-- Alerts shown on the Home page ("Traffic Near Central Chit Lom", etc).
CREATE TABLE IF NOT EXISTS traffic_alerts (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT    NOT NULL,
    icon        TEXT    NOT NULL DEFAULT 'warning',
    detail      TEXT    NOT NULL,
    delay_text  TEXT    NOT NULL,
    area        TEXT,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Notifications --------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    icon        TEXT    NOT NULL DEFAULT 'warning',
    title       TEXT    NOT NULL,
    detail      TEXT    NOT NULL,
    is_read     INTEGER NOT NULL DEFAULT 0,   -- 0/1 boolean
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Helpful indexes ------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_searches_user       ON searches (user_id, searched_at DESC);
CREATE INDEX IF NOT EXISTS idx_routes_user         ON routes (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_user  ON notifications (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_destinations_popular ON destinations (is_popular);

-- ============================================================
-- Notes for porting to PostgreSQL / MySQL:
--   - INTEGER PRIMARY KEY AUTOINCREMENT -> SERIAL PRIMARY KEY (Postgres)
--     or INT AUTO_INCREMENT PRIMARY KEY (MySQL)
--   - datetime('now') defaults -> now() (Postgres) / CURRENT_TIMESTAMP (MySQL)
--   - 0/1 boolean columns -> native BOOLEAN type
-- ============================================================
