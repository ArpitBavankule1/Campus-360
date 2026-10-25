-- ============================================================================
-- Phase 60: Smart Campus National Apprenticeship Training Scheme (NATS 2.0)
-- & Industry Internship Gateway Schema
-- BOAT Regions, Student Enrolments, Industry Apprenticeship Contracts,
-- Monthly Stipend DBT Subsidies & National Apprenticeship Certificates (NAC)
-- ============================================================================

-- 1. NATS Institutional Profile
CREATE TABLE IF NOT EXISTS public.nats_institutional_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    nats_institution_code VARCHAR(64) NOT NULL UNIQUE, -- e.g. NATS-INST-MH-20419
    aishe_code VARCHAR(32) NOT NULL,
    boat_region VARCHAR(64) NOT NULL DEFAULT 'BOAT Western Region (Mumbai)',
    nodal_officer_name VARCHAR(128) NOT NULL,
    nodal_officer_email VARCHAR(128) NOT NULL,
    nodal_officer_phone VARCHAR(32) NOT NULL,
    establishment_category VARCHAR(64) NOT NULL DEFAULT 'Higher Education Institute (HEI)',
    enrolled_students_count INT NOT NULL DEFAULT 420,
    active_contracts_count INT NOT NULL DEFAULT 165,
    total_dbt_disbursed_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 48.60,
    partner_industries_count INT NOT NULL DEFAULT 42,
    compliance_score NUMERIC(5, 2) NOT NULL DEFAULT 96.50,
    portal_status VARCHAR(32) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. NATS Student Enrollments
CREATE TABLE IF NOT EXISTS public.nats_student_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    student_nats_id VARCHAR(64) NOT NULL UNIQUE, -- e.g. NAT-STU-2026-8841
    student_name VARCHAR(128) NOT NULL,
    apaar_id VARCHAR(32) NOT NULL,
    enrollment_roll VARCHAR(64) NOT NULL,
    discipline VARCHAR(128) NOT NULL,
    qualification_tier VARCHAR(64) NOT NULL DEFAULT 'Graduate Apprentice',
    passout_year INT NOT NULL DEFAULT 2026,
    bank_aadhaar_seeded BOOLEAN NOT NULL DEFAULT true,
    dossier_status VARCHAR(32) NOT NULL DEFAULT 'Verified',
    dossier_hash VARCHAR(64) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. NATS Apprenticeship Contracts
CREATE TABLE IF NOT EXISTS public.nats_apprenticeship_contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    contract_code VARCHAR(64) NOT NULL UNIQUE, -- e.g. NAT-CON-2026-3192
    student_id UUID REFERENCES public.nats_student_enrollments(id) ON DELETE SET NULL,
    establishment_name VARCHAR(128) NOT NULL,
    establishment_reg_no VARCHAR(64) NOT NULL,
    apprentice_category VARCHAR(64) NOT NULL DEFAULT 'Graduate Engineering',
    training_discipline VARCHAR(128) NOT NULL,
    duration_months INT NOT NULL DEFAULT 12,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    industry_stipend_monthly NUMERIC(10, 2) NOT NULL DEFAULT 10500.00,
    govt_dbt_share_monthly NUMERIC(10, 2) NOT NULL DEFAULT 4500.00,
    total_stipend_monthly NUMERIC(10, 2) NOT NULL DEFAULT 15000.00,
    contract_status VARCHAR(32) NOT NULL DEFAULT 'Active',
    boat_approval_ref VARCHAR(64) NOT NULL,
    industry_mentor_name VARCHAR(128) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. NATS Monthly Stipend Disbursements
CREATE TABLE IF NOT EXISTS public.nats_stipend_disbursements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    disbursement_code VARCHAR(64) NOT NULL UNIQUE, -- e.g. NAT-STIP-2026-104
    contract_id UUID REFERENCES public.nats_apprenticeship_contracts(id) ON DELETE CASCADE,
    pay_month_year VARCHAR(32) NOT NULL,
    attendance_days INT NOT NULL DEFAULT 26,
    total_stipend_claimed NUMERIC(10, 2) NOT NULL DEFAULT 15000.00,
    industry_share_paid NUMERIC(10, 2) NOT NULL DEFAULT 10500.00,
    dbt_govt_subsidy NUMERIC(10, 2) NOT NULL DEFAULT 4500.00,
    pfms_batch_ref VARCHAR(64) NOT NULL,
    disbursement_status VARCHAR(32) NOT NULL DEFAULT 'DBT_Credited',
    processed_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. NATS National Apprenticeship Certificate (NAC) Issuances
CREATE TABLE IF NOT EXISTS public.nats_certificate_issuances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    certificate_code VARCHAR(64) NOT NULL UNIQUE, -- e.g. NAT-NAC-2026-7718
    student_id UUID REFERENCES public.nats_student_enrollments(id) ON DELETE CASCADE,
    contract_id UUID REFERENCES public.nats_apprenticeship_contracts(id) ON DELETE SET NULL,
    certificate_type VARCHAR(64) NOT NULL DEFAULT 'National Apprenticeship Certificate (NAC)',
    final_grade VARCHAR(16) NOT NULL DEFAULT 'O',
    assessed_score_pct NUMERIC(5, 2) NOT NULL DEFAULT 92.50,
    boat_seal_signature VARCHAR(128) NOT NULL,
    qr_verification_hash VARCHAR(64) NOT NULL,
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    validity_status VARCHAR(32) NOT NULL DEFAULT 'Issued',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performant lookups
CREATE INDEX IF NOT EXISTS idx_nats_profiles_college ON public.nats_institutional_profiles(college_id);
CREATE INDEX IF NOT EXISTS idx_nats_students_college ON public.nats_student_enrollments(college_id);
CREATE INDEX IF NOT EXISTS idx_nats_students_status ON public.nats_student_enrollments(dossier_status);
CREATE INDEX IF NOT EXISTS idx_nats_contracts_college ON public.nats_apprenticeship_contracts(college_id);
CREATE INDEX IF NOT EXISTS idx_nats_contracts_student ON public.nats_apprenticeship_contracts(student_id);
CREATE INDEX IF NOT EXISTS idx_nats_contracts_status ON public.nats_apprenticeship_contracts(contract_status);
CREATE INDEX IF NOT EXISTS idx_nats_disbursements_contract ON public.nats_stipend_disbursements(contract_id);
CREATE INDEX IF NOT EXISTS idx_nats_certificates_student ON public.nats_certificate_issuances(student_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.nats_institutional_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nats_student_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nats_apprenticeship_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nats_stipend_disbursements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nats_certificate_issuances ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to view & manage NATS records
CREATE POLICY "Allow authenticated read on nats_institutional_profiles"
    ON public.nats_institutional_profiles FOR SELECT
    TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on nats_student_enrollments"
    ON public.nats_student_enrollments FOR SELECT
    TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on nats_apprenticeship_contracts"
    ON public.nats_apprenticeship_contracts FOR SELECT
    TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on nats_stipend_disbursements"
    ON public.nats_stipend_disbursements FOR SELECT
    TO authenticated USING (true);

CREATE POLICY "Allow authenticated read on nats_certificate_issuances"
    ON public.nats_certificate_issuances FOR SELECT
    TO authenticated USING (true);
