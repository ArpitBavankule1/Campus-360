import {
  AnrfInstitutionalCell,
  AnrfResearchGrant,
  AnrfPmrfFellow,
  AnrfMegaFacility,
  AnrfSanctionCertificate,
  AnrfSummaryStats,
  AnrfProgramTrack,
  AnrfGrantStatus,
  AnrfFellowStatus,
  AnrfFacilityStatus,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateAnrfGrantCode(
  track: AnrfProgramTrack = "PAIR (Hub-and-Spoke Consortium)"
): string {
  const prefix = track.includes("PAIR")
    ? "PAIR"
    : track.includes("MAHA")
    ? "MAHA"
    : track.includes("CRG")
    ? "CRG"
    : track.includes("ARG")
    ? "ARG"
    : "ECRG";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ANRF-${prefix}-2026-${rand}`;
}

export function generateAnrfPmrfId(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `PMRF-FEL-2026-${rand}`;
}

export function generateAnrfEquipmentCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `ANRF-EQP-2026-${rand}`;
}

export function generateAnrfCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ANRF-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let anrfCellStore: AnrfInstitutionalCell = {
  id: "anrf-cell-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  cell_code: "ANRF-CELL-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  pair_consortium_tier: "ANRF PAIR Hub-and-Spoke Lead",
  aishe_code: "C-48291",
  nodal_pi_name: "Dr. Arvind Narayanan Deshmukh",
  nodal_pi_email: "anrf.research@campuslens.edu",
  nodal_pi_phone: "+91 98231 44019",
  active_grants_count: 18,
  sanctioned_outlay_cr: 14.85,
  active_pmrf_fellows: 12,
  naac_research_score: 99.2,
  cell_status: "Active ANRF Accredited",
  created_at: "2024-09-01T08:00:00Z",
  updated_at: "2026-12-10T09:30:00Z",
};

let anrfGrantsStore: AnrfResearchGrant[] = [
  {
    id: "grt-01",
    grant_code: "ANRF-PAIR-2026-8102",
    project_title: "Multi-Campus Neuromorphic Edge AI & 2nm Silicon Photonics Hub",
    program_track: "PAIR (Hub-and-Spoke Consortium)",
    principal_investigator: "Dr. Arvind N. Deshmukh",
    department: "Electronics & Semiconductor Engineering",
    sanctioned_lakhs: 480,
    released_lakhs: 320,
    trl_target: "TRL 7 Pilot Fab",
    duration_months: 48,
    grant_status: "Sanctioned Active",
    created_at: "2026-04-10T09:00:00Z",
  },
  {
    id: "grt-02",
    grant_code: "ANRF-MAHA-2026-4410",
    project_title: "Solid-State Sodium-Ion EV Battery Packs & Thermal Safety Cell",
    program_track: "MAHA (EV & Clean Energy Mission)",
    principal_investigator: "Dr. Kavita S. Kulkarni",
    department: "Chemical & Energy Engineering",
    sanctioned_lakhs: 340,
    released_lakhs: 255,
    trl_target: "TRL 6 EV Testbed",
    duration_months: 36,
    grant_status: "Tranche Released",
    created_at: "2026-05-15T09:00:00Z",
  },
  {
    id: "grt-03",
    grant_code: "ANRF-CRG-2026-2190",
    project_title: "Post-Quantum Lattice Cryptography Accelerator for Sovereign Cloud",
    program_track: "CRG (Core Research Grant)",
    principal_investigator: "Prof. Rohan V. Joshi",
    department: "Computer Science & Engineering",
    sanctioned_lakhs: 145,
    released_lakhs: 112,
    trl_target: "TRL 5 FPGA IP",
    duration_months: 36,
    grant_status: "Sanctioned Active",
    created_at: "2026-06-20T09:00:00Z",
  },
  {
    id: "grt-04",
    grant_code: "ANRF-ARG-2026-7721",
    project_title: "Green Hydrogen Electrolyzer Membrane & Catalyst Durability Mission",
    program_track: "ARG (Advanced Research Grant)",
    principal_investigator: "Dr. Meenakshi P. Gokhale",
    department: "Mechanical & Clean Tech",
    sanctioned_lakhs: 280,
    released_lakhs: 210,
    trl_target: "TRL 6 Stack",
    duration_months: 36,
    grant_status: "Completed Audited",
    created_at: "2025-11-12T09:00:00Z",
  },
];

let anrfFellowsStore: AnrfPmrfFellow[] = [
  {
    id: "fel-01",
    pmrf_id: "PMRF-FEL-2026-309102",
    fellow_name: "Aniruddha Prakash Patwardhan",
    apaar_id: "APAAR-2026-660112",
    department: "Electronics & Semiconductor Engineering",
    research_topic: "Sub-Threshold Cryogenic CMOS Logic for Quantum Readout",
    supervisor_name: "Dr. Arvind N. Deshmukh",
    fellowship_tier: "PMRF Year-4/5 (₹80,000/mo)",
    annual_contingency_lakhs: 2.0,
    publications_count: 9,
    annual_review_score: 96.4,
    status: "Annual Review Passed",
    dossier_hash: "0x9b21fa448102ce7730bc1194da8812ef33019c7a",
    created_at: "2023-08-01T09:00:00Z",
  },
  {
    id: "fel-02",
    pmrf_id: "PMRF-FEL-2026-309245",
    fellow_name: "Shruti Devendra Deshpande",
    apaar_id: "APAAR-2026-660248",
    department: "Computer Science & Engineering",
    research_topic: "Verifiable Zero-Knowledge Proofs for Federated Clinical AI",
    supervisor_name: "Prof. Rohan V. Joshi",
    fellowship_tier: "PMRF Year-3 (₹75,000/mo)",
    annual_contingency_lakhs: 2.0,
    publications_count: 6,
    annual_review_score: 94.2,
    status: "Active Fellow",
    dossier_hash: "0x4c18de990122af4471bc2290ea7710fd55201a8b",
    created_at: "2024-08-01T09:00:00Z",
  },
  {
    id: "fel-03",
    pmrf_id: "PMRF-FEL-2026-309388",
    fellow_name: "Vedant Madhukar Kale",
    apaar_id: "APAAR-2026-660391",
    department: "Chemical & Energy Engineering",
    research_topic: "NASICON Solid Electrolyte Interfaces for High-Rate Na-Ion Cells",
    supervisor_name: "Dr. Kavita S. Kulkarni",
    fellowship_tier: "ANRF National Postdoc (NPDF)",
    annual_contingency_lakhs: 2.0,
    publications_count: 11,
    annual_review_score: 95.8,
    status: "Thesis Submitted",
    dossier_hash: "0x7f11bc884209de3310fa6620bc9914ef11082d4c",
    created_at: "2024-01-15T09:00:00Z",
  },
];

let anrfFacilitiesStore: AnrfMegaFacility[] = [
  {
    id: "eqp-01",
    equipment_code: "ANRF-EQP-2026-101",
    instrument_name: "300kV Cryo-Transmission Electron Microscope (Cryo-TEM)",
    facility_cluster: "DST-SATHI Central Nano-Characterization Hub",
    custodian_faculty: "Dr. Snehal R. Oak",
    next_calibration_date: "2027-02-15T10:00:00Z",
    hourly_internal_fee: 1500,
    external_spoke_slots: 32,
    uptime_pct: 99.1,
    status: "Operational",
    created_at: "2025-06-10T09:00:00Z",
  },
  {
    id: "eqp-02",
    equipment_code: "ANRF-EQP-2026-204",
    instrument_name: "8x NVIDIA H100 SXM5 Sovereign AI Research Cluster",
    facility_cluster: "ANRF PAIR High-Performance Compute Pod",
    custodian_faculty: "Prof. Rohan V. Joshi",
    next_calibration_date: "2027-01-20T10:00:00Z",
    hourly_internal_fee: 650,
    external_spoke_slots: 48,
    uptime_pct: 99.6,
    status: "High Demand",
    created_at: "2025-09-01T09:00:00Z",
  },
  {
    id: "eqp-03",
    equipment_code: "ANRF-EQP-2026-309",
    instrument_name: "High-Resolution Grazing Incidence XRD & Raman Spectrometer",
    facility_cluster: "Materials & Clean Energy Metrology Wing",
    custodian_faculty: "Dr. Kavita S. Kulkarni",
    next_calibration_date: "2027-03-05T10:00:00Z",
    hourly_internal_fee: 900,
    external_spoke_slots: 20,
    uptime_pct: 97.8,
    status: "Operational",
    created_at: "2025-11-18T09:00:00Z",
  },
];

let anrfCertificatesStore: AnrfSanctionCertificate[] = [
  {
    id: "anrf-cert-01",
    certificate_code: "ANRF-CERT-2026-8102",
    reference_id: "ANRF-PAIR-2026-8102",
    recipient_name: "Dr. Arvind N. Deshmukh",
    apaar_id: "APAAR-FAC-2026-1102",
    order_type: "ANRF Grant Sanction Order",
    sanctioned_amount_lakhs: 480,
    audit_score: 99.2,
    issue_date: "2026-04-12T12:00:00Z",
    qr_payload: "ANRF:GOI:2026:ORDER:ANRF-CERT-2026-8102:REF:ANRF-PAIR-2026-8102:AMT:480L",
    verification_hash: "0xc209af881244de7731bc9901fa4412ee88201b5d",
    status: "Issued Active",
    created_at: "2026-04-12T12:00:00Z",
  },
  {
    id: "anrf-cert-02",
    certificate_code: "ANRF-CERT-2026-9104",
    reference_id: "PMRF-FEL-2026-309102",
    recipient_name: "Aniruddha Prakash Patwardhan",
    apaar_id: "APAAR-2026-660112",
    order_type: "PMRF Doctoral Award Seal",
    sanctioned_amount_lakhs: 11.6,
    audit_score: 96.4,
    issue_date: "2026-09-18T12:00:00Z",
    qr_payload: "ANRF:PMRF:2026:SEAL:ANRF-CERT-2026-9104:APAAR:APAAR-2026-660112",
    verification_hash: "0x6e44bc901288fa3319de7720ac1188ef99402a1c",
    status: "Issued Active",
    created_at: "2026-09-18T12:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateAnrfTotalReleasedLakhs(grants: AnrfResearchGrant[]): number {
  return Number(grants.reduce((sum, g) => sum + g.released_lakhs, 0).toFixed(2));
}

export function calculateAnrfFundAbsorptionRate(grants: AnrfResearchGrant[]): number {
  const sanctioned = grants.reduce((sum, g) => sum + g.sanctioned_lakhs, 0);
  if (sanctioned <= 0) return 0;
  const released = grants.reduce((sum, g) => sum + g.released_lakhs, 0);
  return Number(((released / sanctioned) * 100).toFixed(2));
}

export function calculateAnrfTotalFellowPublications(fellows: AnrfPmrfFellow[]): number {
  return fellows.reduce((sum, f) => sum + f.publications_count, 0);
}

export function calculateAnrfAvgFacilityUptime(facilities: AnrfMegaFacility[]): number {
  if (facilities.length === 0) return 0;
  const total = facilities.reduce((sum, f) => sum + f.uptime_pct, 0);
  return Number((total / facilities.length).toFixed(2));
}

export function calculateAnrfNaacResearchScore(
  cell: AnrfInstitutionalCell,
  absorptionRate: number
): number {
  const score = Math.min(99.9, cell.naac_research_score * 0.7 + absorptionRate * 0.3);
  return Number(score.toFixed(2));
}

// ============================================================================
// CRUD OPERATIONS
// ============================================================================

export function getAnrfSummaryStats(): AnrfSummaryStats {
  const released = calculateAnrfTotalReleasedLakhs(anrfGrantsStore);
  const absorption = calculateAnrfFundAbsorptionRate(anrfGrantsStore);
  const pubs = calculateAnrfTotalFellowPublications(anrfFellowsStore);
  const uptime = calculateAnrfAvgFacilityUptime(anrfFacilitiesStore);

  return {
    cellCode: anrfCellStore.cell_code,
    pairTier: anrfCellStore.pair_consortium_tier,
    activeGrantsCount: anrfCellStore.active_grants_count,
    sanctionedOutlayCr: anrfCellStore.sanctioned_outlay_cr,
    totalReleasedLakhs: released,
    activePmrfFellows: anrfCellStore.active_pmrf_fellows,
    totalFellowPublications: pubs,
    avgFacilityUptimePct: uptime,
    fundAbsorptionRatePct: absorption,
    naacResearchScore: calculateAnrfNaacResearchScore(anrfCellStore, absorption),
    cell: { ...anrfCellStore },
    grants: [...anrfGrantsStore],
    fellows: [...anrfFellowsStore],
    facilities: [...anrfFacilitiesStore],
    certificates: [...anrfCertificatesStore],
  };
}

export function getAnrfCell(): AnrfInstitutionalCell {
  return { ...anrfCellStore };
}

export function updateAnrfCell(updates: Partial<AnrfInstitutionalCell>): AnrfInstitutionalCell {
  anrfCellStore = {
    ...anrfCellStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...anrfCellStore };
}

export function getAnrfGrants(filters?: {
  track?: AnrfProgramTrack;
  status?: AnrfGrantStatus;
  query?: string;
}): AnrfResearchGrant[] {
  let result = [...anrfGrantsStore];
  if (filters?.track) {
    result = result.filter((g) => g.program_track === filters.track);
  }
  if (filters?.status) {
    result = result.filter((g) => g.grant_status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (g) =>
        g.project_title.toLowerCase().includes(q) ||
        g.grant_code.toLowerCase().includes(q) ||
        g.principal_investigator.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createAnrfGrant(
  data: Omit<AnrfResearchGrant, "id" | "grant_code" | "created_at" | "updated_at"> & {
    grant_code?: string;
  }
): AnrfResearchGrant {
  const created: AnrfResearchGrant = {
    ...data,
    id: `grt-${Date.now()}`,
    grant_code: data.grant_code?.trim() || generateAnrfGrantCode(data.program_track),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  anrfGrantsStore.unshift(created);
  anrfCellStore.active_grants_count += 1;
  anrfCellStore.sanctioned_outlay_cr = Number(
    (anrfCellStore.sanctioned_outlay_cr + created.sanctioned_lakhs / 100).toFixed(2)
  );
  return created;
}

export function getAnrfFellows(filters?: {
  status?: AnrfFellowStatus;
  query?: string;
}): AnrfPmrfFellow[] {
  let result = [...anrfFellowsStore];
  if (filters?.status) {
    result = result.filter((f) => f.status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (f) =>
        f.fellow_name.toLowerCase().includes(q) ||
        f.pmrf_id.toLowerCase().includes(q) ||
        f.apaar_id.toLowerCase().includes(q) ||
        f.research_topic.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollAnrfFellow(
  data: Omit<AnrfPmrfFellow, "id" | "pmrf_id" | "dossier_hash" | "created_at" | "updated_at">
): AnrfPmrfFellow {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const created: AnrfPmrfFellow = {
    ...data,
    id: `fel-${Date.now()}`,
    pmrf_id: generateAnrfPmrfId(),
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  anrfFellowsStore.unshift(created);
  anrfCellStore.active_pmrf_fellows += 1;
  return created;
}

export function updateAnrfFellow(
  pmrfId: string,
  updates: Partial<AnrfPmrfFellow>
): AnrfPmrfFellow | null {
  const idx = anrfFellowsStore.findIndex((f) => f.pmrf_id === pmrfId);
  if (idx === -1) return null;

  anrfFellowsStore[idx] = {
    ...anrfFellowsStore[idx],
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return anrfFellowsStore[idx];
}

export function getAnrfFacilities(filters?: {
  status?: AnrfFacilityStatus;
}): AnrfMegaFacility[] {
  let result = [...anrfFacilitiesStore];
  if (filters?.status) {
    result = result.filter((f) => f.status === filters.status);
  }
  return result;
}

export function createAnrfFacility(
  data: Omit<AnrfMegaFacility, "id" | "equipment_code" | "created_at" | "updated_at">
): AnrfMegaFacility {
  const created: AnrfMegaFacility = {
    ...data,
    id: `eqp-${Date.now()}`,
    equipment_code: generateAnrfEquipmentCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  anrfFacilitiesStore.unshift(created);
  return created;
}

export function getAnrfCertificates(filters?: {
  referenceId?: string;
}): AnrfSanctionCertificate[] {
  let result = [...anrfCertificatesStore];
  if (filters?.referenceId) {
    result = result.filter((c) => c.reference_id === filters.referenceId);
  }
  return result;
}

export function issueAnrfCertificate(
  data: Omit<
    AnrfSanctionCertificate,
    "id" | "certificate_code" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): AnrfSanctionCertificate {
  const certCode = generateAnrfCertificateCode();
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const created: AnrfSanctionCertificate = {
    ...data,
    id: `anrf-cert-${Date.now()}`,
    certificate_code: certCode,
    issue_date: new Date().toISOString(),
    qr_payload: `ANRF:GOI:2026:CERT:${certCode}:REF:${data.reference_id}:APAAR:${data.apaar_id}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  anrfCertificatesStore.unshift(created);
  return created;
}
