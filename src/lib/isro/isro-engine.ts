import {
  IsroInspaceCell,
  IsroCubesatMission,
  IsroNavicBhuvanFeed,
  IsroSpacetechScholar,
  IsroFlightCertificate,
  IsroSummaryStats,
  IsroOrbitClass,
  IsroMissionGate,
  IsroGeospatialStream,
  IsroFeedStatus,
  IsroScholarTrack,
  IsroScholarStatus,
  IsroCertificateType,
} from "@/types";
import crypto from "crypto";

// Token Generators
export function generateIsroMissionCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `ISRO-SAT-2026-${num}`;
}

export function generateIsroFeedCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `ISRO-NAVIC-2026-${num}`;
}

export function generateIsroScholarCode(seq?: number): string {
  const num = seq ?? Math.floor(100 + Math.random() * 900);
  return `ISRO-SCH-2026-${num}`;
}

export function generateIsroCertificateCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `ISRO-CERT-2026-${num}`;
}

function generateHash(seed: string): string {
  return crypto.createHash("sha256").update(seed).digest("hex").slice(0, 24);
}

// Seed Data Stores
let isroCell: IsroInspaceCell = {
  id: "isro-cell-001",
  cell_code: "ISRO-STIC-MH-2026-031",
  college_name: "CampusLens Institute of Aerospace & Space Systems",
  aishe_code: "C-41289",
  cell_tier: "ISRO Space Technology Incubation Cell (S-TIC)",
  nodal_isro_center: "VSSC Thiruvananthapuram / URSC Bengaluru / SAC Ahmedabad",
  inspace_auth_id: "INSPACE-ACAD-2026-084",
  respond_grant_lakh: 185.0,
  principal_investigator_name: "Prof. (Dr.) V. S. Krishnan",
  principal_investigator_email: "isro-stic-cell@campuslens.edu.in",
  principal_investigator_phone: "+91-94471-62380",
  cubesat_missions_active: 3,
  navic_stations_online: 2,
  spacetech_scholars_count: 22,
  naac_research_score: 99.8,
  cell_status: "IN-SPACe Telemetry Online",
};

const isroMissions: IsroCubesatMission[] = [
  {
    id: "sat-001",
    mission_code: "ISRO-SAT-2026-5201",
    mission_name: "PrakritiSat-3U Hyperspectral Watershed Nanosatellite",
    payload_architecture: "3U Bus + VNIR Pushbroom Imager + NavIC PPS Sync",
    orbit_class: "SSLV 3U / 6U Student CubeSat",
    dry_mass_kg: 3.85,
    telemetry_band: "S-Band 2.24 GHz / UHF Beacon",
    lead_engineer: "Prof. (Dr.) V. S. Krishnan",
    mission_gate: "IN-SPACe Flight Clearance",
  },
  {
    id: "sat-002",
    mission_code: "ISRO-SAT-2026-5214",
    mission_name: "VayuEdge Green Monopropellant Hall Thruster Module",
    payload_architecture: "POEM-5 Hosted 2U Propulsion & Radiation Dosimeter",
    orbit_class: "PSLV POEM Hosted Orbital Payload",
    dry_mass_kg: 2.6,
    telemetry_band: "RS-422 POEM Spacecraft Bus",
    lead_engineer: "Dr. R. K. Menon",
    mission_gate: "POEM / SSLV Orbital Telemetry Active",
  },
  {
    id: "sat-003",
    mission_code: "ISRO-SAT-2026-5229",
    mission_name: "Sankalp-R2 Autonomous LoRa Recovery Sounding Payload",
    payload_architecture: "1.2U Aero-Braking CanSat + NavIC IMU Telemetry",
    orbit_class: "IN-SPACe Sub-Orbital Sounding Rocket",
    dry_mass_kg: 1.45,
    telemetry_band: "UHF 437.5 MHz Telemetry Link",
    lead_engineer: "Dr. Priya Nambiar",
    mission_gate: "CDR & Thermovac Clean",
  },
];

