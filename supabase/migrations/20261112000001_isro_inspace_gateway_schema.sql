-- ============================================================================
-- Migration: 20261112000001_isro_inspace_gateway_schema.sql
-- Description: Smart Campus ISRO-RESPOND, IN-SPACe Academic CubeSat &
--              NavIC/Bhuvan Geospatial Gateway (Phase 77)
-- ============================================================================

-- 1. ISRO S-TIC & IN-SPACe Institutional Cell Profile Table
CREATE TABLE IF NOT EXISTS public.isro_inspace_cell (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cell_code TEXT NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    aishe_code TEXT NOT NULL,
    cell_tier TEXT NOT NULL DEFAULT 'ISRO Space Technology Incubation Cell (S-TIC)' CHECK (cell_tier IN (
        'ISRO Space Technology Incubation Cell (S-TIC)',
        'ISRO-RESPOND Institutional Nodal Center',
        'IN-SPACe Academic CubeSat & POEM Spoke'
    )),
    nodal_isro_center TEXT NOT NULL DEFAULT 'VSSC Thiruvananthapuram / URSC Bengaluru / SAC Ahmedabad',
    inspace_auth_id TEXT NOT NULL DEFAULT 'INSPACE-ACAD-2026-084',
    respond_grant_lakh NUMERIC(10, 2) NOT NULL DEFAULT 185.00,
    principal_investigator_name TEXT NOT NULL,
    principal_investigator_email TEXT NOT NULL,
    principal_investigator_phone TEXT NOT NULL,
    cubesat_missions_active INTEGER NOT NULL DEFAULT 3,
    navic_stations_online INTEGER NOT NULL DEFAULT 2,
    spacetech_scholars_count INTEGER NOT NULL DEFAULT 22,
    naac_research_score NUMERIC(5, 2) NOT NULL DEFAULT 99.80,
    cell_status TEXT NOT NULL DEFAULT 'IN-SPACe Telemetry Online' CHECK (cell_status IN (
        'IN-SPACe Telemetry Online',
        'Thermovac Readiness Review',
        'POEM Manifest Integration'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Student CubeSat & Hosted Orbital Payload Missions Table
CREATE TABLE IF NOT EXISTS public.isro_cubesat_missions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mission_code TEXT NOT NULL UNIQUE,
    mission_name TEXT NOT NULL,
    payload_architecture TEXT NOT NULL,
    orbit_class TEXT NOT NULL CHECK (orbit_class IN (
        'PSLV POEM Hosted Orbital Payload',
        'SSLV 3U / 6U Student CubeSat',
        'IN-SPACe Sub-Orbital Sounding Rocket',
        'High-Altitude Stratospheric CanSat'
    )),
    dry_mass_kg NUMERIC(6, 2) NOT NULL DEFAULT 3.40,
    telemetry_band TEXT NOT NULL DEFAULT 'S-Band 2.2 GHz / UHF',
    lead_engineer TEXT NOT NULL,
    mission_gate TEXT NOT NULL DEFAULT 'CDR & Thermovac Clean' CHECK (mission_gate IN (
        'PDR Concept & Link Budget',
        'CDR & Thermovac Clean',
        'IN-SPACe Flight Clearance',
        'POEM / SSLV Orbital Telemetry Active'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. NavIC (IRNSS) & Bhuvan Earth Observation Telemetry Feeds Table
CREATE TABLE IF NOT EXISTS public.isro_navic_bhuvan_feeds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feed_code TEXT NOT NULL UNIQUE,
    station_name TEXT NOT NULL,
    geospatial_stream TEXT NOT NULL CHECK (geospatial_stream IN (
        'NavIC L5 / S-Band Dual-Freq GNSS Station',
        'NRSC Bhuvan LULC & Crop GIS Feed',
        'MOSDAC Cyclone & Atmospheric Telemetry',
        'ISRO-Cartosat Campus Digital Elevation Sync'
    )),
    carrier_snr_dbhz NUMERIC(5, 2) NOT NULL DEFAULT 46.80,
    spatial_resolution_m NUMERIC(6, 2) NOT NULL DEFAULT 1.50,
    uptime_pct NUMERIC(5, 2) NOT NULL DEFAULT 99.60,
    feed_status TEXT NOT NULL DEFAULT 'NavIC Lock Synchronized' CHECK (feed_status IN (
        'NavIC Lock Synchronized',
        'Ephemeris Calibration',
        'Ground Antenna Maintenance'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. IN-SPACe & ISRO-RESPOND SpaceTech Scholars Registry Table
CREATE TABLE IF NOT EXISTS public.isro_spacetech_scholars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scholar_code TEXT NOT NULL UNIQUE,
    scholar_name TEXT NOT NULL,
    scholar_track TEXT NOT NULL CHECK (scholar_track IN (
        'ISRO-RESPOND Doctoral Fellow',
        'IN-SPACe CubeSat GNC M.Tech Fellow',
        'NavIC SDR & RF Payload Researcher',
        'UG Orbital Systems Student Lead'
    )),
    department TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    subsystem_focus TEXT NOT NULL,
    monthly_stipend_inr NUMERIC(10, 2) NOT NULL DEFAULT 31000.00,
    flight_readiness_score NUMERIC(5, 2) NOT NULL DEFAULT 94.00,
    status TEXT NOT NULL DEFAULT 'Active SpaceTech Fellow' CHECK (status IN (
        'Active SpaceTech Fellow',
        'Thermovac & CDR Verified',
        'Flight Heritage Alumni'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. ISRO Flight Heritage & IN-SPACe Payload Credentials Table
CREATE TABLE IF NOT EXISTS public.isro_flight_certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_code TEXT NOT NULL UNIQUE,
    scholar_code TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    apaar_id TEXT NOT NULL,
    certificate_type TEXT NOT NULL CHECK (certificate_type IN (
        'IN-SPACe CubeSat Flight Readiness Citation',
        'ISRO-RESPOND Space Research Investigator Seal',
        'NavIC Dual-Frequency Receiver Calibration Award',
        'PSLV POEM Orbital Telemetry Contributor'
    )),
    mission_code_certified TEXT NOT NULL,
    issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qr_payload TEXT NOT NULL,
    verification_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Issued Active' CHECK (status IN ('Issued Active', 'Revoked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_isro_missions_orbit ON public.isro_cubesat_missions(orbit_class);
CREATE INDEX IF NOT EXISTS idx_isro_feeds_stream ON public.isro_navic_bhuvan_feeds(geospatial_stream);
CREATE INDEX IF NOT EXISTS idx_isro_scholars_track ON public.isro_spacetech_scholars(scholar_track);
CREATE INDEX IF NOT EXISTS idx_isro_certs_scholar ON public.isro_flight_certificates(scholar_code);

-- Row Level Security (RLS)
ALTER TABLE public.isro_inspace_cell ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.isro_cubesat_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.isro_navic_bhuvan_feeds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.isro_spacetech_scholars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.isro_flight_certificates ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    DROP POLICY IF EXISTS "Public viewable isro_inspace_cell" ON public.isro_inspace_cell;
    CREATE POLICY "Public viewable isro_inspace_cell" ON public.isro_inspace_cell FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable isro_cubesat_missions" ON public.isro_cubesat_missions;
    CREATE POLICY "Public viewable isro_cubesat_missions" ON public.isro_cubesat_missions FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable isro_navic_bhuvan_feeds" ON public.isro_navic_bhuvan_feeds;
    CREATE POLICY "Public viewable isro_navic_bhuvan_feeds" ON public.isro_navic_bhuvan_feeds FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable isro_spacetech_scholars" ON public.isro_spacetech_scholars;
    CREATE POLICY "Public viewable isro_spacetech_scholars" ON public.isro_spacetech_scholars FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public viewable isro_flight_certificates" ON public.isro_flight_certificates;
    CREATE POLICY "Public viewable isro_flight_certificates" ON public.isro_flight_certificates FOR SELECT USING (true);
END $$;
