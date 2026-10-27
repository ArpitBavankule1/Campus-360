-- ============================================================================
-- Migration: 20261027000001_sih_gateway_schema.sql
-- Description: Smart Campus Smart India Hackathon (SIH 2026)
--              & National Innovation Challenge Gateway Schema (Phase 62)
-- ============================================================================

-- 1. SIH Institutional SPOC & College Profile Table
CREATE TABLE IF NOT EXISTS public.sih_institutional_spoc (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    spoc_code TEXT NOT NULL UNIQUE,
    college_aishe_code TEXT NOT NULL,
    college_name TEXT NOT NULL,
    spoc_name TEXT NOT NULL,
    spoc_designation TEXT NOT NULL DEFAULT 'Single Point of Contact (SPOC) & Professor',
    spoc_email TEXT NOT NULL,
    spoc_phone TEXT NOT NULL,
    institutional_tier TEXT NOT NULL DEFAULT 'Premier Tier-1' CHECK (institutional_tier IN ('Premier Tier-1', 'Tier-2 College', 'Autonomous Institute', 'Deemed University')),
    software_teams_quota INTEGER NOT NULL DEFAULT 35,
    hardware_teams_quota INTEGER NOT NULL DEFAULT 15,
    total_internal_teams INTEGER NOT NULL DEFAULT 84,
    nominated_national_teams INTEGER NOT NULL DEFAULT 30,
    grand_finale_teams INTEGER NOT NULL DEFAULT 8,
    national_trophies_won INTEGER NOT NULL DEFAULT 3,
    registration_status TEXT NOT NULL DEFAULT 'Verified Active' CHECK (registration_status IN ('Pending Authorization', 'Verified Active', 'Renewal Required')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. SIH Problem Statements (PS) Repository Table
CREATE TABLE IF NOT EXISTS public.sih_problem_statements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ps_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Software', 'Hardware')),
    theme TEXT NOT NULL CHECK (theme IN (
        'Smart Automation',
        'Clean & Green Tech',
        'Agriculture & Rural Tech',
        'MedTech / Healthcare',
        'Disaster Management',
        'Smart Vehicles',
        'Robotics & Drones',
        'Heritage & Culture',
        'Renewable Energy'
    )),
    organization TEXT NOT NULL,
    difficulty TEXT NOT NULL DEFAULT 'Student Standard' CHECK (difficulty IN ('Student Standard', 'Advanced', 'Grand Finale Level')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    submission_deadline TIMESTAMPTZ NOT NULL,
    total_applications INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. SIH Team Nominations & Roster Table
CREATE TABLE IF NOT EXISTS public.sih_team_nominations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    team_code TEXT NOT NULL UNIQUE,
    team_name TEXT NOT NULL,
    team_leader_name TEXT NOT NULL,
    team_leader_email TEXT NOT NULL,
    team_leader_apaar_id TEXT NOT NULL,
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate')),
    female_members_count INTEGER NOT NULL DEFAULT 1 CHECK (female_members_count >= 1),
    total_members_count INTEGER NOT NULL DEFAULT 6 CHECK (total_members_count = 6),
    internal_mentor_name TEXT NOT NULL,
    external_industry_mentor_name TEXT NOT NULL,
    ps_code TEXT NOT NULL,
    ps_title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Software', 'Hardware')),
    status TEXT NOT NULL DEFAULT 'Registered' CHECK (status IN (
        'Draft',
        'Registered',
        'Internal Hackathon Shortlisted',
        'Nominated to National Portal',
        'Grand Finale Finalist',
        'National Winner'
    )),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. SIH Campus Internal Evaluations Table
CREATE TABLE IF NOT EXISTS public.sih_internal_evaluations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    evaluation_code TEXT NOT NULL UNIQUE,
    team_code TEXT NOT NULL,
    team_name TEXT NOT NULL,
    ps_code TEXT NOT NULL,
    jury_chair_name TEXT NOT NULL,
    jury_panel TEXT NOT NULL DEFAULT 'Academic & Industry Jury',
    novelty_score NUMERIC(5, 2) NOT NULL DEFAULT 20.00,
    technical_feasibility_score NUMERIC(5, 2) NOT NULL DEFAULT 20.00,
    impact_score NUMERIC(5, 2) NOT NULL DEFAULT 20.00,
    presentation_prototype_score NUMERIC(5, 2) NOT NULL DEFAULT 20.00,
    total_score NUMERIC(5, 2) NOT NULL DEFAULT 80.00,
    jury_recommendation TEXT NOT NULL DEFAULT 'Nominated for National SIH Portal' CHECK (jury_recommendation IN (
        'Nominated for National SIH Portal',
        'Runner Up / Waitlisted',
        'Campus Honorable Mention',
        'Requires Prototype Refinement'
    )),
    remarks TEXT NOT NULL,
    evaluated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. SIH Grand Finale Nodal Center & Award Dossiers Table
CREATE TABLE IF NOT EXISTS public.sih_grand_finale_dossiers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dossier_code TEXT NOT NULL UNIQUE,
    team_code TEXT NOT NULL,
    team_name TEXT NOT NULL,
    nodal_center_name TEXT NOT NULL,
    nodal_center_state TEXT NOT NULL,
    travel_grant_amount NUMERIC(10, 2) NOT NULL DEFAULT 35000.00,
    prize_awarded_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    national_rank INTEGER,
    trophy_title TEXT NOT NULL CHECK (trophy_title IN (
        '1st Prize National Winner (₹1 Lakh)',
        '1st Runner Up (₹75,000)',
        'Joint Winner (₹1 Lakh)',
        'AICTE Special Innovation Citation',
        'Grand Finale Finalist Merit'
    )),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'Sprint Ongoing', 'Completed & Certified')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indices for rapid querying
CREATE INDEX IF NOT EXISTS idx_sih_spoc_code ON public.sih_institutional_spoc(spoc_code);
CREATE INDEX IF NOT EXISTS idx_sih_ps_category ON public.sih_problem_statements(category);
CREATE INDEX IF NOT EXISTS idx_sih_ps_theme ON public.sih_problem_statements(theme);
CREATE INDEX IF NOT EXISTS idx_sih_teams_status ON public.sih_team_nominations(status);
CREATE INDEX IF NOT EXISTS idx_sih_teams_category ON public.sih_team_nominations(category);
CREATE INDEX IF NOT EXISTS idx_sih_eval_team ON public.sih_internal_evaluations(team_code);
CREATE INDEX IF NOT EXISTS idx_sih_finale_team ON public.sih_grand_finale_dossiers(team_code);

-- Row-Level Security
ALTER TABLE public.sih_institutional_spoc ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sih_problem_statements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sih_team_nominations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sih_internal_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sih_grand_finale_dossiers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read sih_institutional_spoc" ON public.sih_institutional_spoc FOR SELECT USING (true);
CREATE POLICY "Allow public read sih_problem_statements" ON public.sih_problem_statements FOR SELECT USING (true);
CREATE POLICY "Allow public read sih_team_nominations" ON public.sih_team_nominations FOR SELECT USING (true);
CREATE POLICY "Allow public read sih_internal_evaluations" ON public.sih_internal_evaluations FOR SELECT USING (true);
CREATE POLICY "Allow public read sih_grand_finale_dossiers" ON public.sih_grand_finale_dossiers FOR SELECT USING (true);
