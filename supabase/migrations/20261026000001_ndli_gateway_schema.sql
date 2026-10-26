-- ============================================================================
-- Migration: 20261026000001_ndli_gateway_schema.sql
-- Description: Smart Campus National Digital Library of India (NDLI)
--              & Institutional Club Gateway Schema (Phase 61)
-- ============================================================================

-- 1. NDLI Institutional Clubs Table
CREATE TABLE IF NOT EXISTS public.ndli_institutional_clubs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    club_code TEXT NOT NULL UNIQUE,
    institution_name TEXT NOT NULL,
    passkey TEXT NOT NULL,
    registration_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    patron_name TEXT NOT NULL,
    patron_designation TEXT NOT NULL DEFAULT 'Principal / Director',
    president_name TEXT NOT NULL,
    president_designation TEXT NOT NULL DEFAULT 'Librarian / Professor',
    secretary_name TEXT NOT NULL,
    secretary_designation TEXT NOT NULL DEFAULT 'Assistant Librarian / Faculty',
    executive_members_count INTEGER NOT NULL DEFAULT 8,
    club_tier TEXT NOT NULL DEFAULT 'Diamond' CHECK (club_tier IN ('Registration Initiated', 'Bronze', 'Silver', 'Gold', 'Diamond')),
    naac_criterion_score NUMERIC(5, 2) NOT NULL DEFAULT 98.40,
    annual_reading_hours NUMERIC(10, 2) NOT NULL DEFAULT 14250.00,
    total_active_patrons INTEGER NOT NULL DEFAULT 3850,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NDLI Member Registrations Table
CREATE TABLE IF NOT EXISTS public.ndli_member_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_code TEXT NOT NULL UNIQUE,
    user_id TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    member_role TEXT NOT NULL DEFAULT 'Student' CHECK (member_role IN ('Student', 'Faculty', 'Research Scholar', 'Alumni', 'Executive Member')),
    department TEXT NOT NULL,
    ndli_user_id TEXT NOT NULL UNIQUE,
    registration_status TEXT NOT NULL DEFAULT 'Verified Active' CHECK (registration_status IN ('Pending Sync', 'Verified Active', 'Suspended', 'Dormant')),
    reading_hours NUMERIC(8, 2) NOT NULL DEFAULT 0.00,
    downloads_count INTEGER NOT NULL DEFAULT 0,
    club_events_attended INTEGER NOT NULL DEFAULT 0,
    registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_synced_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. NDLI Digital Resources Table
CREATE TABLE IF NOT EXISTS public.ndli_digital_resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resource_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    resource_type TEXT NOT NULL CHECK (resource_type IN ('Textbook', 'Research Article', 'Thesis & Dissertation', 'Audio/Video Lecture', 'Simulated Experiment', 'Historical Manuscript')),
    discipline TEXT NOT NULL CHECK (discipline IN ('Computer Science & Engineering', 'Electrical & Electronics', 'Mechanical Engineering', 'Biotechnology & Health', 'Physical Sciences', 'Humanities & Social Sciences', 'Management & Commerce', 'Law & Public Policy')),
    source_repository TEXT NOT NULL DEFAULT 'NDLI Central IIT-Kharagpur',
    access_url TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'English',
    is_open_access BOOLEAN NOT NULL DEFAULT TRUE,
    downloads_count INTEGER NOT NULL DEFAULT 0,
    curated_by TEXT NOT NULL DEFAULT 'Institutional NDLI Committee',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. NDLI Club Events Table
CREATE TABLE IF NOT EXISTS public.ndli_club_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    event_category TEXT NOT NULL CHECK (event_category IN ('Reading Challenge', 'National Quiz', 'Book Review Hackathon', 'Author Interactive Webinar', 'Digital Storytelling', 'Research Methodology Workshop')),
    description TEXT NOT NULL,
    event_date TIMESTAMPTZ NOT NULL,
    venue TEXT NOT NULL DEFAULT 'Hybrid / Central Library Auditorium',
    registered_participants INTEGER NOT NULL DEFAULT 0,
    max_capacity INTEGER NOT NULL DEFAULT 500,
    national_rank INTEGER,
    status TEXT NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Ongoing', 'Completed', 'Archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. NDLI Certificate Issuances Table
CREATE TABLE IF NOT EXISTS public.ndli_certificate_issuances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    recipient_name TEXT NOT NULL,
    ndli_user_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN ('NDLI Club Executive Citation', 'National Reading Champion', 'Knowledge Master Quiz', 'Book Review Distinction', 'Webinar Participation')),
    event_title TEXT NOT NULL,
    issued_on TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    verification_hash TEXT NOT NULL,
    qr_payload TEXT NOT NULL,
    is_revoked BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indices for rapid querying
CREATE INDEX IF NOT EXISTS idx_ndli_members_ndli_user_id ON public.ndli_member_registrations(ndli_user_id);
CREATE INDEX IF NOT EXISTS idx_ndli_members_role ON public.ndli_member_registrations(member_role);
CREATE INDEX IF NOT EXISTS idx_ndli_resources_discipline ON public.ndli_digital_resources(discipline);
CREATE INDEX IF NOT EXISTS idx_ndli_resources_type ON public.ndli_digital_resources(resource_type);
CREATE INDEX IF NOT EXISTS idx_ndli_events_date ON public.ndli_club_events(event_date);
CREATE INDEX IF NOT EXISTS idx_ndli_certs_code ON public.ndli_certificate_issuances(certificate_code);

-- Enable Row Level Security (RLS)
ALTER TABLE public.ndli_institutional_clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ndli_member_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ndli_digital_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ndli_club_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ndli_certificate_issuances ENABLE ROW LEVEL SECURITY;

-- Transparent Read/Write Policies for Authenticated Users
DROP POLICY IF EXISTS "Public read access for ndli_institutional_clubs" ON public.ndli_institutional_clubs;
CREATE POLICY "Public read access for ndli_institutional_clubs" ON public.ndli_institutional_clubs FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read access for ndli_member_registrations" ON public.ndli_member_registrations;
CREATE POLICY "Public read access for ndli_member_registrations" ON public.ndli_member_registrations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read access for ndli_digital_resources" ON public.ndli_digital_resources;
CREATE POLICY "Public read access for ndli_digital_resources" ON public.ndli_digital_resources FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read access for ndli_club_events" ON public.ndli_club_events;
CREATE POLICY "Public read access for ndli_club_events" ON public.ndli_club_events FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read access for ndli_certificate_issuances" ON public.ndli_certificate_issuances;
CREATE POLICY "Public read access for ndli_certificate_issuances" ON public.ndli_certificate_issuances FOR SELECT USING (true);
