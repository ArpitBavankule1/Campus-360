-- ============================================================================
-- Migration: 20261106000001_ebsb_gateway_schema.sql
-- Description: Smart Campus Ek Bharat Shreshtha Bharat (EBSB) & Yuva Sangam
--              National Cultural Immersion & Pair-State Gateway (Phase 71)
-- ============================================================================

-- 1. EBSB Institutional Club & MoE Pair-State Registry
CREATE TABLE IF NOT EXISTS public.ebsb_institutional_club (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    club_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    home_state TEXT NOT NULL DEFAULT 'Maharashtra',
    paired_state TEXT NOT NULL DEFAULT 'Odisha',
    paired_nodal_institute TEXT NOT NULL,
    nodal_coordinator_name TEXT NOT NULL,
    nodal_coordinator_email TEXT NOT NULL,
    nodal_coordinator_phone TEXT NOT NULL,
    club_tier TEXT NOT NULL DEFAULT 'MoE Yuva Sangam Nodal Partner' CHECK (club_tier IN (
        'MoE Yuva Sangam Nodal Partner',
        'AICTE EBSB Model Club',
        'State Heritage Exchange Hub'
    )),
    enrolled_delegates_count INTEGER NOT NULL DEFAULT 185,
    yuva_sangam_delegations_count INTEGER NOT NULL DEFAULT 6,
    total_cultural_events INTEGER NOT NULL DEFAULT 24,
    naac_extension_score NUMERIC(5, 2) NOT NULL DEFAULT 99.10,
    club_status TEXT NOT NULL DEFAULT 'Active MoE-EBSB Accredited' CHECK (club_status IN (
        'Active MoE-EBSB Accredited',
        'Cohort Selection Open',
        'Renewal Scheduled'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. EBSB Pair-State Events & Five Pillars (5 Ps) Activities
CREATE TABLE IF NOT EXISTS public.ebsb_pair_state_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    pillar_category TEXT NOT NULL CHECK (pillar_category IN (
        'Parampara (Cultural Heritage & Arts)',
        'Paryatan (Tourism & Historical Immersion)',
        'Pragati (Development & Tech Showcase)',
        'Paraspar Sampark (People-to-People Connect)',
        'Prodyogiki (Bhasha Sangam & Innovation)'
    )),
    paired_state_focus TEXT NOT NULL DEFAULT 'Odisha',
    event_date TIMESTAMPTZ NOT NULL,
    venue TEXT NOT NULL,
    participants_count INTEGER NOT NULL DEFAULT 0,
    language_phrases_taught INTEGER NOT NULL DEFAULT 0,
    event_status TEXT NOT NULL DEFAULT 'Completed' CHECK (event_status IN (
        'Completed',
        'Ongoing',
        'Scheduled'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Yuva Sangam Student & Faculty Delegates Registry
CREATE TABLE IF NOT EXISTS public.ebsb_yuva_sangam_delegates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    delegate_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    delegate_role TEXT NOT NULL CHECK (delegate_role IN (
        'Student Youth Delegate',
        'Faculty Escort Officer',
        'EBSB Cultural Ambassador',
        'Student Nodal Coordinator'
    )),
    department TEXT NOT NULL,
    academic_year TEXT NOT NULL CHECK (academic_year IN (
        '1st Year',
        '2nd Year',
        '3rd Year',
        '4th Year',
        'Faculty / Staff'
    )),
    apaar_id TEXT NOT NULL,
    host_institution TEXT NOT NULL,
    immersion_cohort TEXT NOT NULL,
    days_completed INTEGER NOT NULL DEFAULT 7,
    paryatan_sites_visited INTEGER NOT NULL DEFAULT 6,
    selection_status TEXT NOT NULL DEFAULT 'Selected Final Cohort' CHECK (selection_status IN (
        'Immersion Completed',
        'Selected Final Cohort',
        'Shortlisted Interview'
    )),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Bhasha Sangam Mutual Regional Language & Phrasebook Bank
CREATE TABLE IF NOT EXISTS public.ebsb_bhasha_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entry_code TEXT NOT NULL UNIQUE,
    paired_language TEXT NOT NULL DEFAULT 'Odia',
    english_phrase TEXT NOT NULL,
    home_state_script TEXT NOT NULL,
    paired_state_script TEXT NOT NULL,
    phonetic_pronunciation TEXT NOT NULL,
    category_tag TEXT NOT NULL DEFAULT 'Greeting & Hospitality',
    verified_learners_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Cryptographic EBSB & Yuva Sangam National Unity Certificates
CREATE TABLE IF NOT EXISTS public.ebsb_unity_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    delegate_code TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'Yuva Sangam National Immersion Citation',
        'Bhasha Sangam Multilingual Ambassador',
        'EBSB Best Cultural Contingent Award',
        'NAAC 3.6 National Integration Seal'
    )),
    paired_state TEXT NOT NULL DEFAULT 'Odisha',
    immersion_hours INTEGER NOT NULL DEFAULT 60,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_ebsb_events_pillar ON public.ebsb_pair_state_events(pillar_category);
CREATE INDEX IF NOT EXISTS idx_ebsb_delegates_role ON public.ebsb_yuva_sangam_delegates(delegate_role);
CREATE INDEX IF NOT EXISTS idx_ebsb_bhasha_lang ON public.ebsb_bhasha_translations(paired_language);
CREATE INDEX IF NOT EXISTS idx_ebsb_certs_del ON public.ebsb_unity_certificates(delegate_code);

-- Row Level Security (RLS)
ALTER TABLE public.ebsb_institutional_club ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ebsb_pair_state_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ebsb_yuva_sangam_delegates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ebsb_bhasha_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ebsb_unity_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable ebsb_institutional_club" ON public.ebsb_institutional_club;
    CREATE POLICY "Public viewable ebsb_institutional_club" ON public.ebsb_institutional_club FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ebsb_pair_state_events" ON public.ebsb_pair_state_events;
    CREATE POLICY "Public viewable ebsb_pair_state_events" ON public.ebsb_pair_state_events FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ebsb_yuva_sangam_delegates" ON public.ebsb_yuva_sangam_delegates;
    CREATE POLICY "Public viewable ebsb_yuva_sangam_delegates" ON public.ebsb_yuva_sangam_delegates FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ebsb_bhasha_translations" ON public.ebsb_bhasha_translations;
    CREATE POLICY "Public viewable ebsb_bhasha_translations" ON public.ebsb_bhasha_translations FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable ebsb_unity_certificates" ON public.ebsb_unity_certificates;
    CREATE POLICY "Public viewable ebsb_unity_certificates" ON public.ebsb_unity_certificates FOR SELECT USING (true);
END $$;