const isroNavicFeeds: IsroNavicBhuvanFeed[] = [
  {
    id: "feed-001",
    feed_code: "ISRO-NAVIC-2026-4101",
    station_name: "Campus Roof Mast NavIC IRNSS-1I/NVS-01 Receiver",
    geospatial_stream: "NavIC L5 / S-Band Dual-Freq GNSS Station",
    carrier_snr_dbhz: 47.6,
    spatial_resolution_m: 1.2,
    uptime_pct: 99.8,
    feed_status: "NavIC Lock Synchronized",
  },
  {
    id: "feed-002",
    feed_code: "ISRO-NAVIC-2026-4116",
    station_name: "NRSC Bhuvan Campus Hydrology & Solar Irradiance Node",
    geospatial_stream: "NRSC Bhuvan LULC & Crop GIS Feed",
    carrier_snr_dbhz: 45.2,
    spatial_resolution_m: 2.5,
    uptime_pct: 99.4,
    feed_status: "NavIC Lock Synchronized",
  },
];

const isroScholars: IsroSpacetechScholar[] = [
  {
    id: "ssch-001",
    scholar_code: "ISRO-SCH-2026-401",
    scholar_name: "Aditi R. Subramanian",
    scholar_track: "ISRO-RESPOND Doctoral Fellow",
    department: "Aerospace & Orbital Mechanics",
    apaar_id: "APAAR-2026-991042",
    subsystem_focus: "3-Axis Reaction Wheel ADCS & B-Dot Detumbling Control",
    monthly_stipend_inr: 37000,
    flight_readiness_score: 97.5,
    status: "Thermovac & CDR Verified",
  },
  {
    id: "ssch-002",
    scholar_code: "ISRO-SCH-2026-402",
    scholar_name: "Vikramaditya P. Kulkarni",
    scholar_track: "IN-SPACe CubeSat GNC M.Tech Fellow",
    department: "Avionics & RF Engineering",
    apaar_id: "APAAR-2026-991188",
    subsystem_focus: "S-Band Patch Array & CCSDS Forward Error Correction",
    monthly_stipend_inr: 21000,
    flight_readiness_score: 95.8,
    status: "Thermovac & CDR Verified",
  },
  {
    id: "ssch-003",
    scholar_code: "ISRO-SCH-2026-403",
    scholar_name: "Neha T. Choudhary",
    scholar_track: "NavIC SDR & RF Payload Researcher",
    department: "Electronics & Geospatial Systems",
    apaar_id: "APAAR-2026-991264",
    subsystem_focus: "NavIC L5 Acquisition Loop & Ionospheric TEC Inversion",
    monthly_stipend_inr: 28000,
    flight_readiness_score: 93.2,
    status: "Active SpaceTech Fellow",
  },
];

const isroCertificates: IsroFlightCertificate[] = [
  {
    id: "icert-001",
    certificate_code: "ISRO-CERT-2026-7011",
    scholar_code: "ISRO-SCH-2026-401",
    recipient_name: "Aditi R. Subramanian",
    apaar_id: "APAAR-2026-991042",
    certificate_type: "IN-SPACe CubeSat Flight Readiness Citation",
    mission_code_certified: "ISRO-SAT-2026-5201",
    issue_date: "2026-11-26",
    qr_payload: "https://inspace.gov.in/verify/ISRO-CERT-2026-7011",
    verification_hash: generateHash("ISRO-CERT-2026-7011|Aditi|SAT5201"),
    status: "Issued Active",
  },
  {
    id: "icert-002",
    certificate_code: "ISRO-CERT-2026-7024",
    scholar_code: "ISRO-SCH-2026-402",
    recipient_name: "Vikramaditya P. Kulkarni",
    apaar_id: "APAAR-2026-991188",
    certificate_type: "PSLV POEM Orbital Telemetry Contributor",
    mission_code_certified: "ISRO-SAT-2026-5214",
    issue_date: "2026-12-10",
    qr_payload: "https://inspace.gov.in/verify/ISRO-CERT-2026-7024",
    verification_hash: generateHash("ISRO-CERT-2026-7024|Vikramaditya|POEM"),
    status: "Issued Active",
  },
];

