-- ============================================================================
-- Migration: 20261102000001_vlabs_gateway_schema.sql
-- Description: Smart Campus Virtual Labs (VLABS - MoE & IIT Consortium)
--              & Remote Experimental Simulation Gateway (Phase 67)
-- ============================================================================

-- 1. Virtual Labs Institutional Nodal Center Profile Table
CREATE TABLE IF NOT EXISTS public.vlabs_nodal_center (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nodal_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    mentor_iit TEXT NOT NULL DEFAULT 'IIT Bombay (NMEICT Consortium)',
    aishe_code TEXT NOT NULL DEFAULT 'C-48291',
    nodal_tier TEXT NOT NULL DEFAULT 'Platinum Nodal Center' CHECK (
        nodal_tier IN (
            'Platinum Nodal Center',
            'Gold Participating Institute',
            'Silver Outreach Center',
            'Provisional Nodal Hub'
        )
    ),
    coordinator_name TEXT NOT NULL,
    coordinator_email TEXT NOT NULL,
    coordinator_phone TEXT NOT NULL,
    active_labs_count INTEGER NOT NULL DEFAULT 28,
    total_experiments_hosted INTEGER NOT NULL DEFAULT 184,
    total_simulation_runs INTEGER NOT NULL DEFAULT 14680,
    naac_ict_score NUMERIC(5, 2) NOT NULL DEFAULT 99.10,
    center_status TEXT NOT NULL DEFAULT 'Active NMEICT Nodal' CHECK (
        center_status IN ('Active NMEICT Nodal', 'Audit Scheduled', 'Renewal Pending')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. IIT Consortium Virtual Labs Experiments Catalog Table
CREATE TABLE IF NOT EXISTS public.vlabs_experiments_catalog (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    experiment_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    discipline TEXT NOT NULL CHECK (
        discipline IN (
            'Computer Science & Engineering',
            'Electronics & Communications',
            'Mechanical & Robotics',
            'Civil & Structural Engineering',
            'Biotechnology & Biomedical',
            'Physical & Chemical Sciences'
        )
    ),
    developing_institute TEXT NOT NULL,
    simulation_engine TEXT NOT NULL CHECK (
        simulation_engine IN (
            'WebGL 3D Interactive Lab',
            'SPICE Circuit Simulator',
            'Python & Cloud Sandbox',
            'Remote Hardware Trigger (RT)',
            'Finite Element Solver'
        )
    ),
    difficulty_tier TEXT NOT NULL DEFAULT 'Intermediate' CHECK (
        difficulty_tier IN ('Foundational', 'Intermediate', 'Advanced Research')
    ),
    estimated_minutes INTEGER NOT NULL DEFAULT 45,
    total_runs INTEGER NOT NULL DEFAULT 0,
    avg_completion_pct NUMERIC(5, 2) NOT NULL DEFAULT 94.00,
    lab_status TEXT NOT NULL DEFAULT 'Online 24x7' CHECK (
        lab_status IN ('Online 24x7', 'Maintenance Window', 'Beta Sandbox')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Student Remote Simulation Sessions & Viva Dossiers Table
CREATE TABLE IF NOT EXISTS public.vlabs_student_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_token TEXT NOT NULL UNIQUE,
    student_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate')),
    experiment_code TEXT NOT NULL,
    experiment_title TEXT NOT NULL,
    pre_lab_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    simulation_progress_pct NUMERIC(5, 2) NOT NULL DEFAULT 0,
    post_lab_viva_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    status TEXT NOT NULL DEFAULT 'In Simulation' CHECK (
        status IN ('In Simulation', 'Report Submitted', 'Faculty Verified', 'Mastery Certified')
    ),
    report_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Virtual Labs Outreach Workshops & Bootcamps Table
CREATE TABLE IF NOT EXISTS public.vlabs_workshops_bootcamps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workshop_code TEXT NOT NULL UNIQUE,
    workshop_title TEXT NOT NULL,
    discipline TEXT NOT NULL,
    mentor_iit_team TEXT NOT NULL,
    workshop_date TIMESTAMPTZ NOT NULL,
    venue_mode TEXT NOT NULL DEFAULT 'Hybrid Nodal Lab',
    participants_count INTEGER NOT NULL DEFAULT 0,
    experiments_covered INTEGER NOT NULL DEFAULT 6,
    satisfaction_score NUMERIC(4, 2) NOT NULL DEFAULT 4.85,
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Completed', 'Live Bootcamp', 'Scheduled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Cryptographic Virtual Labs Mastery Certificates Table
CREATE TABLE IF NOT EXISTS public.vlabs_lab_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    session_token TEXT NOT NULL,
    student_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    experiment_code TEXT NOT NULL,
    experiment_title TEXT NOT NULL,
    developing_institute TEXT NOT NULL,
    composite_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    grade TEXT NOT NULL DEFAULT 'Exemplary (O)' CHECK (
        grade IN ('Exemplary (O)', 'Proficient (A+)', 'Completed (A)')
    ),
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_vlabs_exp_discipline ON public.vlabs_experiments_catalog(discipline);
CREATE INDEX IF NOT EXISTS idx_vlabs_sessions_exp ON public.vlabs_student_sessions(experiment_code);
CREATE INDEX IF NOT EXISTS idx_vlabs_sessions_status ON public.vlabs_student_sessions(status);
CREATE INDEX IF NOT EXISTS idx_vlabs_workshops_status ON public.vlabs_workshops_bootcamps(status);
CREATE INDEX IF NOT EXISTS idx_vlabs_certs_session ON public.vlabs_lab_certificates(session_token);

-- Enable Row Level Security (RLS)
ALTER TABLE public.vlabs_nodal_center ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vlabs_experiments_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vlabs_student_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vlabs_workshops_bootcamps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vlabs_lab_certificates ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated Read Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable vlabs_nodal_center" ON public.vlabs_nodal_center;
    CREATE POLICY "Public viewable vlabs_nodal_center" ON public.vlabs_nodal_center FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable vlabs_experiments_catalog" ON public.vlabs_experiments_catalog;
    CREATE POLICY "Public viewable vlabs_experiments_catalog" ON public.vlabs_experiments_catalog FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable vlabs_student_sessions" ON public.vlabs_student_sessions;
    CREATE POLICY "Public viewable vlabs_student_sessions" ON public.vlabs_student_sessions FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable vlabs_workshops_bootcamps" ON public.vlabs_workshops_bootcamps;
    CREATE POLICY "Public viewable vlabs_workshops_bootcamps" ON public.vlabs_workshops_bootcamps FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable vlabs_lab_certificates" ON public.vlabs_lab_certificates;
    CREATE POLICY "Public viewable vlabs_lab_certificates" ON public.vlabs_lab_certificates FOR SELECT USING (true);
END $$;
