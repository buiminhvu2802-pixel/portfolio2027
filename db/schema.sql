-- Portfolio 2027 — Neon Serverless PostgreSQL Schema
-- Orchestrated Build: Neon (Planner & Backend) + Carbon (UI) + Opus 5.5 (UX)
-- Target Engine: PostgreSQL 16+ / Neon Serverless Postgres

BEGIN;

-- 1. Flagship Projects / Case Studies
CREATE TABLE IF NOT EXISTS projects (
    id                TEXT PRIMARY KEY,
    code              TEXT NOT NULL UNIQUE,
    title             TEXT NOT NULL,
    category          TEXT NOT NULL,
    impact_metric     TEXT NOT NULL,
    summary           TEXT NOT NULL,
    stack_json        JSONB NOT NULL DEFAULT '[]'::jsonb,
    deliverables_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    architecture      TEXT NOT NULL,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_category ON projects (category);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects (created_at DESC);

-- 2. Diagnostic Anomalies (Problem -> Solution Cards)
CREATE TABLE IF NOT EXISTS anomalies (
    id          SERIAL PRIMARY KEY,
    code        TEXT NOT NULL UNIQUE,
    tag         TEXT NOT NULL,
    title       TEXT NOT NULL,
    summary     TEXT NOT NULL,
    solution    TEXT NOT NULL,
    badge_color TEXT NOT NULL DEFAULT '#2CE5D8'
);

-- 3. 8-Phase Craft Matrix (32 Deliverable / Mastery Cards)
CREATE TABLE IF NOT EXISTS craft_matrix (
    id          SERIAL PRIMARY KEY,
    phase_num   INTEGER NOT NULL UNIQUE CHECK (phase_num > 0),
    phase_title TEXT NOT NULL,
    items_json  JSONB NOT NULL DEFAULT '[]'::jsonb
);

-- 4. Sprint Cohorts & Slot Telemetry
CREATE TABLE IF NOT EXISTS sprint_cohorts (
    id          TEXT PRIMARY KEY,
    code        TEXT NOT NULL UNIQUE,
    title       TEXT NOT NULL,
    status      TEXT NOT NULL,
    badge       TEXT NOT NULL,
    start_date  TEXT NOT NULL,
    schedule    TEXT NOT NULL,
    slots_left  INTEGER NOT NULL DEFAULT 0 CHECK (slots_left >= 0),
    total_slots INTEGER NOT NULL CHECK (total_slots > 0),
    cta_label   TEXT NOT NULL,
    is_full     BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_sprint_cohorts_is_full ON sprint_cohorts (is_full);

-- 5. Contact & Sprint Booking Transmissions
CREATE TABLE IF NOT EXISTS contact_transmissions (
    id           BIGSERIAL PRIMARY KEY,
    ticket       TEXT NOT NULL UNIQUE,
    name         TEXT NOT NULL,
    email        TEXT NOT NULL,
    project_type TEXT NOT NULL DEFAULT 'Custom Sprint',
    timeline     TEXT NOT NULL DEFAULT 'Q1 2027',
    message      TEXT NOT NULL,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_transmissions_created_at
    ON contact_transmissions (created_at DESC);

COMMIT;
