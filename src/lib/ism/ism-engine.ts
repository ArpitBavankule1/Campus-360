import {
  IsmC2sLabProfile,
  IsmEdaLicensePool,
  IsmTapeoutProject,
  IsmVlsiScholar,
  IsmSiliconCertificate,
  IsmSummaryStats,
  IsmEdaVendor,
  IsmLicensePoolStatus,
  IsmFoundryNode,
  IsmTapeoutStage,
  IsmScholarTrack,
  IsmScholarStatus,
  IsmCertificateType,
} from "@/types";
import crypto from "crypto";

// Token Generators
export function generateIsmPoolCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `ISM-EDA-2026-${num}`;
}

export function generateIsmTapeoutCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `C2S-MPW-2026-${num}`;
}

export function generateIsmScholarCode(seq?: number): string {
  const num = seq ?? Math.floor(100 + Math.random() * 900);
  return `ISM-C2S-2026-${num}`;
}

export function generateIsmCertificateCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `ISM-SILICON-2026-${num}`;
}

function generateHash(seed: string): string {
  return crypto.createHash("sha256").update(seed).digest("hex").slice(0, 24);
}

// Seed Data Stores
let ismLabProfile: IsmC2sLabProfile = {
  id: "ism-lab-001",
  lab_code: "ISM-C2S-MH-2026-042",
  college_name: "CampusLens Institute of Technology & VLSI Sciences",
  aishe_code: "C-41289",
  lab_category: "MeitY C2S Category-II Institutional VLSI Lab",
  sanctioned_grant_lakh: 150.0,
  mentor_hub_institution: "C-DAC Bengaluru / IIT Madras SHAKTI Consortium",
  chief_investigator_name: "Prof. (Dr.) A. V. Kulkarni",
  chief_investigator_email: "c2s-vlsi-lab@campuslens.edu.in",
  chief_investigator_phone: "+91-98204-55190",
  eda_seats_total: 120,
  eda_seats_active: 94,
  asic_tapeouts_submitted: 4,
  c2s_scholars_trained: 68,
  naac_research_score: 99.6,
  lab_status: "Active ChipIN EDA Connected",
};

const ismEdaPools: IsmEdaLicensePool[] = [
  {
    id: "pool-001",
    pool_code: "ISM-EDA-2026-4012",
    tool_suite_name: "Synopsys VCS, Design Compiler & IC Compiler II",
    eda_vendor: "Synopsys Design & Verification Suite",
    seats_licensed: 40,
    seats_in_use: 33,
    license_server_uri: "27000@chipin-eda.cdac.in",
    target_process_node: "SCL 180nm / 28nm CMOS PDK",
    pool_status: "License Server Online",
  },
  {
    id: "pool-002",
    pool_code: "ISM-EDA-2026-4028",
    tool_suite_name: "Cadence Virtuoso Analog Design & Innovus P&R",
    eda_vendor: "Cadence Virtuoso & Innovus PDK",
    seats_licensed: 35,
    seats_in_use: 29,
    license_server_uri: "5280@chipin-cadence.cdac.in",
    target_process_node: "Mixed-Signal 180nm / 65nm",
    pool_status: "License Server Online",
  },
  {
    id: "pool-003",
    pool_code: "ISM-EDA-2026-4041",
    tool_suite_name: "Siemens Calibre nmDRC/LVS & Tessent DFT",
    eda_vendor: "Siemens EDA Calibre & Tessent",
    seats_licensed: 25,
    seats_in_use: 18,
    license_server_uri: "1717@chipin-siemens.cdac.in",
    target_process_node: "Sign-Off Verification Flow",
    pool_status: "License Server Online",
  },
  {
    id: "pool-004",
    pool_code: "ISM-EDA-2026-4059",
    tool_suite_name: "OpenLane 2 RTL-to-GDSII / SkyWater 130nm",
    eda_vendor: "OpenLane / SkyWater Open-Source Flow",
    seats_licensed: 20,
    seats_in_use: 14,
    license_server_uri: "local://chipin-container-grid.campus",
    target_process_node: "Sky130 / GF180 Open PDK",
    pool_status: "License Server Online",
  },
];

