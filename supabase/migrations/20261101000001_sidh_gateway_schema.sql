-- ============================================================================
-- Migration: 20261101000001_sidh_gateway_schema.sql
-- Description: Smart Campus Skill India Digital Hub (SIDH), NCVET & NSQF
--              Vocational Skill Credit Gateway (Phase 66)
-- ============================================================================

-- 1. Institutional Skill India Digital Hub (SIDH) Profile Table
CREATE TABLE IF NOT EXISTS public.sidh_skill_hub_profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hub_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL DEFAULT 'C-48291',
    nsdc_partner_id TEXT NOT NULL,
    ncvet_accreditation_tier TEXT NOT NULL DEFAULT 'Grade A+ Skill Hub (PMKVY 4.0)' CHECK (
        ncvet_accreditation_tier IN (
            'Grade A+ Skill Hub (PMKVY 4.0)',
            'NSDC Star Training Partner',
            'AICTE-KARMA Nodal Center',
            'Provisional Skill Hub'
        )
    ),
    nodal_officer_name TEXT NOT NULL,
    nodal_officer_email TEXT NOT NULL,
    nodal_officer_phone TEXT NOT NULL,
    sanctioned_intake INTEGER NOT NULL DEFAULT 320,
    active_learners_count INTEGER NOT NULL DEFAULT 294,
    placement_rate_pct NUMERIC(5, 2) NOT NULL DEFAULT 89.40,
    naac_vocational_score NUMERIC(5, 2) NOT NULL DEFAULT 98.90,
    hub_status TEXT NOT NULL DEFAULT 'Active NCVET Accredited' CHECK (
        hub_status IN ('Active NCVET Accredited', 'Inspection Scheduled', 'Renewal Pending')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NSQF-Aligned Qualification Packs & Micro-Skill Courses Table
CREATE TABLE IF NOT EXISTS public.sidh_nsqf_courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    qp_code TEXT NOT NULL UNIQUE,
    course_title TEXT NOT NULL,
    sector_council TEXT NOT NULL CHECK (
        sector_council IN (
            'IT-ITeS Sector Skill Council NASSCOM',
            'Electronics Sector Skills Council (ESSCI)',
            'Automotive Skills Development Council (ASDC)',
            'Skill Council for Green Jobs (SCGJ)',
            'Banking, Financial Services & Insurance (BFSI)',
            'Capital Goods & Strategic Skill Council'
        )
    ),
    scheme_type TEXT NOT NULL DEFAULT 'PMKVY 4.0 (Skill Hub)' CHECK (
        scheme_type IN (
            'PMKVY 4.0 (Skill Hub)',
            'NEP 2020 Skill Enhancement (SEC)',
            'NAPS Embedded Apprenticeship',
            'FutureSkills PRIME (MeitY-NASSCOM)'
        )
    ),
    nsqf_level TEXT NOT NULL DEFAULT 'Level 5.5' CHECK (
        nsqf_level IN ('Level 4.5', 'Level 5.0', 'Level 5.5', 'Level 6.0', 'Level 6.5', 'Level 7.0', 'Level 8.0')
    ),
    theory_hours INTEGER NOT NULL DEFAULT 90,
    practical_ojt_hours INTEGER NOT NULL DEFAULT 150,
    abc_credits INTEGER NOT NULL DEFAULT 4 CHECK (abc_credits IN (2, 3, 4, 6)),
    enrolled_learners INTEGER NOT NULL DEFAULT 0,
    lead_trainer_name TEXT NOT NULL,
    batch_status TEXT NOT NULL DEFAULT 'Active Cohort' CHECK (
        batch_status IN ('Active Cohort', 'Assessment Ready', 'Completed', 'Upcoming')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. SIDH Learner Enrollments & APAAR Skill Credit Ledger Table
CREATE TABLE IF NOT EXISTS public.sidh_learner_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sidh_learner_id TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate')),
    qp_code TEXT NOT NULL,
    course_title TEXT NOT NULL,
    nsqf_level TEXT NOT NULL DEFAULT 'Level 5.5',
    ekyc_verified BOOLEAN NOT NULL DEFAULT TRUE,
    hours_completed INTEGER NOT NULL DEFAULT 0,
    hours_required INTEGER NOT NULL DEFAULT 240,
    completion_pct NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    abc_credits_earned INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'In Training' CHECK (
        status IN ('In Training', 'OJT Placement', 'Assessment Ready', 'NSQF Certified')
    ),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Sector Skill Council (SSC) & NCVET Proctored Assessment Batches Table
CREATE TABLE IF NOT EXISTS public.sidh_assessment_batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_code TEXT NOT NULL UNIQUE,
    qp_code TEXT NOT NULL,
    course_title TEXT NOT NULL,
    assessing_body TEXT NOT NULL,
    assessor_name TEXT NOT NULL,
    assessment_date TIMESTAMPTZ NOT NULL,
    candidates_appeared INTEGER NOT NULL DEFAULT 0,
    candidates_passed INTEGER NOT NULL DEFAULT 0,
    pass_rate_pct NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    avg_score_pct NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Completed', 'Proctoring Live', 'Scheduled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Cryptographic NSQF Skill Passports & ABC Certificates Table
CREATE TABLE IF NOT EXISTS public.sidh_skill_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    sidh_learner_id TEXT NOT NULL,
    learner_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    qp_code TEXT NOT NULL,
    course_title TEXT NOT NULL,
    nsqf_level TEXT NOT NULL,
    abc_credits_banked INTEGER NOT NULL DEFAULT 4,
    theory_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    practical_viva_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    total_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    grade TEXT NOT NULL DEFAULT 'Distinction (O)' CHECK (
        grade IN ('Distinction (O)', 'First Class (A+)', 'Competent (A)')
    ),
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_sidh_courses_ssc ON public.sidh_nsqf_courses(sector_council);
CREATE INDEX IF NOT EXISTS idx_sidh_learners_qp ON public.sidh_learner_enrollments(qp_code);
CREATE INDEX IF NOT EXISTS idx_sidh_learners_status ON public.sidh_learner_enrollments(status);
CREATE INDEX IF NOT EXISTS idx_sidh_assessments_qp ON public.sidh_assessment_batches(qp_code);
CREATE INDEX IF NOT EXISTS idx_sidh_certs_learner ON public.sidh_skill_certificates(sidh_learner_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.sidh_skill_hub_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sidh_nsqf_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sidh_learner_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sidh_assessment_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sidh_skill_certificates ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated Read Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable sidh_skill_hub_profile" ON public.sidh_skill_hub_profile;
    CREATE POLICY "Public viewable sidh_skill_hub_profile" ON public.sidh_skill_hub_profile FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable sidh_nsqf_courses" ON public.sidh_nsqf_courses;
    CREATE POLICY "Public viewable sidh_nsqf_courses" ON public.sidh_nsqf_courses FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable sidh_learner_enrollments" ON public.sidh_learner_enrollments;
    CREATE POLICY "Public viewable sidh_learner_enrollments" ON public.sidh_learner_enrollments FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable sidh_assessment_batches" ON public.sidh_assessment_batches;
    CREATE POLICY "Public viewable sidh_assessment_batches" ON public.sidh_assessment_batches FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable sidh_skill_certificates" ON public.sidh_skill_certificates;
    CREATE POLICY "Public viewable sidh_skill_certificates" ON public.sidh_skill_certificates FOR SELECT USING (true);
END $$;
