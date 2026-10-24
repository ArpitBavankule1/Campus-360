-- ============================================================================
-- Phase 59: Smart Campus Unnat Bharat Abhiyan (UBA) & Gram Panchayat
-- Rural Development Gateway Schema
-- Baseline Household Surveys, Village Development Plans (VDP),
-- Subject Expert Group (SEG) Tech Interventions & MoE Rural Grants
-- ============================================================================

-- 1. UBA Institutional Participating Institute (PI) Profile
CREATE TABLE IF NOT EXISTS public.uba_institutional_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    uba_pi_code VARCHAR(64) NOT NULL UNIQUE, -- e.g. UBA-PI-10492
    aishe_code VARCHAR(32) NOT NULL,
    coordinator_name VARCHAR(128) NOT NULL,
    coordinator_email VARCHAR(128) NOT NULL,
    coordinator_phone VARCHAR(32) NOT NULL,
    rci_name VARCHAR(128) NOT NULL DEFAULT 'IIT Bombay - Regional Coordinating Institute',
    nci_name VARCHAR(128) NOT NULL DEFAULT 'IIT Delhi - National Coordinating Institute',
    allocated_cluster_size INT NOT NULL DEFAULT 5,
    active_adopted_villages INT NOT NULL DEFAULT 5,
    total_surveys_completed INT NOT NULL DEFAULT 850,
    total_tech_projects INT NOT NULL DEFAULT 4,
    grant_sanctioned_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 7.50,
    grant_utilized_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 5.80,
    status VARCHAR(32) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. UBA Adopted Villages & Gram Panchayats
CREATE TABLE IF NOT EXISTS public.uba_adopted_villages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    village_code VARCHAR(64) NOT NULL UNIQUE,
    village_name VARCHAR(128) NOT NULL,
    gram_panchayat VARCHAR(128) NOT NULL,
    sub_district_taluka VARCHAR(128) NOT NULL,
    district VARCHAR(128) NOT NULL,
    state VARCHAR(128) NOT NULL,
    census_code VARCHAR(32) NOT NULL,
    total_households INT NOT NULL,
    total_population INT NOT NULL,
    adoption_date DATE NOT NULL DEFAULT CURRENT_DATE,
    sarpanch_name VARCHAR(128) NOT NULL,
    sarpanch_phone VARCHAR(32) NOT NULL,
    baseline_survey_status VARCHAR(32) NOT NULL DEFAULT 'In_Progress',
    surveyed_households INT NOT NULL DEFAULT 0,
    vdp_status VARCHAR(32) NOT NULL DEFAULT 'Draft',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. UBA Baseline Household Surveys
CREATE TABLE IF NOT EXISTS public.uba_household_surveys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    survey_code VARCHAR(64) NOT NULL UNIQUE,
    village_id UUID REFERENCES public.uba_adopted_villages(id) ON DELETE SET NULL,
    family_head_name VARCHAR(128) NOT NULL,
    household_members_count INT NOT NULL DEFAULT 4,
    primary_occupation VARCHAR(64) NOT NULL,
    drinking_water_source VARCHAR(64) NOT NULL,
    toilet_facility_status VARCHAR(32) NOT NULL DEFAULT 'Individual_Household_Latrine',
    energy_source VARCHAR(64) NOT NULL DEFAULT 'LPG_Ujjwala',
    annual_income_bracket VARCHAR(64) NOT NULL,
    primary_community_need VARCHAR(128) NOT NULL,
    surveyor_student_id VARCHAR(64) NOT NULL,
    survey_date DATE NOT NULL DEFAULT CURRENT_DATE,
    verification_status VARCHAR(32) NOT NULL DEFAULT 'Verified',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. UBA Technology Intervention Projects (SEG Themes)
CREATE TABLE IF NOT EXISTS public.uba_technology_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    project_code VARCHAR(64) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    seg_theme VARCHAR(64) NOT NULL, -- SUSTAINABLE_AGRICULTURE, WATER_RESOURCE_MANAGEMENT, etc.
    village_id UUID REFERENCES public.uba_adopted_villages(id) ON DELETE SET NULL,
    innovative_solution TEXT NOT NULL,
    sanctioned_amount_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 1.00,
    expenditure_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    target_beneficiary_families INT NOT NULL DEFAULT 120,
    approval_stage VARCHAR(32) NOT NULL DEFAULT 'Sanctioned',
    implementation_status VARCHAR(32) NOT NULL DEFAULT 'Pilot_Testing',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. UBA Grant Allocations & PFMS Seed Disbursals
CREATE TABLE IF NOT EXISTS public.uba_grant_allocations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    grant_code VARCHAR(64) NOT NULL UNIQUE,
    scheme_category VARCHAR(64) NOT NULL, -- VILLAGE_SURVEY_SEED_GRANT, SEG_TECH_CUSTOMIZATION, etc.
    sanction_order_ref VARCHAR(128) NOT NULL,
    sanction_date DATE NOT NULL,
    disbursed_amount_lakhs NUMERIC(10, 2) NOT NULL,
    spent_amount_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    pfms_payment_ref VARCHAR(64) NOT NULL,
    uc_submission_status VARCHAR(32) NOT NULL DEFAULT 'Audited',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.uba_institutional_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.uba_adopted_villages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.uba_household_surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.uba_technology_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.uba_grant_allocations ENABLE ROW LEVEL SECURITY;

-- Add RLS Policies for Authenticated & Public Access
CREATE POLICY "Allow public read access on uba_institutional_profiles"
    ON public.uba_institutional_profiles FOR SELECT USING (true);

CREATE POLICY "Allow public read access on uba_adopted_villages"
    ON public.uba_adopted_villages FOR SELECT USING (true);

CREATE POLICY "Allow public read access on uba_household_surveys"
    ON public.uba_household_surveys FOR SELECT USING (true);

CREATE POLICY "Allow public read access on uba_technology_projects"
    ON public.uba_technology_projects FOR SELECT USING (true);

CREATE POLICY "Allow public read access on uba_grant_allocations"
    ON public.uba_grant_allocations FOR SELECT USING (true);
