-- ============================================================================
-- Migration: 20261030000001_ncc_gateway_schema.sql
-- Description: Smart Campus National Cadet Corps (NCC), Defence Youth Wing
--              & Institutional Battalion Gateway (Phase 65)
-- ============================================================================

-- 1. NCC Institutional Battalion / Company Profile Table
CREATE TABLE IF NOT EXISTS public.ncc_battalion_unit (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    battalion_name TEXT NOT NULL,
    directorate_name TEXT NOT NULL DEFAULT 'Maharashtra Directorate',
    wing_type TEXT NOT NULL DEFAULT 'Army Wing' CHECK (wing_type IN ('Army Wing', 'Naval Wing', 'Air Wing', 'Composite Tri-Service')),
    ano_name TEXT NOT NULL,
    ano_rank TEXT NOT NULL DEFAULT 'Captain (ANO)',
    ano_email TEXT NOT NULL,
    ano_phone TEXT NOT NULL,
    sanctioned_cadet_strength INTEGER NOT NULL DEFAULT 160,
    enrolled_cadets_count INTEGER NOT NULL DEFAULT 148,
    annual_parade_attendance_rate NUMERIC(5, 2) NOT NULL DEFAULT 91.80,
    naac_extension_score NUMERIC(5, 2) NOT NULL DEFAULT 98.80,
    unit_status TEXT NOT NULL DEFAULT 'Active Commissioned' CHECK (unit_status IN ('Active Commissioned', 'Inspection Scheduled', 'Renewal Pending')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NCC Cadet Enrollments & Rank Progression Table
CREATE TABLE IF NOT EXISTS public.ncc_cadet_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    regimental_number TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    rank TEXT NOT NULL DEFAULT 'Cadet' CHECK (rank IN (
        'Cadet',
        'Lance Corporal (L/Cpl)',
        'Corporal (Cpl)',
        'Sergeant (Sgt)',
        'Company Quarter Master Sergeant (CQMS)',
        'Under Officer (UO)',
        'Senior Under Officer (SUO)'
    )),
    division TEXT NOT NULL DEFAULT 'Senior Division (SD)' CHECK (division IN ('Senior Division (SD)', 'Senior Wing (SW)')),
    wing TEXT NOT NULL DEFAULT 'Army Wing' CHECK (wing IN ('Army Wing', 'Naval Wing', 'Air Wing', 'Composite Tri-Service')),
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate')),
    apaar_id TEXT NOT NULL,
    blood_group TEXT NOT NULL DEFAULT 'O+',
    parades_attended INTEGER NOT NULL DEFAULT 0,
    parades_total INTEGER NOT NULL DEFAULT 40,
    attendance_pct NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
    eligible_for_b_cert BOOLEAN NOT NULL DEFAULT FALSE,
    eligible_for_c_cert BOOLEAN NOT NULL DEFAULT FALSE,
    status TEXT NOT NULL DEFAULT 'Active Cadet' CHECK (status IN ('Active Cadet', 'RDC Contingent', 'B-Cert Qualified', 'C-Cert Alumni')),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. NCC Parades, Weapon Training & Drill Sessions Table
CREATE TABLE IF NOT EXISTS public.ncc_parades_training (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parade_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'Drill & Ceremonial Parade',
        'Weapon Training (.22 Rifle Firing)',
        'Map Reading & Field Craft',
        'Disaster Management & First Aid',
        'Social Service & Community Action',
        'Obstacle Course & Physical Fitness'
    )),
    parade_date TIMESTAMPTZ NOT NULL,
    parade_ground TEXT NOT NULL,
    instructor_name TEXT NOT NULL,
    cadets_present INTEGER NOT NULL DEFAULT 0,
    drill_hours_awarded NUMERIC(5, 2) NOT NULL DEFAULT 4.00,
    remarks TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. NCC National & Annual Training Camps (ATC / RDC / TSC / EBSB) Table
CREATE TABLE IF NOT EXISTS public.ncc_national_camps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    camp_code TEXT NOT NULL UNIQUE,
    camp_title TEXT NOT NULL,
    camp_type TEXT NOT NULL CHECK (camp_type IN (
        'Annual Training Camp (ATC)',
        'Combined Annual Training Camp (CATC)',
        'Republic Day Camp (RDC Delhi)',
        'Thal Sainik Camp (TSC)',
        'Ek Bharat Shreshtha Bharat (EBSB)',
        'National Integration Camp (NIC)'
    )),
    location TEXT NOT NULL,
    start_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ NOT NULL,
    duration_days INTEGER NOT NULL DEFAULT 10,
    cadets_nominated INTEGER NOT NULL DEFAULT 0,
    sanctioned_messing_grant NUMERIC(12, 2) NOT NULL DEFAULT 45000.00,
    medal_tally_notes TEXT,
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Completed', 'Ongoing', 'Scheduled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. NCC 'B' & 'C' Certificate Examinations & Cryptographic Vault Table
CREATE TABLE IF NOT EXISTS public.ncc_certificate_examinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    regimental_number TEXT NOT NULL,
    cadet_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'NCC B Certificate',
        'NCC C Certificate',
        'RDC Rajpath Contingent Citation',
        'Best Cadet Directorate Medal'
    )),
    exam_year TEXT NOT NULL DEFAULT '2026',
    grading TEXT NOT NULL DEFAULT 'Alpha (A)' CHECK (grading IN ('Alpha (A)', 'Bravo (B)', 'Charlie (C)')),
    written_marks NUMERIC(5, 2) NOT NULL DEFAULT 0,
    practical_drill_marks NUMERIC(5, 2) NOT NULL DEFAULT 0,
    total_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_ncc_cadets_rank ON public.ncc_cadet_enrollments(rank);
CREATE INDEX IF NOT EXISTS idx_ncc_cadets_status ON public.ncc_cadet_enrollments(status);
CREATE INDEX IF NOT EXISTS idx_ncc_parades_category ON public.ncc_parades_training(category);
CREATE INDEX IF NOT EXISTS idx_ncc_camps_type ON public.ncc_national_camps(camp_type);
CREATE INDEX IF NOT EXISTS idx_ncc_certs_reg ON public.ncc_certificate_examinations(regimental_number);

-- Enable Row Level Security (RLS)
ALTER TABLE public.ncc_battalion_unit ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ncc_cadet_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ncc_parades_training ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ncc_national_camps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ncc_certificate_examinations ENABLE ROW LEVEL SECURITY;

-- Public/Authenticated Read Policies & Role-Secured Write Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable ncc_battalion_unit" ON public.ncc_battalion_unit;
    CREATE POLICY "Public viewable ncc_battalion_unit" ON public.ncc_battalion_unit FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ncc_cadet_enrollments" ON public.ncc_cadet_enrollments;
    CREATE POLICY "Public viewable ncc_cadet_enrollments" ON public.ncc_cadet_enrollments FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ncc_parades_training" ON public.ncc_parades_training;
    CREATE POLICY "Public viewable ncc_parades_training" ON public.ncc_parades_training FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ncc_national_camps" ON public.ncc_national_camps;
    CREATE POLICY "Public viewable ncc_national_camps" ON public.ncc_national_camps FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ncc_certificate_examinations" ON public.ncc_certificate_examinations;
    CREATE POLICY "Public viewable ncc_certificate_examinations" ON public.ncc_certificate_examinations FOR SELECT USING (true);
END $$;
