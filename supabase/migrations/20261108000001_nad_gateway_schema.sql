-- ============================================================================
-- Migration: 20261108000001_nad_gateway_schema.sql
-- Description: Smart Campus National Academic Depository (DigiLocker NAD) &
--              APAAR Blockchain Credential Verification Gateway (Phase 73)
-- ============================================================================

-- 1. DigiLocker NAD Institutional Issuer Profile Table
CREATE TABLE IF NOT EXISTS public.nad_institutional_issuer (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    issuer_id TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    issuer_tier TEXT NOT NULL DEFAULT 'MeitY NeGD Verified NAD Academic Issuer' CHECK (issuer_tier IN (
        'MeitY NeGD Verified NAD Academic Issuer',
        'Autonomous University DigiLocker Node',
        'AICTE Technical Credential Authority'
    )),
    nad_nodal_officer_name TEXT NOT NULL,
    nad_nodal_officer_email TEXT NOT NULL,
    nad_nodal_officer_phone TEXT NOT NULL,
    total_awards_pushed INTEGER NOT NULL DEFAULT 18420,
    apaar_linked_students_count INTEGER NOT NULL DEFAULT 4280,
    merkle_batches_anchored INTEGER NOT NULL DEFAULT 64,
    verifier_api_uptime_pct NUMERIC(5, 2) NOT NULL DEFAULT 99.95,
    issuer_status TEXT NOT NULL DEFAULT 'Active DigiLocker Production Sync' CHECK (issuer_status IN (
        'Active DigiLocker Production Sync',
        'Merkle Audit Scheduled',
        'API Key Rotation Required'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. NAD Official Academic Award Templates & Schemas Table
CREATE TABLE IF NOT EXISTS public.nad_award_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    schema_code TEXT NOT NULL UNIQUE,
    award_title TEXT NOT NULL,
    doc_type_category TEXT NOT NULL CHECK (doc_type_category IN (
        'Degree Certificate (DEGREE)',
        'Consolidated Marksheet (MARKSHEET)',
        'Provisional Passing Certificate (PROVISIONAL)',
        'Diploma / Exit Credential (DIPLOMA)',
        'Migration & Transfer Certificate (MIGRATION)'
    )),
    xml_schema_version TEXT NOT NULL DEFAULT 'NAD-XML-v4.2',
    total_issued_count INTEGER NOT NULL DEFAULT 0,
    digilocker_fetch_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    template_status TEXT NOT NULL DEFAULT 'Production Approved' CHECK (template_status IN (
        'Production Approved',
        'Draft Under UAT',
        'Deprecated'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. NAD Pushed Digital Academic Credentials Ledger Table
CREATE TABLE IF NOT EXISTS public.nad_pushed_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nad_uri TEXT NOT NULL UNIQUE,
    student_name TEXT NOT NULL,
    roll_number TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    program_name TEXT NOT NULL,
    graduation_year TEXT NOT NULL,
    cgpa_or_grade TEXT NOT NULL,
    doc_type TEXT NOT NULL,
    merkle_batch_id TEXT NOT NULL,
    sha256_digest TEXT NOT NULL,
    sync_status TEXT NOT NULL DEFAULT 'Synced to DigiLocker Vault' CHECK (sync_status IN (
        'Synced to DigiLocker Vault',
        'Queued for Batch Push',
        'Revoked / Superseded'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. NAD Third-Party Employer & University Verification Audit Logs Table
CREATE TABLE IF NOT EXISTS public.nad_employer_verifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    audit_code TEXT NOT NULL UNIQUE,
    verifier_organization TEXT NOT NULL,
    nad_uri TEXT NOT NULL,
    student_name TEXT NOT NULL,
    verification_channel TEXT NOT NULL CHECK (verification_channel IN (
        'API Setu / DigiLocker Pull API',
        'QR Cryptographic Offline Scan',
        'Foreign University WES / ECE Portal',
        'UPSC / SSC Statutory Verification'
    )),
    verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    verification_result TEXT NOT NULL DEFAULT 'Authentic Signature Match' CHECK (verification_result IN (
        'Authentic Signature Match',
        'Superseded Version Warning',
        'Hash Mismatch Blocked'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. NAD Cryptographic Blockchain Merkle Anchors & Compliance Seals Table
CREATE TABLE IF NOT EXISTS public.nad_merkle_anchors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    anchor_code TEXT NOT NULL UNIQUE,
    merkle_batch_id TEXT NOT NULL,
    records_count INTEGER NOT NULL DEFAULT 0,
    merkle_root_hash TEXT NOT NULL,
    anchor_network TEXT NOT NULL DEFAULT 'NIC National Blockchain (Vishwasya)',
    sealed_by_officer TEXT NOT NULL,
    sealed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Anchored Immutable' CHECK (status IN ('Anchored Immutable', 'Auditing')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_nad_creds_apaar ON public.nad_pushed_credentials(apaar_id);
CREATE INDEX IF NOT EXISTS idx_nad_creds_sync ON public.nad_pushed_credentials(sync_status);
CREATE INDEX IF NOT EXISTS idx_nad_verif_uri ON public.nad_employer_verifications(nad_uri);
CREATE INDEX IF NOT EXISTS idx_nad_anchors_batch ON public.nad_merkle_anchors(merkle_batch_id);

-- Row Level Security (RLS)
ALTER TABLE public.nad_institutional_issuer ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nad_award_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nad_pushed_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nad_employer_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nad_merkle_anchors ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable nad_institutional_issuer" ON public.nad_institutional_issuer;
    CREATE POLICY "Public viewable nad_institutional_issuer" ON public.nad_institutional_issuer FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nad_award_templates" ON public.nad_award_templates;
    CREATE POLICY "Public viewable nad_award_templates" ON public.nad_award_templates FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nad_pushed_credentials" ON public.nad_pushed_credentials;
    CREATE POLICY "Public viewable nad_pushed_credentials" ON public.nad_pushed_credentials FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nad_employer_verifications" ON public.nad_employer_verifications;
    CREATE POLICY "Public viewable nad_employer_verifications" ON public.nad_employer_verifications FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nad_merkle_anchors" ON public.nad_merkle_anchors;
    CREATE POLICY "Public viewable nad_merkle_anchors" ON public.nad_merkle_anchors FOR SELECT USING (true);
END $$;