// Calculations
export function calculateIsroTotalPayloadMassKg(missions: IsroCubesatMission[]): number {
  return Number(missions.reduce((acc, m) => acc + m.dry_mass_kg, 0).toFixed(2));
}

export function calculateIsroAvgNavicSnrDbhz(feeds: IsroNavicBhuvanFeed[]): number {
  if (feeds.length === 0) return 0;
  const total = feeds.reduce((acc, f) => acc + f.carrier_snr_dbhz, 0);
  return Number((total / feeds.length).toFixed(1));
}

export function calculateIsroTotalStipendMonthly(scholars: IsroSpacetechScholar[]): number {
  return scholars.reduce((acc, s) => acc + s.monthly_stipend_inr, 0);
}

export function calculateIsroFlightReadyMissionsCount(missions: IsroCubesatMission[]): number {
  return missions.filter(
    (m) =>
      m.mission_gate === "IN-SPACe Flight Clearance" ||
      m.mission_gate === "POEM / SSLV Orbital Telemetry Active"
  ).length;
}

export function getIsroSummaryStats(): IsroSummaryStats {
  return {
    cellCode: isroCell.cell_code,
    cellTier: isroCell.cell_tier,
    totalPayloadMassKg: calculateIsroTotalPayloadMassKg(isroMissions),
    avgNavicSnrDbhz: calculateIsroAvgNavicSnrDbhz(isroNavicFeeds),
    totalStipendMonthlyInr: calculateIsroTotalStipendMonthly(isroScholars),
    flightReadyMissionsCount: calculateIsroFlightReadyMissionsCount(isroMissions),
    spacetechScholarsCount: Math.max(isroCell.spacetech_scholars_count, isroScholars.length),
    naacResearchScore: isroCell.naac_research_score,
    cell: { ...isroCell },
    missions: [...isroMissions],
    navicFeeds: [...isroNavicFeeds],
    scholars: [...isroScholars],
    certificates: [...isroCertificates],
  };
}

// CRUD Operations
export function getIsroCell(): IsroInspaceCell {
  return { ...isroCell };
}

export function updateIsroCell(updates: Partial<IsroInspaceCell>): IsroInspaceCell {
  isroCell = {
    ...isroCell,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...isroCell };
}

