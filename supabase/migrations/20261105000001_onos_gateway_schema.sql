-- ============================================================================
-- Migration: 20261105000001_onos_gateway_schema.sql
-- Description: Smart Campus One Nation One Subscription (ONOS — INFLIBNET),
--              Global Publisher Consortia & APC Open-Access Gateway (Phase 70)
-- ============================================================================

-- 1. ONOS Institutional Node & INFLIBNET Shibboleth Identity Profile
CREATE TABLE IF NOT EXISTS public.onos_institutional_node (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    node_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    node_tier TEXT NOT NULL DEFAULT 'ONOS Phase-1 Central & Autonomous Tier' CHECK (node_tier IN (
        'ONOS Phase-1 Central & Autonomous Tier',
        'State University INFLIBNET Member',
        'AICTE Technical Institution Node',
        'Medical & Life Sciences Consortia Node'
    )),
    inflibnet_ip_ranges TEXT NOT NULL,
    shibboleth_idp_entity TEXT NOT NULL,
    nodal_librarian_name TEXT NOT NULL,
    nodal_librarian_email TEXT NOT NULL,
    nodal_librarian_phone TEXT NOT NULL,
    subscribed_publishers_count INTEGER NOT NULL DEFAULT 30,
    total_journals_indexed INTEGER NOT NULL DEFAULT 13400,
    annual_downloads_count INTEGER NOT NULL DEFAULT 48920,
    apc_grant_sanctioned NUMERIC(12, 2) NOT NULL DEFAULT 1850000.00,
    naac_criterion_4_score NUMERIC(5, 2) NOT NULL DEFAULT 99.20,
    node_status TEXT NOT NULL DEFAULT 'Active INFLIBNET Verified' CHECK (node_status IN (
        'Active INFLIBNET Verified',
        'IP Audit Pending',
        'Renewal Scheduled'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ONOS Global Publisher Consortia Directory
CREATE TABLE IF NOT EXISTS public.onos_publisher_consortia (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    publisher_code TEXT NOT NULL UNIQUE,
    publisher_name TEXT NOT NULL,
    discipline_domain TEXT NOT NULL CHECK (discipline_domain IN (
        'Engineering, Computing & IEEE Standards',
        'Multidisciplinary STEM & Nature Portfolio',
        'ScienceDirect Physical & Life Sciences',
        'Chemical, Materials & Medical Sciences',
        'Computing Machinery & AI Proceedings',
        'Humanities, Economics & Social Sciences'
    )),
    journals_included_count INTEGER NOT NULL DEFAULT 0,
    impact_factor_median NUMERIC(4, 2) NOT NULL DEFAULT 3.50,
    sso_access_method TEXT NOT NULL DEFAULT 'INFED Shibboleth SSO + Campus IP',
    full_text_downloads_ytd INTEGER NOT NULL DEFAULT 0,
    portal_status TEXT NOT NULL DEFAULT 'Live Consortia Access' CHECK (portal_status IN (
        'Live Consortia Access',
        'Scheduled Maintenance',
        'Beta Indexing'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. ONOS Researcher Entitlements & INFED Remote Access Registry
CREATE TABLE IF NOT EXISTS public.onos_researcher_entitlements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entitlement_id TEXT NOT NULL UNIQUE,
    scholar_name TEXT NOT NULL,
    designation_role TEXT NOT NULL CHECK (designation_role IN (
        'Ph.D. Research Scholar',
        'Faculty Principal Investigator',
        'Post-Doctoral Fellow',
        'M.Tech / PG Researcher',
        'B.Tech Honours Scholar'
    )),
    department TEXT NOT NULL,
    apaar_or_orcid_id TEXT NOT NULL,
    email TEXT NOT NULL,
    publishers_activated INTEGER NOT NULL DEFAULT 30,
    articles_downloaded INTEGER NOT NULL DEFAULT 0,
    off_campus_remote_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    access_status TEXT NOT NULL DEFAULT 'Active INFED Remote' CHECK (access_status IN (
        'Active INFED Remote',
        'Campus IP Only',
        'Verification Pending'
    )),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ONOS Central Open-Access APC Reimbursements Ledger
CREATE TABLE IF NOT EXISTS public.onos_apc_reimbursements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    apc_claim_code TEXT NOT NULL UNIQUE,
    paper_title TEXT NOT NULL,
    author_name TEXT NOT NULL,
    doi TEXT NOT NULL,
    journal_name TEXT NOT NULL,
    publisher_name TEXT NOT NULL,
    q1_quartile_verified BOOLEAN NOT NULL DEFAULT TRUE,
    apc_amount_inr NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    disbursement_status TEXT NOT NULL DEFAULT 'Under INFLIBNET Audit' CHECK (disbursement_status IN (
        'Approved & Paid via ONOS Central Pool',
        'Under INFLIBNET Audit',
        'Submitted by Author'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. ONOS Cryptographic Scholar & Research Access Certificates
CREATE TABLE IF NOT EXISTS public.onos_access_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    entitlement_id TEXT NOT NULL,
    holder_name TEXT NOT NULL,
    apaar_or_orcid_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'ONOS INFED Remote Research Passport',
        'Q1 Open-Access APC Grant Citation',
        'INFLIBNET Top Institutional Contributor Seal',
        'NAAC Criterion 4.2 E-Consortia Compliance'
    )),
    downloads_certified INTEGER NOT NULL DEFAULT 0,
    apc_supported_inr NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_onos_pub_domain ON public.onos_publisher_consortia(discipline_domain);
CREATE INDEX IF NOT EXISTS idx_onos_ent_role ON public.onos_researcher_entitlements(designation_role);
CREATE INDEX IF NOT EXISTS idx_onos_apc_status ON public.onos_apc_reimbursements(disbursement_status);
CREATE INDEX IF NOT EXISTS idx_onos_certs_ent ON public.onos_access_certificates(entitlement_id);

-- Row Level Security (RLS)
ALTER TABLE public.onos_institutional_node ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onos_publisher_consortia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onos_researcher_entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onos_apc_reimbursements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onos_access_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable onos_institutional_node" ON public.onos_institutional_node;
    CREATE POLICY "Public viewable onos_institutional_node" ON public.onos_institutional_node FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable onos_publisher_consortia" ON public.onos_publisher_consortia;
    CREATE POLICY "Public viewable onos_publisher_consortia" ON public.onos_publisher_consortia FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable onos_researcher_entitlements" ON public.onos_researcher_entitlements;
    CREATE POLICY "Public viewable onos_researcher_entitlements" ON public.onos_researcher_entitlements FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable onos_apc_reimbursements" ON public.onos_apc_reimbursements;
    CREATE POLICY "Public viewable onos_apc_reimbursements" ON public.onos_apc_reimbursements FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable onos_access_certificates" ON public.onos_access_certificates;
    CREATE POLICY "Public viewable onos_access_certificates" ON public.onos_access_certificates FOR SELECT USING (true);
END $$;