const ismTapeouts: IsmTapeoutProject[] = [
  {
    id: "tape-001",
    tapeout_code: "C2S-MPW-2026-8801",
    chip_project_title: "AgriSense-32 Ultra-Low-Power RISC-V Precision Farming SoC",
    architecture_family: "32-bit VEGA ET1031 RISC-V Core + LoRaWAN Baseband",
    foundry_node: "SCL Mohali 180nm CMOS MPW",
    die_area_mm2: 6.25,
    lead_architect: "Prof. (Dr.) A. V. Kulkarni",
    gdsii_checksum: "sha256:9f41e8c30b21a7d58c44",
    tapeout_stage: "GDSII Submitted to SCL Foundry",
  },
  {
    id: "tape-002",
    tapeout_code: "C2S-MPW-2026-8814",
    chip_project_title: "Kavach-PQC Hardware Lattice Cryptography Co-Processor",
    architecture_family: "SHAKTI E-Class + ML-KEM Accelerators",
    foundry_node: "TSMC 65nm / 28nm via Europractice-ISM",
    die_area_mm2: 4.8,
    lead_architect: "Dr. M. S. Deshpande",
    gdsii_checksum: "sha256:3c72b90a11f48e9a2011",
    tapeout_stage: "Place-and-Route & DRC/LVS Clean",
  },
  {
    id: "tape-003",
    tapeout_code: "C2S-MPW-2026-8829",
    chip_project_title: "BhashaEdge Quantized Keyword Spotting DSP ASIC",
    architecture_family: "INT8 Systolic MAC Array + SAR ADC Front-End",
    foundry_node: "IITB-SCL Mixed-Signal 180nm",
    die_area_mm2: 5.4,
    lead_architect: "Dr. R. Subramanian",
    gdsii_checksum: "sha256:7d15c4e29804b3f65c02",
    tapeout_stage: "Fabricated Silicon Validated",
  },
];

const ismScholars: IsmVlsiScholar[] = [
  {
    id: "sch-001",
    scholar_code: "ISM-C2S-2026-201",
    scholar_name: "Rohan S. Deshmukh",
    scholar_track: "C2S M.Tech Microelectronics Fellow",
    department: "Electronics & VLSI Engineering",
    apaar_id: "APAAR-2026-662104",
    specialization_domain: "RISC-V RTL Design, UVM & Static Timing Analysis",
    monthly_stipend_inr: 22000,
    drc_lvs_clean_score: 96.4,
    status: "GDSII Sign-Off Verified",
  },
  {
    id: "sch-002",
    scholar_code: "ISM-C2S-2026-202",
    scholar_name: "Snehal P. Patil",
    scholar_track: "C2S Ph.D. Semiconductor Research Scholar",
    department: "Microelectronics & Photonics",
    apaar_id: "APAAR-2026-662198",
    specialization_domain: "180nm Mixed-Signal SAR ADC & Bandgap Reference Layout",
    monthly_stipend_inr: 37000,
    drc_lvs_clean_score: 97.8,
    status: "GDSII Sign-Off Verified",
  },
  {
    id: "sch-003",
    scholar_code: "ISM-C2S-2026-203",
    scholar_name: "Karanveer Singh Gill",
    scholar_track: "C2S B.Tech VLSI Specialization Track",
    department: "Electronics & Communication",
    apaar_id: "APAAR-2026-662245",
    specialization_domain: "OpenLane Floorplanning & Clock Tree Synthesis",
    monthly_stipend_inr: 15000,
    drc_lvs_clean_score: 91.5,
    status: "Active Tape-Out Track",
  },
];

const ismCertificates: IsmSiliconCertificate[] = [
  {
    id: "cert-001",
    certificate_code: "ISM-SILICON-2026-5011",
    scholar_code: "ISM-C2S-2026-201",
    recipient_name: "Rohan S. Deshmukh",
    apaar_id: "APAAR-2026-662104",
    certificate_type: "MeitY C2S Silicon Tape-Out Citation",
    foundry_node_certified: "SCL Mohali 180nm CMOS MPW",
    issue_date: "2026-11-18",
    qr_payload: "https://c2s.gov.in/verify/ISM-SILICON-2026-5011",
    verification_hash: generateHash("ISM-SILICON-2026-5011|Rohan|SCL180"),
    status: "Issued Active",
  },
  {
    id: "cert-002",
    certificate_code: "ISM-SILICON-2026-5019",
    scholar_code: "ISM-C2S-2026-202",
    recipient_name: "Snehal P. Patil",
    apaar_id: "APAAR-2026-662198",
    certificate_type: "ChipIN EDA Full-Custom IC Design Seal",
    foundry_node_certified: "IITB-SCL Mixed-Signal 180nm",
    issue_date: "2026-12-02",
    qr_payload: "https://c2s.gov.in/verify/ISM-SILICON-2026-5019",
    verification_hash: generateHash("ISM-SILICON-2026-5019|Snehal|Mixed180"),
    status: "Issued Active",
  },
];

