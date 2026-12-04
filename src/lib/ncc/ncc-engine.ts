import {
  NccBattalionUnit,
  NccCadetEnrollment,
  NccParadeTraining,
  NccNationalCamp,
  NccCertificateExamination,
  NccSummaryStats,
  NccCadetRank,
  NccCadetDivision,
  NccWingType,
  NccTrainingCategory,
  NccCampType,
  NccCampStatus,
  NccCertificateType,
  NccCertificateGrade,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateNccRegimentalNumber(division: NccCadetDivision = "Senior Division (SD)"): string {
  const divCode = division.includes("(SW)") ? "SW" : "SD";
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `MH/${divCode}/26/ENGR/${rand}`;
}

export function generateNccParadeCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NCC-PRD-2026-${rand}`;
}

export function generateNccCampCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `NCC-CMP-2026-${rand}`;
}

export function generateNccCertificateCode(certType: NccCertificateType = "NCC C Certificate"): string {
  const prefix = certType.includes("B Certificate")
    ? "B"
    : certType.includes("C Certificate")
    ? "C"
    : "RDC";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NCC-${prefix}-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let nccUnitStore: NccBattalionUnit = {
  id: "ncc-unit-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  unit_code: "1-MAH-ENGR-COY-2026",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  battalion_name: "1 Maharashtra Engineer Regiment NCC, Pune Group",
  directorate_name: "Maharashtra Directorate (DGNCC New Delhi)",
  wing_type: "Army Wing",
  ano_name: "Capt. Vikramaditya S. Deshmukh",
  ano_rank: "Captain (Associate NCC Officer)",
  ano_email: "ano.ncc@campuslens.edu",
  ano_phone: "+91 98230 77112",
  sanctioned_cadet_strength: 160,
  enrolled_cadets_count: 148,
  annual_parade_attendance_rate: 92.4,
  naac_extension_score: 98.8,
  unit_status: "Active Commissioned",
  created_at: "2024-06-15T08:00:00Z",
  updated_at: "2026-11-29T09:30:00Z",
};

let nccCadetsStore: NccCadetEnrollment[] = [
  {
    id: "cdt-01",
    regimental_number: "MH/SD/24/ENGR/104201",
    full_name: "SUO Aditya Rajendra Kulkarni",
    rank: "Senior Under Officer (SUO)",
    division: "Senior Division (SD)",
    wing: "Army Wing",
    department: "Mechanical Engineering",
    academic_year: "3rd Year",
    apaar_id: "APAAR-2026-772101",
    blood_group: "O+",
    parades_attended: 39,
    parades_total: 40,
    attendance_pct: 97.5,
    eligible_for_b_cert: true,
    eligible_for_c_cert: true,
    status: "RDC Contingent",
    dossier_hash: "0x9f2c8e1a7041bc90281f6510a2910bc4d1e208f1",
    created_at: "2024-07-15T07:00:00Z",
  },
  {
    id: "cdt-02",
    regimental_number: "MH/SW/24/ENGR/104209",
    full_name: "UO Tanvi Pradeep Joshi",
    rank: "Under Officer (UO)",
    division: "Senior Wing (SW)",
    wing: "Army Wing",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year",
    apaar_id: "APAAR-2026-772109",
    blood_group: "B+",
    parades_attended: 38,
    parades_total: 40,
    attendance_pct: 95.0,
    eligible_for_b_cert: true,
    eligible_for_c_cert: true,
    status: "B-Cert Qualified",
    dossier_hash: "0x4b12ac88f1092e7d2110cc840912bf38a22019c4",
    created_at: "2024-07-15T07:00:00Z",
  },
  {
    id: "cdt-03",
    regimental_number: "MH/SD/25/ENGR/108312",
    full_name: "Sgt. Omkar Santosh Bhosale",
    rank: "Sergeant (Sgt)",
    division: "Senior Division (SD)",
    wing: "Army Wing",
    department: "Civil Engineering",
    academic_year: "2nd Year",
    apaar_id: "APAAR-2026-883412",
    blood_group: "A+",
    parades_attended: 34,
    parades_total: 40,
    attendance_pct: 85.0,
    eligible_for_b_cert: true,
    eligible_for_c_cert: false,
    status: "Active Cadet",
    dossier_hash: "0x7e41bd09123a884c1129f0218a6c40b2119d0a77",
    created_at: "2025-07-20T07:00:00Z",
  },
  {
    id: "cdt-04",
    regimental_number: "MH/SW/25/ENGR/108325",
    full_name: "Cpl. Sneha Mahesh Sawant",
    rank: "Corporal (Cpl)",
    division: "Senior Wing (SW)",
    wing: "Army Wing",
    department: "Electronics & Telecommunication",
    academic_year: "2nd Year",
    apaar_id: "APAAR-2026-883425",
    blood_group: "AB+",
    parades_attended: 35,
    parades_total: 40,
    attendance_pct: 87.5,
    eligible_for_b_cert: true,
    eligible_for_c_cert: false,
    status: "Active Cadet",
    dossier_hash: "0x2c90e14b771a83c02910fa33019e7724cb091421",
    created_at: "2025-07-20T07:00:00Z",
  },
  {
    id: "cdt-05",
    regimental_number: "MH/SD/26/ENGR/112004",
    full_name: "Cdt. Pranav Nilesh Chavan",
    rank: "Cadet",
    division: "Senior Division (SD)",
    wing: "Army Wing",
    department: "Artificial Intelligence & Data Science",
    academic_year: "1st Year",
    apaar_id: "APAAR-2026-912004",
    blood_group: "O-",
    parades_attended: 28,
    parades_total: 32,
    attendance_pct: 87.5,
    eligible_for_b_cert: false,
    eligible_for_c_cert: false,
    status: "Active Cadet",
    dossier_hash: "0x6d14ef8201ac77b93310e48290f1248ca88029b1",
    created_at: "2026-08-05T07:00:00Z",
  },
];

let nccParadesStore: NccParadeTraining[] = [
  {
    id: "prd-01",
    parade_code: "NCC-PRD-2026-4102",
    title: "Combined Ceremonial Guard of Honour & Squad Drill",
    category: "Drill & Ceremonial Parade",
    parade_date: "2026-11-22T06:30:00Z",
    parade_ground: "Main Sports Parade Ground",
    instructor_name: "Subedar Major R. K. Pawar (PI Staff)",
    cadets_present: 142,
    drill_hours_awarded: 4,
    remarks: "Excellent synchronization ahead of Directorate Annual Inspection",
    created_at: "2026-11-22T11:00:00Z",
  },
  {
    id: "prd-02",
    parade_code: "NCC-PRD-2026-4109",
    title: ".22 Deluxe Rifle Grouping & Zeroing Practice (25 Yards)",
    category: "Weapon Training (.22 Rifle Firing)",
    parade_date: "2026-11-15T07:00:00Z",
    parade_ground: "1 MAH ENGR Firing Range, Kirkee",
    instructor_name: "Havildar S. B. Shinde (PI Staff)",
    cadets_present: 136,
    drill_hours_awarded: 6,
    remarks: "94% cadets achieved firing grouping inside 3 cm circle",
    created_at: "2026-11-15T13:30:00Z",
  },
  {
    id: "prd-03",
    parade_code: "NCC-PRD-2026-4115",
    title: "Prismatic Compass Night Navigation & Grid Reference Exercise",
    category: "Map Reading & Field Craft",
    parade_date: "2026-11-08T06:45:00Z",
    parade_ground: "Sahyadri Training Ridge",
    instructor_name: "Capt. Vikramaditya S. Deshmukh (ANO)",
    cadets_present: 138,
    drill_hours_awarded: 5,
    remarks: "Covered bearings, conventional signs, and contour profiling",
    created_at: "2026-11-08T12:15:00Z",
  },
  {
    id: "prd-04",
    parade_code: "NCC-PRD-2026-4121",
    title: "NDRF Joint Flood Rescue, CPR & Civil Defence Drill",
    category: "Disaster Management & First Aid",
    parade_date: "2026-10-25T08:00:00Z",
    parade_ground: "Campus Emergency Drill Arena",
    instructor_name: "Inspector A. R. Naik (NDRF 5th Battalion)",
    cadets_present: 145,
    drill_hours_awarded: 5,
    remarks: "Certified rapid evacuation and stretcher-lashing drills",
    created_at: "2026-10-25T13:00:00Z",
  },
];

let nccCampsStore: NccNationalCamp[] = [
  {
    id: "cmp-01",
    camp_code: "NCC-CMP-2026-801",
    camp_title: "Combined Annual Training Camp (CATC-412) & B/C Prep",
    camp_type: "Combined Annual Training Camp (CATC)",
    location: "NDA Road Military Training Grounds, Pune",
    start_date: "2026-10-05T06:00:00Z",
    end_date: "2026-10-14T18:00:00Z",
    duration_days: 10,
    cadets_nominated: 48,
    sanctioned_messing_grant: 96000.0,
    medal_tally_notes: "Won Overall Best Contingent Trophy & Gold in Tent Pitching",
    status: "Completed",
    created_at: "2026-09-15T10:00:00Z",
  },
  {
    id: "cmp-02",
    camp_code: "NCC-CMP-2026-804",
    camp_title: "All India Thal Sainik Camp (AITSC) Selection Phase",
    camp_type: "Thal Sainik Camp (TSC)",
    location: "DG NCC Camp, Delhi Cantt",
    start_date: "2026-09-18T06:00:00Z",
    end_date: "2026-09-29T18:00:00Z",
    duration_days: 12,
    cadets_nominated: 6,
    sanctioned_messing_grant: 32000.0,
    medal_tally_notes: "2 Silver Medals in Obstacle Course & Map Reading",
    status: "Completed",
    created_at: "2026-08-25T09:00:00Z",
  },
  {
    id: "cmp-03",
    camp_code: "NCC-CMP-2026-809",
    camp_title: "Republic Day Camp (RDC 2027) Maharashtra Directorate Contingent",
    camp_type: "Republic Day Camp (RDC Delhi)",
    location: "Cariappa Parade Ground, Delhi Cantt",
    start_date: "2027-01-01T05:30:00Z",
    end_date: "2027-01-29T20:00:00Z",
    duration_days: 29,
    cadets_nominated: 3,
    sanctioned_messing_grant: 65000.0,
    medal_tally_notes: "SUO Aditya Kulkarni shortlisted for Kartavya Path Marching Contingent",
    status: "Scheduled",
    created_at: "2026-11-10T11:00:00Z",
  },
];

let nccCertificatesStore: NccCertificateExamination[] = [
  {
    id: "ncc-cert-01",
    certificate_code: "NCC-C-CERT-2026-9012",
    regimental_number: "MH/SD/24/ENGR/104201",
    cadet_name: "SUO Aditya Rajendra Kulkarni",
    apaar_id: "APAAR-2026-772101",
    certificate_type: "NCC C Certificate",
    exam_year: "2026",
    grading: "Alpha (A)",
    written_marks: 315,
    practical_drill_marks: 142,
    total_score: 457,
    issue_date: "2026-04-20T10:00:00Z",
    qr_payload: "NCC:2026:C-CERT:NCC-C-CERT-2026-9012:REG:MH/SD/24/ENGR/104201:GRADE:A",
    verification_hash: "0x8a10f4c2918b33d0e7291c881092a31b4410ef9a",
    status: "Issued Active",
    created_at: "2026-04-20T10:00:00Z",
  },
  {
    id: "ncc-cert-02",
    certificate_code: "NCC-B-CERT-2026-7418",
    regimental_number: "MH/SW/24/ENGR/104209",
    cadet_name: "UO Tanvi Pradeep Joshi",
    apaar_id: "APAAR-2026-772109",
    certificate_type: "NCC B Certificate",
    exam_year: "2026",
    grading: "Alpha (A)",
    written_marks: 308,
    practical_drill_marks: 138,
    total_score: 446,
    issue_date: "2026-03-18T11:30:00Z",
    qr_payload: "NCC:2026:B-CERT:NCC-B-CERT-2026-7418:REG:MH/SW/24/ENGR/104209:GRADE:A",
    verification_hash: "0x3c91d20b884a19e22c7710a9120f48ab33128de1",
    status: "Issued Active",
    created_at: "2026-03-18T11:30:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateNccParadeAttendanceRate(cadets: NccCadetEnrollment[]): number {
  if (!cadets.length) return 0;
  const totalPct = cadets.reduce((sum, c) => sum + (Number(c.attendance_pct) || 0), 0);
  return Number((totalPct / cadets.length).toFixed(2));
}

export function calculateNccBCertEligibleCount(cadets: NccCadetEnrollment[]): number {
  return cadets.filter((c) => c.eligible_for_b_cert || c.attendance_pct >= 75).length;
}

export function calculateNccCCertEligibleCount(cadets: NccCadetEnrollment[]): number {
  return cadets.filter((c) => c.eligible_for_c_cert).length;
}

export function calculateNccTotalDrillHours(parades: NccParadeTraining[]): number {
  return parades.reduce(
    (sum, p) => sum + Number(p.drill_hours_awarded || 0) * Number(p.cadets_present || 0),
    0
  );
}

export function calculateNccNaacExtensionScore(
  unit: NccBattalionUnit,
  parades: NccParadeTraining[],
  camps: NccNationalCamp[]
): number {
  if (!unit) return 0;
  const base = 60;
  const paradeBonus = Math.min(parades.length * 4.5, 20);
  const campBonus = Math.min(camps.length * 6, 18.8);
  return Number(Math.min(base + paradeBonus + campBonus, 99.6).toFixed(2));
}

export function getNccSummaryStats(): NccSummaryStats {
  const attendanceRate = calculateNccParadeAttendanceRate(nccCadetsStore);
  const totalDrillHours = calculateNccTotalDrillHours(nccParadesStore);
  const bCertCount = calculateNccBCertEligibleCount(nccCadetsStore);
  const cCertCount = calculateNccCCertEligibleCount(nccCadetsStore);
  const completedCamps = nccCampsStore.filter((c) => c.status === "Completed").length;
  const naacScore = calculateNccNaacExtensionScore(nccUnitStore, nccParadesStore, nccCampsStore);

  return {
    unitCode: nccUnitStore.unit_code,
    battalionName: nccUnitStore.battalion_name,
    wingType: nccUnitStore.wing_type,
    enrolledCadets: nccUnitStore.enrolled_cadets_count,
    sanctionedStrength: nccUnitStore.sanctioned_cadet_strength,
    paradeAttendanceRate: attendanceRate,
    totalDrillHours,
    bCertEligibleCount: bCertCount,
    cCertEligibleCount: cCertCount,
    completedCampsCount: completedCamps,
    naacExtensionScore: naacScore,
    unit: nccUnitStore,
    cadets: nccCadetsStore,
    parades: nccParadesStore,
    camps: nccCampsStore,
    certificates: nccCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE OPERATIONS
// ============================================================================

export function getNccUnit(): NccBattalionUnit {
  return nccUnitStore;
}

export function updateNccUnit(updates: Partial<NccBattalionUnit>): NccBattalionUnit {
  nccUnitStore = {
    ...nccUnitStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return nccUnitStore;
}

export function getNccCadets(filters?: {
  rank?: NccCadetRank;
  division?: NccCadetDivision;
  query?: string;
}): NccCadetEnrollment[] {
  let result = [...nccCadetsStore];
  if (filters?.rank) {
    result = result.filter((c) => c.rank === filters.rank);
  }
  if (filters?.division) {
    result = result.filter((c) => c.division === filters.division);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (c) =>
        c.full_name.toLowerCase().includes(q) ||
        c.regimental_number.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        c.apaar_id.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollNccCadet(
  data: Omit<
    NccCadetEnrollment,
    "id" | "regimental_number" | "attendance_pct" | "eligible_for_b_cert" | "eligible_for_c_cert" | "dossier_hash" | "created_at" | "updated_at"
  >
): NccCadetEnrollment {
  const regNo = generateNccRegimentalNumber(data.division);
  const total = Math.max(Number(data.parades_total) || 40, 1);
  const attended = Math.min(Number(data.parades_attended) || 0, total);
  const pct = Number(((attended / total) * 100).toFixed(2));
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCadet: NccCadetEnrollment = {
    ...data,
    id: `cdt-${Date.now()}`,
    regimental_number: regNo,
    parades_attended: attended,
    parades_total: total,
    attendance_pct: pct,
    eligible_for_b_cert: pct >= 75 && data.academic_year !== "1st Year",
    eligible_for_c_cert: pct >= 75 && (data.academic_year === "3rd Year" || data.academic_year === "4th Year"),
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  nccCadetsStore.unshift(newCadet);
  nccUnitStore.enrolled_cadets_count = Math.min(
    nccUnitStore.enrolled_cadets_count + 1,
    nccUnitStore.sanctioned_cadet_strength
  );
  return newCadet;
}

export function updateNccCadet(
  regimentalNumber: string,
  updates: Partial<NccCadetEnrollment>
): NccCadetEnrollment | null {
  const idx = nccCadetsStore.findIndex((c) => c.regimental_number === regimentalNumber);
  if (idx === -1) return null;

  const existing = nccCadetsStore[idx];
  const attended = updates.parades_attended ?? existing.parades_attended;
  const total = Math.max(updates.parades_total ?? existing.parades_total, 1);
  const pct = Number(((attended / total) * 100).toFixed(2));

  nccCadetsStore[idx] = {
    ...existing,
    ...updates,
    parades_attended: attended,
    parades_total: total,
    attendance_pct: pct,
    eligible_for_b_cert: pct >= 75 && (updates.academic_year ?? existing.academic_year) !== "1st Year",
    updated_at: new Date().toISOString(),
  };

  return nccCadetsStore[idx];
}

export function getNccParades(filters?: { category?: NccTrainingCategory; query?: string }): NccParadeTraining[] {
  let result = [...nccParadesStore];
  if (filters?.category) {
    result = result.filter((p) => p.category === filters.category);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.parade_code.toLowerCase().includes(q) ||
        p.parade_ground.toLowerCase().includes(q) ||
        p.instructor_name.toLowerCase().includes(q)
    );
  }
  return result;
}

export function logNccParade(
  data: Omit<NccParadeTraining, "id" | "parade_code" | "created_at" | "updated_at">
): NccParadeTraining {
  const newParade: NccParadeTraining = {
    ...data,
    id: `prd-${Date.now()}`,
    parade_code: generateNccParadeCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nccParadesStore.unshift(newParade);
  return newParade;
}

export function getNccCamps(filters?: { campType?: NccCampType; status?: NccCampStatus }): NccNationalCamp[] {
  let result = [...nccCampsStore];
  if (filters?.campType) {
    result = result.filter((c) => c.camp_type === filters.campType);
  }
  if (filters?.status) {
    result = result.filter((c) => c.status === filters.status);
  }
  return result;
}

export function createNccCamp(
  data: Omit<NccNationalCamp, "id" | "camp_code" | "created_at" | "updated_at">
): NccNationalCamp {
  const newCamp: NccNationalCamp = {
    ...data,
    id: `cmp-${Date.now()}`,
    camp_code: generateNccCampCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nccCampsStore.unshift(newCamp);
  return newCamp;
}

export function getNccCertificates(filters?: { regimentalNumber?: string }): NccCertificateExamination[] {
  let result = [...nccCertificatesStore];
  if (filters?.regimentalNumber) {
    result = result.filter((c) => c.regimental_number === filters.regimentalNumber);
  }
  return result;
}

export function issueNccCertificate(
  data: Omit<
    NccCertificateExamination,
    "id" | "certificate_code" | "total_score" | "grading" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): NccCertificateExamination {
  const certCode = generateNccCertificateCode(data.certificate_type);
  const written = Number(data.written_marks) || 0;
  const practical = Number(data.practical_drill_marks) || 0;
  const total = written + practical;
  const grading: NccCertificateGrade = total >= 400 ? "Alpha (A)" : total >= 300 ? "Bravo (B)" : "Charlie (C)";
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCert: NccCertificateExamination = {
    ...data,
    id: `ncc-cert-${Date.now()}`,
    certificate_code: certCode,
    written_marks: written,
    practical_drill_marks: practical,
    total_score: total,
    grading,
    issue_date: new Date().toISOString(),
    qr_payload: `NCC:${data.exam_year}:CERT:${certCode}:REG:${data.regimental_number}:GRADE:${grading.charAt(0)}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nccCertificatesStore.unshift(newCert);
  return newCert;
}
