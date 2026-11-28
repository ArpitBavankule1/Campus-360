-- ============================================================================
-- Migration: 20261028000001_nss_gateway_schema.sql
-- Description: Smart Campus National Service Scheme (NSS)
--              & Youth Social Action Gateway Schema (Phase 63)
-- ============================================================================

-- 1. NSS Institutional Unit & Leadership Table
CREATE TABLE IF NOT EXISTS public.nss_institutional_unit (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_code TEXT NOT NULL UNIQUE,
    university_affiliation TEXT NOT NULL,
    college_name TEXT NOT NULL,
    programme_officer_name TEXT NOT NULL,
    programme_officer_designation TEXT NOT NULL DEFAULT 'NSS Programme Officer & Assistant Professor',
    programme_officer_email TEXT NOT NULL,
    programme_officer_phone TEXT NOT NULL,
    unit_tier TEXT NOT NULL DEFAULT 'Unit-2 (200 Volunteers)' CHECK (unit_tier IN ('Unit-1 (100 Volunteers)', 'Unit-2 (200 Volunteers)', 'Autonomous Mega Unit (300 Volunteers)')),
    sanctioned_volunteer_quota INTEGER NOT NULL DEFAULT 200,
    enrolled_volunteers_count INTEGER NOT NULL DEFAULT 200,
    adopted_village_name TEXT NOT NULL DEFAULT 'Shivaji Nagar Gram Panchayat',
    annual_grants_received NUMERIC(12, 2) NOT NULL DEFAULT 45000.00,
    naac_extension_score NUMERIC(5, 2) NOT NULL DEFAULT 98.60,
    registration_status TEXT NOT NULL DEFAULT 'Active Recognized' CHECK (registration_status IN ('Active Recognized', 'Renewal Pending', 'Suspended')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NSS Volunteer Enrollments & Service Ledger Table
CREATE TABLE IF NOT EXISTS public.nss_volunteer_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    volunteer_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    roll_number TEXT NOT NULL,
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate')),
    email TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    blood_group TEXT NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    regular_hours_logged INTEGER NOT NULL DEFAULT 0,
    special_camp_attended BOOLEAN NOT NULL DEFAULT FALSE,
    special_camp_hours INTEGER NOT NULL DEFAULT 0,
    total_service_hours INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Enrolled Active' CHECK (status IN (
        'Enrolled Active',
        'Completed 120h',
        'Completed 240h (Eligible for Certificate)',
        'Alumni Volunteer'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. NSS Regular Activities & Community Projects Table
CREATE TABLE IF NOT EXISTS public.nss_regular_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    activity_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'Swachh Bharat Cleanliness',
        'Tree Plantation Drive',
        'Blood Donation Camp',
        'Health & Hygiene Awareness',
        'Disaster Relief & Aid',
        'Voter Awareness & Democracy',
        'National Integration & EBSB'
    )),
    activity_date TIMESTAMPTZ NOT NULL,
    location TEXT NOT NULL,
    service_hours_awarded INTEGER NOT NULL DEFAULT 4,
    volunteers_participated INTEGER NOT NULL DEFAULT 0,
    beneficiaries_served INTEGER NOT NULL DEFAULT 0,
    saplings_planted INTEGER NOT NULL DEFAULT 0,
    blood_units_collected INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. NSS Special 7-Day Residential Camps Table
CREATE TABLE IF NOT EXISTS public.nss_special_camps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    camp_code TEXT NOT NULL UNIQUE,
    camp_title TEXT NOT NULL,
    adopted_village TEXT NOT NULL,
    start_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ NOT NULL,
    duration_days INTEGER NOT NULL DEFAULT 7,
    camp_theme TEXT NOT NULL,
    total_volunteers INTEGER NOT NULL DEFAULT 50,
    community_asset_created TEXT NOT NULL,
    sanctioned_budget NUMERIC(10, 2) NOT NULL DEFAULT 22500.00,
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'Camp in Progress', 'Successfully Completed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. NSS Certificate Issuances Table
CREATE TABLE IF NOT EXISTS public.nss_certificate_issuances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    volunteer_code TEXT NOT NULL,
    volunteer_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        '240 Hours Merit Service Certificate',
        'Special Camp Completion Certificate',
        'Best NSS Volunteer Award',
        'Republic Day Parade Camp Citation',
        'Blood Donor Savior Medal'
    )),
    total_hours_certified INTEGER NOT NULL,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for Rapid Querying
CREATE INDEX IF NOT EXISTS idx_nss_volunteers_dept ON public.nss_volunteer_enrollments(department);
CREATE INDEX IF NOT EXISTS idx_nss_volunteers_status ON public.nss_volunteer_enrollments(status);
CREATE INDEX IF NOT EXISTS idx_nss_activities_cat ON public.nss_regular_activities(category);
CREATE INDEX IF NOT EXISTS idx_nss_activities_date ON public.nss_regular_activities(activity_date);
CREATE INDEX IF NOT EXISTS idx_nss_camps_village ON public.nss_special_camps(adopted_village);
CREATE INDEX IF NOT EXISTS idx_nss_certs_vol ON public.nss_certificate_issuances(volunteer_code);

-- Enable Row Level Security (RLS)
ALTER TABLE public.nss_institutional_unit ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nss_volunteer_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nss_regular_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nss_special_camps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nss_certificate_issuances ENABLE ROW LEVEL SECURITY;

-- Standard Public/Authenticated Read Access Policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable nss_institutional_unit" ON public.nss_institutional_unit;
    CREATE POLICY "Public viewable nss_institutional_unit" ON public.nss_institutional_unit FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nss_volunteer_enrollments" ON public.nss_volunteer_enrollments;
    CREATE POLICY "Public viewable nss_volunteer_enrollments" ON public.nss_volunteer_enrollments FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nss_regular_activities" ON public.nss_regular_activities;
    CREATE POLICY "Public viewable nss_regular_activities" ON public.nss_regular_activities FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nss_special_camps" ON public.nss_special_camps;
    CREATE POLICY "Public viewable nss_special_camps" ON public.nss_special_camps FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nss_certificate_issuances" ON public.nss_certificate_issuances;
    CREATE POLICY "Public viewable nss_certificate_issuances" ON public.nss_certificate_issuances FOR SELECT USING (true);
END $$;
