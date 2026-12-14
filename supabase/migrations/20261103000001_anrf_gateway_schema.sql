-- ============================================================================
-- Migration: 20261103000001_anrf_gateway_schema.sql
-- Description: Smart Campus Anusandhan National Research Foundation (ANRF),
--              PMRF Doctoral Fellowships & National Mega-Instrumentation Gateway (Phase 68)
-- ============================================================================

-- 1. Institutional ANRF Research & PMRF Nodal Cell Table
CREATE TABLE IF NOT EXISTS public.anrf_institutional_cell (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cell_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    pair_consortium_tier TEXT NOT NULL DEFAULT 'ANRF PAIR Hub-and-Spoke Lead' CHECK (
        pair_consortium_tier IN (
            'ANRF PAIR Hub-and-Spoke Lead',
            'ANRF Spoke Partner Institute',
            'PMRF Granting Nodal Center',
            'DST-SATHI National Cluster'
        )
    ),
    aishe_code TEXT NOT NULL DEFAULT 'C-48291',
    nodal_pi_name TEXT NOT NULL,
    nodal_pi_email TEXT NOT NULL,
    nodal_pi_phone TEXT NOT NULL,
    active_grants_count INTEGER NOT NULL DEFAULT 18,
    sanctioned_outlay_cr NUMERIC(8, 2) NOT NULL DEFAULT 14.85,
    active_pmrf_fellows INTEGER NOT NULL DEFAULT 12,
    naac_research_score NUMERIC(5, 2) NOT NULL DEFAULT 99.20,
    cell_status TEXT NOT NULL DEFAULT 'Active ANRF Accredited' CHECK (
        cell_status IN ('Active ANRF Accredited', 'PAB Audit Scheduled', 'Renewal Pending')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ANRF Sponsored Research Grants (CRG / PAIR / MAHA / ARG) Table
CREATE TABLE IF NOT EXISTS public.anrf_research_grants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    grant_code TEXT NOT NULL UNIQUE,
    project_title TEXT NOT NULL,
    program_track TEXT NOT NULL CHECK (
        program_track IN (
            'PAIR (Hub-and-Spoke Consortium)',
            'MAHA (EV & Clean Energy Mission)',
            'CRG (Core Research Grant)',
            'ARG (Advanced Research Grant)',
            'PMECRG (Early Career Research)'
        )
    ),
    principal_investigator TEXT NOT NULL,
    department TEXT NOT NULL,
    sanctioned_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 0,
    released_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 0,
    trl_target TEXT NOT NULL DEFAULT 'TRL 6 Prototype',
    duration_months INTEGER NOT NULL DEFAULT 36,
    grant_status TEXT NOT NULL DEFAULT 'Sanctioned Active' CHECK (
        grant_status IN ('Sanctioned Active', 'Tranche Released', 'Under Peer Review', 'Completed Audited')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. PMRF Doctoral & Early Career Fellows Registry Table
CREATE TABLE IF NOT EXISTS public.anrf_pmrf_fellows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pmrf_id TEXT NOT NULL UNIQUE,
    fellow_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    department TEXT NOT NULL,
    research_topic TEXT NOT NULL,
    supervisor_name TEXT NOT NULL,
    fellowship_tier TEXT NOT NULL DEFAULT 'PMRF Year-3 (₹75,000/mo)' CHECK (
        fellowship_tier IN (
            'PMRF Year-1/2 (₹70,000/mo)',
            'PMRF Year-3 (₹75,000/mo)',
            'PMRF Year-4/5 (₹80,000/mo)',
            'ANRF National Postdoc (NPDF)'
        )
    ),
    annual_contingency_lakhs NUMERIC(6, 2) NOT NULL DEFAULT 2.00,
    publications_count INTEGER NOT NULL DEFAULT 0,
    annual_review_score NUMERIC(5, 2) NOT NULL DEFAULT 92.00,
    status TEXT NOT NULL DEFAULT 'Active Fellow' CHECK (
        status IN ('Active Fellow', 'Annual Review Passed', 'Thesis Submitted', 'Awarded PhD')
    ),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ANRF-SATHI National Mega-Instrumentation & Shared Facilities Table
CREATE TABLE IF NOT EXISTS public.anrf_mega_facilities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    equipment_code TEXT NOT NULL UNIQUE,
    instrument_name TEXT NOT NULL,
    facility_cluster TEXT NOT NULL,
    custodian_faculty TEXT NOT NULL,
    next_calibration_date TIMESTAMPTZ NOT NULL,
    hourly_internal_fee NUMERIC(8, 2) NOT NULL DEFAULT 800.00,
    external_spoke_slots INTEGER NOT NULL DEFAULT 24,
    uptime_pct NUMERIC(5, 2) NOT NULL DEFAULT 98.50,
    status TEXT NOT NULL DEFAULT 'Operational' CHECK (status IN ('Operational', 'Calibration Window', 'High Demand')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Cryptographic ANRF Sanction Orders & PMRF Citations Table
CREATE TABLE IF NOT EXISTS public.anrf_sanction_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    reference_id TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    order_type TEXT NOT NULL CHECK (
        order_type IN (
            'ANRF Grant Sanction Order',
            'PMRF Doctoral Award Seal',
            'GFR 12-A Utilization Certificate',
            'SATHI Facility Accreditation'
        )
    ),
    sanctioned_amount_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 0,
    audit_score NUMERIC(5, 2) NOT NULL DEFAULT 98.00,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_anrf_grants_track ON public.anrf_research_grants(program_track);
CREATE INDEX IF NOT EXISTS idx_anrf_fellows_status ON public.anrf_pmrf_fellows(status);
CREATE INDEX IF NOT EXISTS idx_anrf_facilities_status ON public.anrf_mega_facilities(status);
CREATE INDEX IF NOT EXISTS idx_anrf_certs_ref ON public.anrf_sanction_certificates(reference_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.anrf_institutional_cell ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anrf_research_grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anrf_pmrf_fellows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anrf_mega_facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anrf_sanction_certificates ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated Read Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable anrf_institutional_cell" ON public.anrf_institutional_cell;
    CREATE POLICY "Public viewable anrf_institutional_cell" ON public.anrf_institutional_cell FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable anrf_research_grants" ON public.anrf_research_grants;
    CREATE POLICY "Public viewable anrf_research_grants" ON public.anrf_research_grants FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable anrf_pmrf_fellows" ON public.anrf_pmrf_fellows;
    CREATE POLICY "Public viewable anrf_pmrf_fellows" ON public.anrf_pmrf_fellows FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable anrf_mega_facilities" ON public.anrf_mega_facilities;
    CREATE POLICY "Public viewable anrf_mega_facilities" ON public.anrf_mega_facilities FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable anrf_sanction_certificates" ON public.anrf_sanction_certificates;
    CREATE POLICY "Public viewable anrf_sanction_certificates" ON public.anrf_sanction_certificates FOR SELECT USING (true);
END $$;
