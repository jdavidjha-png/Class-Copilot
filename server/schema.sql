-- Run once: psql coaching -f server/schema.sql
-- A user is anyone who has signed in with Google.
CREATE TABLE IF NOT EXISTS users (
    id           SERIAL PRIMARY KEY,
    firebase_uid TEXT NOT NULL UNIQUE,
    email        TEXT NOT NULL,
    name         TEXT,
    photo_url    TEXT,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);