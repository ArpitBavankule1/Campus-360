-- ============================================================================
-- Migration: 20261029000001_nsp_gateway_schema.sql
-- Description: Smart Campus National Scholarship Portal (NSP 2.0)
--              & Central Welfare Direct Benefit Transfer (DBT) Gateway (Phase 64)
-- ============================================================================

-- 1. NSP Institutional Profile & Nodal Officer Table
CREATE TABLE IF NOT EXISTS public.nsp_institutional_profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_aishe_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    nodal_officer_name TEXT NOT NULL,
    nodal_officer_designation TEXT NOT NULL DEFAULT 'Institute Nodal Officer (INO) & Associate Dean',
    nodal_officer_email TEXT NOT NULL,
    nodal_officer_phone TEXT NOT NULL,
    institutional_tier TEXT NOT NULL DEFAULT 'Premier Tier-1' CHECK (institutional_tier IN ('Premier Tier-1', 'Tier-2 College', 'Autonomous Institute', 'Deemed University')),
    total_applications_verified INTEGER NOT NULL DEFAULT 420,
    total_disbursed_amount NUMERIC(14, 2) NOT NULL DEFAULT 14500000.00,
    naac_criterion_5_1_score NUMERIC(5, 2) NOT NULL DEFAULT 98.40,
    registration_status TEXT NOT NULL DEFAULT 'Verified Active' CHECK (registration_status IN ('Pending Authorization', 'Verified Active', 'Renewal Required')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NSP Scholarship Schemes Repository Table
CREATE TABLE IF NOT EXISTS public.nsp_scholarship_schemes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scheme_code TEXT NOT NULL UNIQUE,
    scheme_name TEXT NOT NULL,
    ministry_department TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'Girls In STEM (AICTE Pragati)',
        'Differently-Abled (AICTE Saksham)',
        'Orphan / Martyr Wards (AICTE Swanath)',
        'Central Sector Scheme (CSSS)',
        'Post-Matric SC/ST/OBC Welfare',
        'Merit-cum-Means Minority'
    )),
    annual_grant_per_student NUMERIC(10, 2) NOT NULL,
    application_deadline TIMESTAMPTZ NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    total_beneficiaries_enrolled INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. NSP Student Applications & Aadhaar FaceRD Table
CREATE TABLE IF NOT EXISTS public.nsp_student_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id TEXT NOT NULL UNIQUE,
    student_name TEXT NOT NULL,
    roll_number TEXT NOT NULL,
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate')),
    apaar_id TEXT NOT NULL,
    scheme_code TEXT NOT NULL,
    scheme_name TEXT NOT NULL,
    parental_annual_income NUMERIC(10, 2) NOT NULL,
    aadhaar_seeded_bank_name TEXT NOT NULL,
    biometric_facerd_verified BOOLEAN NOT NULL DEFAULT TRUE,
    verification_stage TEXT NOT NULL DEFAULT 'College Level Verified' CHECK (verification_stage IN (
        'Application Submitted',
        'College Level Verified',
        'State Nodal Approved',
        'Ministry Sanctioned',
        'PFMS DBT Disbursed'
    )),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. NSP PFMS Direct Benefit Transfer (DBT) Disbursements Table
CREATE TABLE IF NOT EXISTS public.nsp_pfms_dbt_disbursements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id TEXT NOT NULL UNIQUE,
    application_id TEXT NOT NULL,
    student_name TEXT NOT NULL,
    utr_number TEXT NOT NULL UNIQUE,
    disbursed_amount NUMERIC(10, 2) NOT NULL,
    disbursement_date TIMESTAMPTZ NOT NULL,
    central_share_amount NUMERIC(10, 2) NOT NULL,
    state_share_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
    pfms_status TEXT NOT NULL DEFAULT 'Credited via PFMS DBT' CHECK (pfms_status IN ('Payment Initiated', 'Credited via PFMS DBT', 'Aadhaar Seeding Failure')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. NSP Compliance Certificates & Citations Table
CREATE TABLE IF NOT EXISTS public.nsp_compliance_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    application_id TEXT NOT NULL,
    student_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    scheme_name TEXT NOT NULL,
    academic_session TEXT NOT NULL DEFAULT '2026-27',
    total_scholarship_amount NUMERIC(10, 2) NOT NULL,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_nsp_apps_scheme ON public.nsp_student_applications(scheme_code);
CREATE INDEX IF NOT EXISTS idx_nsp_apps_stage ON public.nsp_student_applications(verification_stage);
CREATE INDEX IF NOT EXISTS idx_nsp_dbt_app ON public.nsp_pfms_dbt_disbursements(application_id);
CREATE INDEX IF NOT EXISTS idx_nsp_certs_app ON public.nsp_compliance_certificates(application_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.nsp_institutional_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nsp_scholarship_schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nsp_student_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nsp_pfms_dbt_disbursements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nsp_compliance_certificates ENABLE ROW LEVEL SECURITY;

-- Standard Public/Authenticated Read Access Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable nsp_institutional_profile" ON public.nsp_institutional_profile;
    CREATE POLICY "Public viewable nsp_institutional_profile" ON public.nsp_institutional_profile FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nsp_scholarship_schemes" ON public.nsp_scholarship_schemes;
    CREATE POLICY "Public viewable nsp_scholarship_schemes" ON public.nsp_scholarship_schemes FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nsp_student_applications" ON public.nsp_student_applications;
    CREATE POLICY "Public viewable nsp_student_applications" ON public.nsp_student_applications FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nsp_pfms_dbt_disbursements" ON public.nsp_pfms_dbt_disbursements;
    CREATE POLICY "Public viewable nsp_pfms_dbt_disbursements" ON public.nsp_pfms_dbt_disbursements FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nsp_compliance_certificates" ON public.nsp_compliance_certificates;
    CREATE POLICY "Public viewable nsp_compliance_certificates" ON public.nsp_compliance_certificates FOR SELECT USING (true);
END $$;