// Calculations
export function calculateIsmEdaSeatUtilizationPct(pools: IsmEdaLicensePool[]): number {
  const total = pools.reduce((acc, p) => acc + p.seats_licensed, 0);
  const used = pools.reduce((acc, p) => acc + p.seats_in_use, 0);
  if (total === 0) return 0;
  return Number(((used / total) * 100).toFixed(1));
}

export function calculateIsmTotalSiliconDieAreaMm2(tapeouts: IsmTapeoutProject[]): number {
  return Number(tapeouts.reduce((acc, t) => acc + t.die_area_mm2, 0).toFixed(2));
}

export function calculateIsmTotalFellowshipMonthly(scholars: IsmVlsiScholar[]): number {
  return scholars.reduce((acc, s) => acc + s.monthly_stipend_inr, 0);
}

export function calculateIsmTapeoutsReadyCount(tapeouts: IsmTapeoutProject[]): number {
  return tapeouts.filter(
    (t) =>
      t.tapeout_stage === "GDSII Submitted to SCL Foundry" ||
      t.tapeout_stage === "Fabricated Silicon Validated"
  ).length;
}

export function getIsmSummaryStats(): IsmSummaryStats {
  const edaSeatsTotal = ismEdaPools.reduce((acc, p) => acc + p.seats_licensed, 0);
  const edaSeatsActive = ismEdaPools.reduce((acc, p) => acc + p.seats_in_use, 0);
  return {
    labCode: ismLabProfile.lab_code,
    labCategory: ismLabProfile.lab_category,
    edaSeatsTotal,
    edaSeatsActive,
    edaUtilizationPct: calculateIsmEdaSeatUtilizationPct(ismEdaPools),
    totalSiliconDieAreaMm2: calculateIsmTotalSiliconDieAreaMm2(ismTapeouts),
    totalFellowshipMonthlyInr: calculateIsmTotalFellowshipMonthly(ismScholars),
    tapeoutsReadyCount: calculateIsmTapeoutsReadyCount(ismTapeouts),
    scholarsTrainedCount: Math.max(ismLabProfile.c2s_scholars_trained, ismScholars.length),
    naacResearchScore: ismLabProfile.naac_research_score,
    lab: { ...ismLabProfile },
    edaPools: [...ismEdaPools],
    tapeouts: [...ismTapeouts],
    scholars: [...ismScholars],
    certificates: [...ismCertificates],
  };
}

// CRUD Operations
export function getIsmLabProfile(): IsmC2sLabProfile {
  return { ...ismLabProfile };
}

export function updateIsmLabProfile(updates: Partial<IsmC2sLabProfile>): IsmC2sLabProfile {
  ismLabProfile = {
    ...ismLabProfile,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...ismLabProfile };
}

