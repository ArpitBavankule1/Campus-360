-- ============================================================================
-- Migration: 20261110000001_ism_c2s_gateway_schema.sql
-- Description: Smart Campus India Semiconductor Mission (ISM) & Chips-to-Startup
--              (C2S) Institutional VLSI Design, EDA & Tape-Out Gateway (Phase 75)
-- ============================================================================

-- 1. ISM & C2S Institutional VLSI Center Profile Table
CREATE TABLE IF NOT EXISTS public.ism_c2s_lab_profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lab_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    lab_category TEXT NOT NULL DEFAULT 'MeitY C2S Category-II Institutional VLSI Lab' CHECK (lab_category IN (
        'MeitY C2S Category-I Lead Resource Center',
        'MeitY C2S Category-II Institutional VLSI Lab',
        'ISM Semiconductor Packaging & ATMP Spoke'
    )),
    sanctioned_grant_lakh NUMERIC(10, 2) NOT NULL DEFAULT 150.00,
    mentor_hub_institution TEXT NOT NULL DEFAULT 'C-DAC Bengaluru / IIT Madras SHAKTI Consortium',
    chief_investigator_name TEXT NOT NULL,
    chief_investigator_email TEXT NOT NULL,
    chief_investigator_phone TEXT NOT NULL,
    eda_seats_total INTEGER NOT NULL DEFAULT 120,
    eda_seats_active INTEGER NOT NULL DEFAULT 94,
    asic_tapeouts_submitted INTEGER NOT NULL DEFAULT 4,
    c2s_scholars_trained INTEGER NOT NULL DEFAULT 68,
    naac_research_score NUMERIC(5, 2) NOT NULL DEFAULT 99.60,
    lab_status TEXT NOT NULL DEFAULT 'Active ChipIN EDA Connected' CHECK (lab_status IN (
        'Active ChipIN EDA Connected',
        'MPW Shuttle Window Open',
        'PDK License Audit'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ChipIN Center EDA Software License Pools Table
CREATE TABLE IF NOT EXISTS public.ism_eda_license_pools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pool_code TEXT NOT NULL UNIQUE,
    tool_suite_name TEXT NOT NULL,
    eda_vendor TEXT NOT NULL CHECK (eda_vendor IN (
        'Synopsys Design & Verification Suite',
        'Cadence Virtuoso & Innovus PDK',
        'Siemens EDA Calibre & Tessent',
        'OpenLane / SkyWater Open-Source Flow'
    )),
    seats_licensed INTEGER NOT NULL DEFAULT 30,
    seats_in_use INTEGER NOT NULL DEFAULT 22,
    license_server_uri TEXT NOT NULL,
    target_process_node TEXT NOT NULL,
    pool_status TEXT NOT NULL DEFAULT 'License Server Online' CHECK (pool_status IN (
        'License Server Online',
        'Peak Utilization Throttled',
        'Scheduled Maintenance'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. ASIC & SoC MPW Shuttle Tape-Out Registry Table
CREATE TABLE IF NOT EXISTS public.ism_tapeout_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tapeout_code TEXT NOT NULL UNIQUE,
    chip_project_title TEXT NOT NULL,
    architecture_family TEXT NOT NULL,
    foundry_node TEXT NOT NULL CHECK (foundry_node IN (
        'SCL Mohali 180nm CMOS MPW',
        'TSMC 65nm / 28nm via Europractice-ISM',
        'IITB-SCL Mixed-Signal 180nm',
        'FPGA Prototyping & RISC-V Softcore'
    )),
    die_area_mm2 NUMERIC(6, 2) NOT NULL DEFAULT 4.50,
    lead_architect TEXT NOT NULL,
    gdsii_checksum TEXT NOT NULL,
    tapeout_stage TEXT NOT NULL DEFAULT 'RTL Verification & Synthesis' CHECK (tapeout_stage IN (
        'RTL Verification & Synthesis',
        'Place-and-Route & DRC/LVS Clean',
        'GDSII Submitted to SCL Foundry',
        'Fabricated Silicon Validated'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. C2S Manpower Training & VLSI Research Scholars Table
CREATE TABLE IF NOT EXISTS public.ism_vlsi_scholars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scholar_code TEXT NOT NULL UNIQUE,
    scholar_name TEXT NOT NULL,
    scholar_track TEXT NOT NULL CHECK (scholar_track IN (
        'C2S B.Tech VLSI Specialization Track',
        'C2S M.Tech Microelectronics Fellow',
        'C2S Ph.D. Semiconductor Research Scholar',
        'ISM ATMP Packaging & Testing Trainee'
    )),
    department TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    specialization_domain TEXT NOT NULL,
    monthly_stipend_inr NUMERIC(10, 2) NOT NULL DEFAULT 18000.00,
    drc_lvs_clean_score NUMERIC(5, 2) NOT NULL DEFAULT 92.00,
    status TEXT NOT NULL DEFAULT 'Active Tape-Out Track' CHECK (status IN (
        'Active Tape-Out Track',
        'GDSII Sign-Off Verified',
        'Graduated C2S Engineer'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. C2S Silicon Tape-Out & Semiconductor Competency Certificates Table
CREATE TABLE IF NOT EXISTS public.ism_silicon_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    scholar_code TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'MeitY C2S Silicon Tape-Out Citation',
        'ChipIN EDA Full-Custom IC Design Seal',
        'RISC-V VEGA / SHAKTI SoC Integrator',
        'ISM Semiconductor ATMP Proficiency'
    )),
    foundry_node_certified TEXT NOT NULL,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ism_eda_vendor ON public.ism_eda_license_pools(eda_vendor);
CREATE INDEX IF NOT EXISTS idx_ism_tapeout_foundry ON public.ism_tapeout_projects(foundry_node);
CREATE INDEX IF NOT EXISTS idx_ism_scholar_track ON public.ism_vlsi_scholars(scholar_track);
CREATE INDEX IF NOT EXISTS idx_ism_certs_scholar ON public.ism_silicon_certificates(scholar_code);

-- Row Level Security (RLS)
ALTER TABLE public.ism_c2s_lab_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ism_eda_license_pools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ism_tapeout_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ism_vlsi_scholars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ism_silicon_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable ism_c2s_lab_profile" ON public.ism_c2s_lab_profile;
    CREATE POLICY "Public viewable ism_c2s_lab_profile" ON public.ism_c2s_lab_profile FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ism_eda_license_pools" ON public.ism_eda_license_pools;
    CREATE POLICY "Public viewable ism_eda_license_pools" ON public.ism_eda_license_pools FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ism_tapeout_projects" ON public.ism_tapeout_projects;
    CREATE POLICY "Public viewable ism_tapeout_projects" ON public.ism_tapeout_projects FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ism_vlsi_scholars" ON public.ism_vlsi_scholars;
    CREATE POLICY "Public viewable ism_vlsi_scholars" ON public.ism_vlsi_scholars FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ism_silicon_certificates" ON public.ism_silicon_certificates;
    CREATE POLICY "Public viewable ism_silicon_certificates" ON public.ism_silicon_certificates FOR SELECT USING (true);
END $$;