export function getIsroMissions(filters?: {
  orbitClass?: IsroOrbitClass;
  query?: string;
}): IsroCubesatMission[] {
  return isroMissions.filter((m) => {
    if (filters?.orbitClass && m.orbit_class !== filters.orbitClass) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        m.mission_name.toLowerCase().includes(q) ||
        m.mission_code.toLowerCase().includes(q) ||
        m.payload_architecture.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function registerIsroMission(
  input: Omit<IsroCubesatMission, "id" | "mission_code" | "created_at" | "updated_at">
): IsroCubesatMission {
  const created: IsroCubesatMission = {
    ...input,
    id: `sat-${Date.now()}`,
    mission_code: generateIsroMissionCode(5300 + isroMissions.length),
    created_at: new Date().toISOString(),
  };
  isroMissions.unshift(created);
  isroCell.cubesat_missions_active += 1;
  return created;
}

export function advanceIsroMissionGate(
  missionCode: string,
  missionGate: IsroMissionGate
): IsroCubesatMission | null {
  const idx = isroMissions.findIndex((m) => m.mission_code === missionCode);
  if (idx === -1) return null;
  isroMissions[idx] = {
    ...isroMissions[idx],
    mission_gate: missionGate,
    updated_at: new Date().toISOString(),
  };
  return isroMissions[idx];
}

export function getIsroNavicFeeds(filters?: {
  stream?: IsroGeospatialStream;
  query?: string;
}): IsroNavicBhuvanFeed[] {
  return isroNavicFeeds.filter((feed) => {
    if (filters?.stream && feed.geospatial_stream !== filters.stream) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        feed.station_name.toLowerCase().includes(q) ||
        feed.feed_code.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function registerIsroNavicFeed(
  input: Omit<IsroNavicBhuvanFeed, "id" | "feed_code" | "created_at" | "updated_at">
): IsroNavicBhuvanFeed {
  const created: IsroNavicBhuvanFeed = {
    ...input,
    id: `feed-${Date.now()}`,
    feed_code: generateIsroFeedCode(4200 + isroNavicFeeds.length),
    created_at: new Date().toISOString(),
  };
  isroNavicFeeds.unshift(created);
  isroCell.navic_stations_online += 1;
  return created;
}

export function updateIsroNavicFeedStatus(
  feedCode: string,
  feedStatus: IsroFeedStatus
): IsroNavicBhuvanFeed | null {
  const idx = isroNavicFeeds.findIndex((f) => f.feed_code === feedCode);
  if (idx === -1) return null;
  isroNavicFeeds[idx] = {
    ...isroNavicFeeds[idx],
    feed_status: feedStatus,
    updated_at: new Date().toISOString(),
  };
  return isroNavicFeeds[idx];
}

export function getIsroScholars(filters?: {
  track?: IsroScholarTrack;
  query?: string;
}): IsroSpacetechScholar[] {
  return isroScholars.filter((sch) => {
    if (filters?.track && sch.scholar_track !== filters.track) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        sch.scholar_name.toLowerCase().includes(q) ||
        sch.scholar_code.toLowerCase().includes(q) ||
        sch.subsystem_focus.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function enrollIsroScholar(
  input: Omit<IsroSpacetechScholar, "id" | "scholar_code" | "created_at" | "updated_at">
): IsroSpacetechScholar {
  const created: IsroSpacetechScholar = {
    ...input,
    id: `ssch-${Date.now()}`,
    scholar_code: generateIsroScholarCode(410 + isroScholars.length),
    created_at: new Date().toISOString(),
  };
  isroScholars.unshift(created);
  isroCell.spacetech_scholars_count += 1;
  return created;
}

export function evaluateIsroScholar(
  scholarCode: string,
  status: IsroScholarStatus
): IsroSpacetechScholar | null {
  const idx = isroScholars.findIndex((s) => s.scholar_code === scholarCode);
  if (idx === -1) return null;
  isroScholars[idx] = {
    ...isroScholars[idx],
    status,
    updated_at: new Date().toISOString(),
  };
  return isroScholars[idx];
}

export function getIsroCertificates(filters?: { scholarCode?: string }): IsroFlightCertificate[] {
  if (filters?.scholarCode) {
    return isroCertificates.filter((c) => c.scholar_code === filters.scholarCode);
  }
  return [...isroCertificates];
}

export function issueIsroCertificate(input: {
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: IsroCertificateType;
  mission_code_certified: string;
}): IsroFlightCertificate {
  const code = generateIsroCertificateCode(7030 + isroCertificates.length);
  const created: IsroFlightCertificate = {
    id: `icert-${Date.now()}`,
    certificate_code: code,
    scholar_code: input.scholar_code,
    recipient_name: input.recipient_name,
    apaar_id: input.apaar_id,
    certificate_type: input.certificate_type,
    mission_code_certified: input.mission_code_certified,
    issue_date: new Date().toISOString().slice(0, 10),
    qr_payload: `https://inspace.gov.in/verify/${code}`,
    verification_hash: generateHash(`${code}|${input.recipient_name}|${input.apaar_id}`),
    status: "Issued Active",
    created_at: new Date().toISOString(),
  };
  isroCertificates.unshift(created);
  return created;
}