export function getIsmEdaPools(filters?: {
  vendor?: IsmEdaVendor;
  query?: string;
}): IsmEdaLicensePool[] {
  return ismEdaPools.filter((pool) => {
    if (filters?.vendor && pool.eda_vendor !== filters.vendor) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        pool.tool_suite_name.toLowerCase().includes(q) ||
        pool.pool_code.toLowerCase().includes(q) ||
        pool.target_process_node.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function provisionIsmEdaPool(
  input: Omit<IsmEdaLicensePool, "id" | "pool_code" | "created_at" | "updated_at">
): IsmEdaLicensePool {
  const newPool: IsmEdaLicensePool = {
    ...input,
    id: `pool-${Date.now()}`,
    pool_code: generateIsmPoolCode(4100 + ismEdaPools.length),
    created_at: new Date().toISOString(),
  };
  ismEdaPools.unshift(newPool);
  ismLabProfile.eda_seats_total += newPool.seats_licensed;
  ismLabProfile.eda_seats_active += newPool.seats_in_use;
  return newPool;
}

export function updateIsmEdaPoolStatus(
  poolCode: string,
  poolStatus: IsmLicensePoolStatus
): IsmEdaLicensePool | null {
  const idx = ismEdaPools.findIndex((p) => p.pool_code === poolCode);
  if (idx === -1) return null;
  ismEdaPools[idx] = {
    ...ismEdaPools[idx],
    pool_status: poolStatus,
    updated_at: new Date().toISOString(),
  };
  return ismEdaPools[idx];
}

export function getIsmTapeouts(filters?: {
  foundry?: IsmFoundryNode;
  query?: string;
}): IsmTapeoutProject[] {
  return ismTapeouts.filter((tp) => {
    if (filters?.foundry && tp.foundry_node !== filters.foundry) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        tp.chip_project_title.toLowerCase().includes(q) ||
        tp.tapeout_code.toLowerCase().includes(q) ||
        tp.architecture_family.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function submitIsmTapeout(
  input: Omit<IsmTapeoutProject, "id" | "tapeout_code" | "gdsii_checksum" | "created_at" | "updated_at">
): IsmTapeoutProject {
  const code = generateIsmTapeoutCode(8900 + ismTapeouts.length);
  const newTapeout: IsmTapeoutProject = {
    ...input,
    id: `tape-${Date.now()}`,
    tapeout_code: code,
    gdsii_checksum: `sha256:${generateHash(`${code}|${input.chip_project_title}`)}`,
    created_at: new Date().toISOString(),
  };
  ismTapeouts.unshift(newTapeout);
  ismLabProfile.asic_tapeouts_submitted += 1;
  return newTapeout;
}

export function advanceIsmTapeoutStage(
  tapeoutCode: string,
  tapeoutStage: IsmTapeoutStage
): IsmTapeoutProject | null {
  const idx = ismTapeouts.findIndex((t) => t.tapeout_code === tapeoutCode);
  if (idx === -1) return null;
  ismTapeouts[idx] = {
    ...ismTapeouts[idx],
    tapeout_stage: tapeoutStage,
    updated_at: new Date().toISOString(),
  };
  return ismTapeouts[idx];
}

export function getIsmScholars(filters?: {
  track?: IsmScholarTrack;
  query?: string;
}): IsmVlsiScholar[] {
  return ismScholars.filter((sch) => {
    if (filters?.track && sch.scholar_track !== filters.track) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        sch.scholar_name.toLowerCase().includes(q) ||
        sch.scholar_code.toLowerCase().includes(q) ||
        sch.specialization_domain.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function enrollIsmScholar(
  input: Omit<IsmVlsiScholar, "id" | "scholar_code" | "created_at" | "updated_at">
): IsmVlsiScholar {
  const newScholar: IsmVlsiScholar = {
    ...input,
    id: `sch-${Date.now()}`,
    scholar_code: generateIsmScholarCode(210 + ismScholars.length),
    created_at: new Date().toISOString(),
  };
  ismScholars.unshift(newScholar);
  ismLabProfile.c2s_scholars_trained += 1;
  return newScholar;
}

export function evaluateIsmScholar(
  scholarCode: string,
  status: IsmScholarStatus
): IsmVlsiScholar | null {
  const idx = ismScholars.findIndex((s) => s.scholar_code === scholarCode);
  if (idx === -1) return null;
  ismScholars[idx] = {
    ...ismScholars[idx],
    status,
    updated_at: new Date().toISOString(),
  };
  return ismScholars[idx];
}

export function getIsmCertificates(filters?: { scholarCode?: string }): IsmSiliconCertificate[] {
  if (filters?.scholarCode) {
    return ismCertificates.filter((c) => c.scholar_code === filters.scholarCode);
  }
  return [...ismCertificates];
}

export function issueIsmCertificate(input: {
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: IsmCertificateType;
  foundry_node_certified: string;
}): IsmSiliconCertificate {
  const code = generateIsmCertificateCode(5030 + ismCertificates.length);
  const newCert: IsmSiliconCertificate = {
    id: `cert-${Date.now()}`,
    certificate_code: code,
    scholar_code: input.scholar_code,
    recipient_name: input.recipient_name,
    apaar_id: input.apaar_id,
    certificate_type: input.certificate_type,
    foundry_node_certified: input.foundry_node_certified,
    issue_date: new Date().toISOString().slice(0, 10),
    qr_payload: `https://c2s.gov.in/verify/${code}`,
    verification_hash: generateHash(`${code}|${input.recipient_name}|${input.apaar_id}`),
    status: "Issued Active",
    created_at: new Date().toISOString(),
  };
  ismCertificates.unshift(newCert);
  return newCert;
}
