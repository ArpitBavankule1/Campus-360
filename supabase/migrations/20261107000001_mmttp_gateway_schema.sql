-- ============================================================================
-- Migration: 20261107000001_mmttp_gateway_schema.sql
-- Description: Smart Campus Malaviya Mission Teacher Training Programme (MMTTP),
--              UGC NEP Pedagogy & CAS Faculty Development Gateway (Phase 72)
-- ============================================================================

-- 1. MMTTP Institutional Centre (UGC-MMTTC) Profile Table
CREATE TABLE IF NOT EXISTS public.mmttp_institutional_center (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    center_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    center_tier TEXT NOT NULL DEFAULT 'UGC-Approved Malaviya Mission TTC' CHECK (center_tier IN (
        'UGC-Approved Malaviya Mission TTC',
        'NEP Orientation & Training Spoke',
        'AICTE-UGC Faculty Academy Hub'
    )),
    director_name TEXT NOT NULL,
    director_email TEXT NOT NULL,
    director_phone TEXT NOT NULL,
    total_programs_conducted INTEGER NOT NULL DEFAULT 32,
    total_faculty_trained INTEGER NOT NULL DEFAULT 940,
    cas_credit_compliance_rate NUMERIC(5, 2) NOT NULL DEFAULT 97.60,
    naac_criterion_6_score NUMERIC(5, 2) NOT NULL DEFAULT 99.30,
    center_status TEXT NOT NULL DEFAULT 'Active UGC-MMTTP Accredited' CHECK (center_status IN (
        'Active UGC-MMTTP Accredited',
        'Cohort Nominations Open',
        'Annual UGC Audit Pending'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. MMTTP NEP 2020 Programmes, Guru-Dakshta FIP & Refresher Courses Table
CREATE TABLE IF NOT EXISTS public.mmttp_nep_programs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    program_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    track_category TEXT NOT NULL CHECK (track_category IN (
        'NEP 2020 Orientation & Sensitization',
        'Guru-Dakshta Faculty Induction (FIP)',
        'Subject Refresher Course (2-Week)',
        'Short Term Programme (STP / CALEM)',
        'Nurturing Future Leadership Program'
    )),
    theme_pillar TEXT NOT NULL,
    duration_days INTEGER NOT NULL DEFAULT 8,
    cas_credits INTEGER NOT NULL DEFAULT 2,
    start_date TIMESTAMPTZ NOT NULL,
    max_seats INTEGER NOT NULL DEFAULT 60,
    enrolled_count INTEGER NOT NULL DEFAULT 0,
    program_status TEXT NOT NULL DEFAULT 'Admissions Open' CHECK (program_status IN (
        'Admissions Open',
        'Ongoing Batch',
        'Completed'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. MMTTP Enrolled Faculty Trainees & CAS Registry Table
CREATE TABLE IF NOT EXISTS public.mmttp_faculty_trainees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trainee_code TEXT NOT NULL UNIQUE,
    faculty_name TEXT NOT NULL,
    designation TEXT NOT NULL,
    department TEXT NOT NULL,
    orcid_or_vidwan_id TEXT NOT NULL,
    program_code TEXT NOT NULL,
    program_title TEXT NOT NULL,
    attendance_pct NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    mcq_assessment_score NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    capstone_pedagogy_submitted BOOLEAN NOT NULL DEFAULT TRUE,
    completion_status TEXT NOT NULL DEFAULT 'In Training' CHECK (completion_status IN (
        'CAS Certified',
        'Assessment Completed',
        'In Training'
    )),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. MMTTP NEP Capstone Micro-Teaching & Pedagogy Projects Table
CREATE TABLE IF NOT EXISTS public.mmttp_pedagogy_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_code TEXT NOT NULL UNIQUE,
    project_title TEXT NOT NULL,
    faculty_name TEXT NOT NULL,
    department TEXT NOT NULL,
    pedagogy_tool TEXT NOT NULL,
    peer_review_score NUMERIC(5, 2) NOT NULL DEFAULT 90.00,
    adoption_status TEXT NOT NULL DEFAULT 'Deployed in Curriculum' CHECK (adoption_status IN (
        'Deployed in Curriculum',
        'BoS Approved Pilot',
        'Peer Review Pending'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. MMTTP Cryptographic UGC CAS Promotion Certificates Table
CREATE TABLE IF NOT EXISTS public.mmttp_cas_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    trainee_code TEXT NOT NULL,
    faculty_name TEXT NOT NULL,
    vidwan_id TEXT NOT NULL,
    program_title TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'UGC-MMTTP NEP Orientation Certificate',
        'Guru-Dakshta FIP CAS Promotion Seal',
        '2-Week Refresher Course Grade-A Citation',
        'NAAC 6.3 Faculty Empowerment Audit'
    )),
    grade TEXT NOT NULL DEFAULT 'Grade A+' CHECK (grade IN ('Grade A+', 'Grade A', 'Grade B+')),
    cas_hours_certified INTEGER NOT NULL DEFAULT 48,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_mmttp_prog_track ON public.mmttp_nep_programs(track_category);
CREATE INDEX IF NOT EXISTS idx_mmttp_trainees_status ON public.mmttp_faculty_trainees(completion_status);
CREATE INDEX IF NOT EXISTS idx_mmttp_proj_status ON public.mmttp_pedagogy_projects(adoption_status);
CREATE INDEX IF NOT EXISTS idx_mmttp_certs_trainee ON public.mmttp_cas_certificates(trainee_code);

-- Row Level Security (RLS)
ALTER TABLE public.mmttp_institutional_center ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mmttp_nep_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mmttp_faculty_trainees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mmttp_pedagogy_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mmttp_cas_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable mmttp_institutional_center" ON public.mmttp_institutional_center;
    CREATE POLICY "Public viewable mmttp_institutional_center" ON public.mmttp_institutional_center FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable mmttp_nep_programs" ON public.mmttp_nep_programs;
    CREATE POLICY "Public viewable mmttp_nep_programs" ON public.mmttp_nep_programs FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable mmttp_faculty_trainees" ON public.mmttp_faculty_trainees;
    CREATE POLICY "Public viewable mmttp_faculty_trainees" ON public.mmttp_faculty_trainees FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable mmttp_pedagogy_projects" ON public.mmttp_pedagogy_projects;
    CREATE POLICY "Public viewable mmttp_pedagogy_projects" ON public.mmttp_pedagogy_projects FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable mmttp_cas_certificates" ON public.mmttp_cas_certificates;
    CREATE POLICY "Public viewable mmttp_cas_certificates" ON public.mmttp_cas_certificates FOR SELECT USING (true);
END $$;
