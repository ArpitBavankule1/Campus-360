-- ============================================================================
-- Migration: 20261104000001_iks_gateway_schema.sql
-- Description: Smart Campus Indian Knowledge Systems (IKS - MoE & AICTE Cell),
--              NEP Heritage Courses & Rare Manuscript Gateway (Phase 69)
-- ============================================================================

-- 1. Institutional IKS (Indian Knowledge Systems) Nodal Cell Table
CREATE TABLE IF NOT EXISTS public.iks_institutional_cell (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cell_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    iks_tier TEXT NOT NULL DEFAULT 'MoE-AICTE IKS Nodal Center' CHECK (
        iks_tier IN (
            'MoE-AICTE IKS Nodal Center',
            'IKS Research & Bhasha Hub',
            'NEP Heritage Teaching Cell',
            'Provisional IKS Chapter'
        )
    ),
    aishe_code TEXT NOT NULL DEFAULT 'C-48291',
    coordinator_name TEXT NOT NULL,
    coordinator_email TEXT NOT NULL,
    coordinator_phone TEXT NOT NULL,
    iks_courses_offered INTEGER NOT NULL DEFAULT 14,
    enrolled_scholars_count INTEGER NOT NULL DEFAULT 640,
    manuscripts_digitized_count INTEGER NOT NULL DEFAULT 128,
    naac_iks_score NUMERIC(5, 2) NOT NULL DEFAULT 99.10,
    cell_status TEXT NOT NULL DEFAULT 'Active MoE-IKS Accredited' CHECK (
        cell_status IN ('Active MoE-IKS Accredited', 'Inspection Scheduled', 'Renewal Pending')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NEP 2020 Mandatory IKS Credit Courses Table
CREATE TABLE IF NOT EXISTS public.iks_nep_courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_code TEXT NOT NULL UNIQUE,
    course_title TEXT NOT NULL,
    iks_domain TEXT NOT NULL CHECK (
        iks_domain IN (
            'Computational Linguistics & Panini Grammar',
            'Vedic Mathematics & Astronomy',
            'Ayurveda, Rasashastra & Bio-Computing',
            'Bharatiya Architecture & Vastu Shilpa',
            'Ancient Metallurgy & Material Science',
            'Kautilya Arthashastra & Governance Ethics'
        )
    ),
    nep_credit_category TEXT NOT NULL DEFAULT 'IKS Mandatory (AEC/VAC)' CHECK (
        nep_credit_category IN (
            'IKS Mandatory (AEC/VAC)',
            'Multidisciplinary Minor (MDM)',
            'IKS Research Honors Track'
        )
    ),
    credits INTEGER NOT NULL DEFAULT 2 CHECK (credits IN (2, 3, 4)),
    semester_offered TEXT NOT NULL DEFAULT 'Sem III / IV',
    enrolled_students INTEGER NOT NULL DEFAULT 0,
    faculty_lead TEXT NOT NULL,
    course_status TEXT NOT NULL DEFAULT 'Active Cohort' CHECK (
        course_status IN ('Active Cohort', 'Syllabus Approved (BoS)', 'Upcoming')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. IKS Research Internships & Heritage Fellows Table
CREATE TABLE IF NOT EXISTS public.iks_research_internships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fellow_code TEXT NOT NULL UNIQUE,
    scholar_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    department TEXT NOT NULL,
    research_theme TEXT NOT NULL,
    mentor_name TEXT NOT NULL,
    stipend_monthly NUMERIC(10, 2) NOT NULL DEFAULT 12000.00,
    hours_logged INTEGER NOT NULL DEFAULT 0,
    hours_required INTEGER NOT NULL DEFAULT 180,
    completion_pct NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    status TEXT NOT NULL DEFAULT 'Active Intern' CHECK (
        status IN ('Active Intern', 'Field Research', 'Monograph Submitted', 'Certified Fellow')
    ),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Digitized Rare Manuscripts & Palm-Leaf Archives Table
CREATE TABLE IF NOT EXISTS public.iks_manuscript_archives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    archive_code TEXT NOT NULL UNIQUE,
    manuscript_title TEXT NOT NULL,
    script_language TEXT NOT NULL,
    era_century TEXT NOT NULL,
    subject_discipline TEXT NOT NULL,
    folio_count INTEGER NOT NULL DEFAULT 100,
    digitization_dpi INTEGER NOT NULL DEFAULT 600,
    ocr_transcribed_pct NUMERIC(5, 2) NOT NULL DEFAULT 85.00,
    access_status TEXT NOT NULL DEFAULT 'Open Scholar Access' CHECK (
        access_status IN ('Open Scholar Access', 'Conservation Lab', 'Digitization In Progress')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Cryptographic IKS Credit & Heritage Certificates Table
CREATE TABLE IF NOT EXISTS public.iks_heritage_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    scholar_code TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    course_or_project TEXT NOT NULL,
    iks_domain TEXT NOT NULL,
    credits_awarded INTEGER NOT NULL DEFAULT 2,
    score_pct NUMERIC(5, 2) NOT NULL DEFAULT 92.00,
    grade TEXT NOT NULL DEFAULT 'Outstanding (O)' CHECK (
        grade IN ('Outstanding (O)', 'Distinction (A+)', 'Proficient (A)')
    ),
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_iks_courses_domain ON public.iks_nep_courses(iks_domain);
CREATE INDEX IF NOT EXISTS idx_iks_interns_status ON public.iks_research_internships(status);
CREATE INDEX IF NOT EXISTS idx_iks_archives_status ON public.iks_manuscript_archives(access_status);
CREATE INDEX IF NOT EXISTS idx_iks_certs_scholar ON public.iks_heritage_certificates(scholar_code);

-- Enable Row Level Security (RLS)
ALTER TABLE public.iks_institutional_cell ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iks_nep_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iks_research_internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iks_manuscript_archives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iks_heritage_certificates ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated Read Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable iks_institutional_cell" ON public.iks_institutional_cell;
    CREATE POLICY "Public viewable iks_institutional_cell" ON public.iks_institutional_cell FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable iks_nep_courses" ON public.iks_nep_courses;
    CREATE POLICY "Public viewable iks_nep_courses" ON public.iks_nep_courses FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable iks_research_internships" ON public.iks_research_internships;
    CREATE POLICY "Public viewable iks_research_internships" ON public.iks_research_internships FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable iks_manuscript_archives" ON public.iks_manuscript_archives;
    CREATE POLICY "Public viewable iks_manuscript_archives" ON public.iks_manuscript_archives FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable iks_heritage_certificates" ON public.iks_heritage_certificates;
    CREATE POLICY "Public viewable iks_heritage_certificates" ON public.iks_heritage_certificates FOR SELECT USING (true);
END $$;
