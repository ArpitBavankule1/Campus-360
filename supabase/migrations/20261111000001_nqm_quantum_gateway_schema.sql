-- ============================================================================
-- Migration: 20261111000001_nqm_quantum_gateway_schema.sql
-- Description: Smart Campus National Quantum Mission (NQM) & QSim
--              Institutional Quantum Computing & QKD Gateway (Phase 76)
-- ============================================================================

-- 1. NQM Institutional Thematic Spoke Profile Table
CREATE TABLE IF NOT EXISTS public.nqm_thematic_spoke (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    spoke_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    thematic_hub TEXT NOT NULL DEFAULT 'T-Hub Quantum Computing & NISQ Simulation' CHECK (thematic_hub IN (
        'T-Hub Quantum Computing & NISQ Simulation',
        'T-Hub Quantum Communications & QKD Networks',
        'T-Hub Quantum Sensing & NV-Diamond Metrology',
        'T-Hub Quantum Materials & Topological Devices'
    )),
    nodal_mentor_hub TEXT NOT NULL DEFAULT 'IISc Bengaluru / C-DAC QSim National Consortium',
    sanctioned_nqm_grant_lakh NUMERIC(10, 2) NOT NULL DEFAULT 240.00,
    principal_coordinator_name TEXT NOT NULL,
    principal_coordinator_email TEXT NOT NULL,
    principal_coordinator_phone TEXT NOT NULL,
    max_simulated_qubits INTEGER NOT NULL DEFAULT 32,
    qkd_fiber_span_km NUMERIC(6, 2) NOT NULL DEFAULT 42.50,
    active_quantum_scholars INTEGER NOT NULL DEFAULT 18,
    naac_research_score NUMERIC(5, 2) NOT NULL DEFAULT 99.70,
    spoke_status TEXT NOT NULL DEFAULT 'Active QSim & QKD Synchronized' CHECK (spoke_status IN (
        'Active QSim & QKD Synchronized',
        'Cryogenic Calibration Window',
        'NQM Grant Milestone Audit'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. QSim & NISQ Quantum Circuit Execution Queue Table
CREATE TABLE IF NOT EXISTS public.nqm_qsim_circuits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    circuit_code TEXT NOT NULL UNIQUE,
    experiment_title TEXT NOT NULL,
    algorithm_family TEXT NOT NULL,
    simulator_backend TEXT NOT NULL CHECK (simulator_backend IN (
        'C-DAC QSim MPI Statevector Cluster',
        'IISc-TIFR Superconducting Transmon 8Q',
        'Qiskit Aer GPU Tensor-Network Node',
        'Photonic Boson-Sampling Simulator'
    )),
    qubit_count INTEGER NOT NULL DEFAULT 16,
    circuit_depth INTEGER NOT NULL DEFAULT 128,
    fidelity_pct NUMERIC(5, 2) NOT NULL DEFAULT 98.40,
    lead_researcher TEXT NOT NULL,
    job_status TEXT NOT NULL DEFAULT 'Completed Statevector Run' CHECK (job_status IN (
        'Queued on QSim Cluster',
        'Running Entanglement Sweep',
        'Completed Statevector Run'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Quantum Key Distribution (QKD) Optical & Free-Space Testbeds Table
CREATE TABLE IF NOT EXISTS public.nqm_qkd_testbeds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    link_code TEXT NOT NULL UNIQUE,
    corridor_name TEXT NOT NULL,
    qkd_protocol TEXT NOT NULL CHECK (qkd_protocol IN (
        'BB84 Decoy-State Fiber QKD',
        'E91 Entanglement-Based QKD',
        'CV-QKD Gaussian Modulated Link',
        'ISRO-NQM Free-Space Satellite Downlink'
    )),
    optical_distance_km NUMERIC(6, 2) NOT NULL DEFAULT 25.00,
    secret_key_rate_kbps NUMERIC(7, 2) NOT NULL DEFAULT 18.50,
    qber_pct NUMERIC(4, 2) NOT NULL DEFAULT 1.45,
    link_status TEXT NOT NULL DEFAULT 'Entangled Link Locked' CHECK (link_status IN (
        'Entangled Link Locked',
        'Photon Alignment Calibration',
        'Maintenance Window'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. NQM Quantum Fellowships & Doctoral Scholars Registry Table
CREATE TABLE IF NOT EXISTS public.nqm_quantum_scholars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scholar_code TEXT NOT NULL UNIQUE,
    scholar_name TEXT NOT NULL,
    scholar_track TEXT NOT NULL CHECK (scholar_track IN (
        'NQM Post-Doctoral Quantum Fellow',
        'NQM Ph.D. Quantum Architecture Scholar',
        'DST Quantum-Enabled M.Tech Fellow',
        'UG Quantum Information Research Intern'
    )),
    department TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    research_topic TEXT NOT NULL,
    monthly_stipend_inr NUMERIC(10, 2) NOT NULL DEFAULT 31000.00,
    benchmark_fidelity_score NUMERIC(5, 2) NOT NULL DEFAULT 94.00,
    status TEXT NOT NULL DEFAULT 'Active NQM Fellow' CHECK (status IN (
        'Active NQM Fellow',
        'Circuit Fidelity Verified',
        'Graduated NQM Fellow'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. NQM Quantum Proficiency & Experiment Seals Table
CREATE TABLE IF NOT EXISTS public.nqm_quantum_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    scholar_code TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'DST NQM Quantum Computing Citation',
        'C-DAC QSim Algorithmic Fidelity Seal',
        'QKD Optical Security Testbed Credential',
        'NISQ Error-Mitigation Research Award'
    )),
    qubits_certified INTEGER NOT NULL DEFAULT 24,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_nqm_circuits_backend ON public.nqm_qsim_circuits(simulator_backend);
CREATE INDEX IF NOT EXISTS idx_nqm_qkd_protocol ON public.nqm_qkd_testbeds(qkd_protocol);
CREATE INDEX IF NOT EXISTS idx_nqm_scholars_track ON public.nqm_quantum_scholars(scholar_track);
CREATE INDEX IF NOT EXISTS idx_nqm_certs_scholar ON public.nqm_quantum_certificates(scholar_code);

-- Row Level Security (RLS)
ALTER TABLE public.nqm_thematic_spoke ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nqm_qsim_circuits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nqm_qkd_testbeds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nqm_quantum_scholars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nqm_quantum_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable nqm_thematic_spoke" ON public.nqm_thematic_spoke;
    CREATE POLICY "Public viewable nqm_thematic_spoke" ON public.nqm_thematic_spoke FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nqm_qsim_circuits" ON public.nqm_qsim_circuits;
    CREATE POLICY "Public viewable nqm_qsim_circuits" ON public.nqm_qsim_circuits FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nqm_qkd_testbeds" ON public.nqm_qkd_testbeds;
    CREATE POLICY "Public viewable nqm_qkd_testbeds" ON public.nqm_qkd_testbeds FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nqm_quantum_scholars" ON public.nqm_quantum_scholars;
    CREATE POLICY "Public viewable nqm_quantum_scholars" ON public.nqm_quantum_scholars FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable nqm_quantum_certificates" ON public.nqm_quantum_certificates;
    CREATE POLICY "Public viewable nqm_quantum_certificates" ON public.nqm_quantum_certificates FOR SELECT USING (true);
END $$;
