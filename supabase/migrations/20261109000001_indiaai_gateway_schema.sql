-- ============================================================================
-- Migration: 20261109000001_indiaai_gateway_schema.sql
-- Description: Smart Campus INDIAai Mission & National Supercomputing (NSM / PARAM)
--              Institutional AI Compute, AIKosh & Fellowship Gateway (Phase 74)
-- ============================================================================

-- 1. INDIAai & NSM Institutional Spoke Profile Table
CREATE TABLE IF NOT EXISTS public.indiaai_compute_node (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    node_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    node_tier TEXT NOT NULL DEFAULT 'MeitY INDIAai DataLab & NSM PARAM Spoke' CHECK (node_tier IN (
        'MeitY INDIAai DataLab & NSM PARAM Spoke',
        'AIRAWAT National AI Compute Node',
        'YUVAi Institutional Training Hub'
    )),
    linked_supercomputer TEXT NOT NULL DEFAULT 'PARAM Siddhi-AI / AIRAWAT (C-DAC Pune)',
    nodal_pi_name TEXT NOT NULL,
    nodal_pi_email TEXT NOT NULL,
    nodal_pi_phone TEXT NOT NULL,
    total_gpu_hours_sanctioned INTEGER NOT NULL DEFAULT 120000,
    gpu_hours_utilized INTEGER NOT NULL DEFAULT 74850,
    aikosh_datasets_published INTEGER NOT NULL DEFAULT 16,
    fellows_funded_count INTEGER NOT NULL DEFAULT 24,
    naac_innovation_score NUMERIC(5, 2) NOT NULL DEFAULT 99.40,
    node_status TEXT NOT NULL DEFAULT 'Active NSM Slurm Connected' CHECK (node_status IN (
        'Active NSM Slurm Connected',
        'GPU Quota Renewal Due',
        'Cluster Maintenance'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. INDIAai / NSM GPU Cluster Allocations & Slurm Partitions Table
CREATE TABLE IF NOT EXISTS public.indiaai_gpu_allocations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    allocation_code TEXT NOT NULL UNIQUE,
    cluster_partition_name TEXT NOT NULL,
    accelerator_model TEXT NOT NULL CHECK (accelerator_model IN (
        'NVIDIA H100 80GB SXM5',
        'NVIDIA A100 80GB NVLink',
        'NVIDIA L40S Inference Node',
        'C-DAC VEGA / Rudra AI Accelerator'
    )),
    gpu_count INTEGER NOT NULL DEFAULT 8,
    vram_gb INTEGER NOT NULL DEFAULT 640,
    assigned_project TEXT NOT NULL,
    principal_investigator TEXT NOT NULL,
    hours_allocated INTEGER NOT NULL DEFAULT 10000,
    hours_used INTEGER NOT NULL DEFAULT 0,
    queue_status TEXT NOT NULL DEFAULT 'Running Training Job' CHECK (queue_status IN (
        'Running Training Job',
        'Quota Active Ready',
        'Completed Epoch Run'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. INDIAai & YUVAi Fellowships Scholar Registry Table
CREATE TABLE IF NOT EXISTS public.indiaai_fellow_scholars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fellow_code TEXT NOT NULL UNIQUE,
    scholar_name TEXT NOT NULL,
    fellowship_track TEXT NOT NULL CHECK (fellowship_track IN (
        'INDIAai B.Tech Undergraduate Fellow',
        'INDIAai M.Tech Postgraduate Fellow',
        'INDIAai Doctoral Ph.D. Fellow',
        'YUVAi National Youth AI Innovator'
    )),
    department TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    research_problem_statement TEXT NOT NULL,
    monthly_fellowship_inr NUMERIC(10, 2) NOT NULL DEFAULT 25000.00,
    benchmark_score NUMERIC(5, 2) NOT NULL DEFAULT 90.00,
    status TEXT NOT NULL DEFAULT 'Active Fellowship' CHECK (status IN (
        'Active Fellowship',
        'Model Evaluated',
        'Graduated Fellow'
    )),
    dossier_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. AIKosh Indigenous Datasets & Sovereign Foundation Models Table
CREATE TABLE IF NOT EXISTS public.indiaai_aikosh_datasets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dataset_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    domain_sector TEXT NOT NULL CHECK (domain_sector IN (
        'Bhashini Indic NLP & Speech',
        'Precision Agriculture & Crop Vision',
        'Public Healthcare & Rural Radiology',
        'Smart Governance & Legal AI',
        'Climate Modelling & Monsoon Forecasting'
    )),
    indic_languages_supported TEXT NOT NULL,
    records_count INTEGER NOT NULL DEFAULT 0,
    license_type TEXT NOT NULL DEFAULT 'India Open Government License (IODL)',
    downloads_count INTEGER NOT NULL DEFAULT 0,
    registry_status TEXT NOT NULL DEFAULT 'Published on AIKosh' CHECK (registry_status IN (
        'Published on AIKosh',
        'C-DAC Quality Review',
        'Draft Dataset'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Cryptographic INDIAai & NSM HPC Quota Certificates Table
CREATE TABLE IF NOT EXISTS public.indiaai_compute_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    fellow_code TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'INDIAai National AI Fellowship Award',
        'NSM PARAM Supercomputing Compute Seal',
        'AIKosh Sovereign Dataset Contributor',
        'MeitY YUVAi Innovation Citation'
    )),
    gpu_hours_certified INTEGER NOT NULL DEFAULT 1500,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_indiaai_gpu_model ON public.indiaai_gpu_allocations(accelerator_model);
CREATE INDEX IF NOT EXISTS idx_indiaai_fellow_track ON public.indiaai_fellow_scholars(fellowship_track);
CREATE INDEX IF NOT EXISTS idx_indiaai_aikosh_domain ON public.indiaai_aikosh_datasets(domain_sector);
CREATE INDEX IF NOT EXISTS idx_indiaai_certs_fellow ON public.indiaai_compute_certificates(fellow_code);

-- Row Level Security (RLS)
ALTER TABLE public.indiaai_compute_node ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.indiaai_gpu_allocations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.indiaai_fellow_scholars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.indiaai_aikosh_datasets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.indiaai_compute_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable indiaai_compute_node" ON public.indiaai_compute_node;
    CREATE POLICY "Public viewable indiaai_compute_node" ON public.indiaai_compute_node FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable indiaai_gpu_allocations" ON public.indiaai_gpu_allocations;
    CREATE POLICY "Public viewable indiaai_gpu_allocations" ON public.indiaai_gpu_allocations FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable indiaai_fellow_scholars" ON public.indiaai_fellow_scholars;
    CREATE POLICY "Public viewable indiaai_fellow_scholars" ON public.indiaai_fellow_scholars FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable indiaai_aikosh_datasets" ON public.indiaai_aikosh_datasets;
    CREATE POLICY "Public viewable indiaai_aikosh_datasets" ON public.indiaai_aikosh_datasets FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable indiaai_compute_certificates" ON public.indiaai_compute_certificates;
    CREATE POLICY "Public viewable indiaai_compute_certificates" ON public.indiaai_compute_certificates FOR SELECT USING (true);
END $$;
