/**
 * Phase 60: Smart Campus National Apprenticeship Training Scheme (NATS 2.0)
 * & Industry Internship Gateway Engine
 * In-memory stateful store, cryptographic token generators, seed data, and BOAT/DBT analytics.
 */

import {
  NatsInstitutionalProfile,
  NatsStudentEnrollment,
  NatsApprenticeshipContract,
  NatsStipendDisbursement,
  NatsCertificateIssuance,
  NatsSummaryStats,
  NatsBoatRegion,
  NatsQualificationTier,
  NatsDossierStatus,
  NatsApprenticeCategory,
  NatsContractStatus,
  NatsDisbursementStatus,
  NatsCertificateType,
  NatsCertificateGrade,
  NatsValidityStatus,
} from "@/types";

// ==========================================
// Cryptographic & Format Generators
// ==========================================

export function generateNatsStudentCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const hex = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `NAT-STU-2026-${hex}-${num}`;
}

export function generateNatsContractCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const hex = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `NAT-CON-2026-${hex}-${num}`;
}

export function generateNatsDisbursementCode(): string {
  const num = Math.floor(100 + Math.random() * 900);
  const hex = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `NAT-STIP-2026-${hex}-${num}`;
}

export function generateNatsCertificateCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const hex = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `NAT-NAC-2026-${hex}-${num}`;
}

export function generateNatsSecurityHash(payload: string = ""): string {
  const chars = "0123456789abcdef";
  let hash = "sha256:boat:0x";
  for (let i = 0; i < 36; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

// ==========================================
// Seed Data
// ==========================================

export const MOCK_NATS_PROFILE: NatsInstitutionalProfile = {
  id: "nats-prof-20419",
  nats_institution_code: "NATS-INST-MH-20419",
  aishe_code: "C-41258",
  boat_region: "BOAT Western Region (Mumbai)",
  nodal_officer_name: "Prof. Rajeshwari K. Senapati",
  nodal_officer_email: "nats.nodal@campuslens.edu.in",
  nodal_officer_phone: "+91 98202 33418",
  establishment_category: "Higher Education Institute (HEI)",
  enrolled_students_count: 420,
  active_contracts_count: 165,
  total_dbt_disbursed_lakhs: 48.60,
  partner_industries_count: 42,
  compliance_score: 96.50,
  portal_status: "Active",
  created_at: "2026-01-10T09:00:00Z",
  updated_at: "2026-10-25T11:00:00Z",
};

export const MOCK_NATS_STUDENTS: NatsStudentEnrollment[] = [
  {
    id: "stu-1",
    student_nats_id: "NAT-STU-2026-8841",
    student_name: "Aditya Narayan Verma",
    apaar_id: "9918-2041-7723",
    enrollment_roll: "2023-BTECH-CSE-042",
    discipline: "Computer Science & Engineering",
    qualification_tier: "Graduate Apprentice",
    passout_year: 2026,
    bank_aadhaar_seeded: true,
    dossier_status: "Contracted",
    dossier_hash: "sha256:boat:0x89f41a0b3e5c7d9e11223344",
    created_at: "2026-02-15T10:30:00Z",
    updated_at: "2026-08-20T14:10:00Z",
  },
  {
    id: "stu-2",
    student_nats_id: "NAT-STU-2026-8842",
    student_name: "Pooja Suresh Kadam",
    apaar_id: "8821-3310-9944",
    enrollment_roll: "2023-BTECH-MECH-019",
    discipline: "Mechanical & Automation Engineering",
    qualification_tier: "Graduate Apprentice",
    passout_year: 2026,
    bank_aadhaar_seeded: true,
    dossier_status: "Contracted",
    dossier_hash: "sha256:boat:0x41bb33dd88cc99ee11aa22bb",
    created_at: "2026-03-01T11:00:00Z",
    updated_at: "2026-09-05T09:30:00Z",
  },
  {
    id: "stu-3",
    student_nats_id: "NAT-STU-2026-8843",
    student_name: "Rohan Vinod Nair",
    apaar_id: "7749-1120-6655",
    enrollment_roll: "2024-DIP-ECE-012",
    discipline: "Electronics & VLSI Design",
    qualification_tier: "Technician/Diploma Apprentice",
    passout_year: 2026,
    bank_aadhaar_seeded: true,
    dossier_status: "Verified",
    dossier_hash: "sha256:boat:0x55aa66bb77cc88dd99ee00ff",
    created_at: "2026-03-15T12:00:00Z",
    updated_at: "2026-09-18T16:45:00Z",
  },
  {
    id: "stu-4",
    student_nats_id: "NAT-STU-2026-8844",
    student_name: "Sneha Rameshwar Joshi",
    apaar_id: "6612-4490-8811",
    enrollment_roll: "2023-BTECH-CIVIL-031",
    discipline: "Civil & Infrastructure Engineering",
    qualification_tier: "Graduate Apprentice",
    passout_year: 2026,
    bank_aadhaar_seeded: true,
    dossier_status: "Contracted",
    dossier_hash: "sha256:boat:0x77ee88ff99aa00bb11cc22dd",
    created_at: "2026-04-10T14:20:00Z",
    updated_at: "2026-10-02T11:15:00Z",
  },
  {
    id: "stu-5",
    student_nats_id: "NAT-STU-2026-8845",
    student_name: "Farhan Altaf Mir",
    apaar_id: "5533-8821-4409",
    enrollment_roll: "2023-BTECH-BIO-008",
    discipline: "Biotechnology & Computational Biology",
    qualification_tier: "Degree Apprentice (Embedded)",
    passout_year: 2026,
    bank_aadhaar_seeded: true,
    dossier_status: "Verified",
    dossier_hash: "sha256:boat:0x11aa22bb33cc44dd55ee66ff",
    created_at: "2026-05-02T09:40:00Z",
    updated_at: "2026-10-15T15:20:00Z",
  },
];

export const MOCK_NATS_CONTRACTS: NatsApprenticeshipContract[] = [
  {
    id: "con-1",
    contract_code: "NAT-CON-2026-3192",
    student_id: "stu-1",
    student_name: "Aditya Narayan Verma",
    student_nats_id: "NAT-STU-2026-8841",
    establishment_name: "Tata Motors Limited (Pune Mobility Plant)",
    establishment_reg_no: "EST-MH-94182",
    apprentice_category: "Graduate Engineering",
    training_discipline: "Automotive Embedded Software & EV Telemetry",
    duration_months: 12,
    start_date: "2026-07-01",
    end_date: "2027-06-30",
    industry_stipend_monthly: 12500.00,
    govt_dbt_share_monthly: 4500.00,
    total_stipend_monthly: 17000.00,
    contract_status: "Active",
    boat_approval_ref: "BOAT/WR/APPR/2026/89412",
    industry_mentor_name: "Shri Vikramaditya Kulkarni (Chief Engineer - Powertrain)",
    created_at: "2026-06-20T10:00:00Z",
    updated_at: "2026-07-01T09:00:00Z",
  },
  {
    id: "con-2",
    contract_code: "NAT-CON-2026-3193",
    student_id: "stu-2",
    student_name: "Pooja Suresh Kadam",
    student_nats_id: "NAT-STU-2026-8842",
    establishment_name: "Larsen & Toubro Heavy Engineering",
    establishment_reg_no: "EST-MH-71204",
    apprentice_category: "Graduate Engineering",
    training_discipline: "Precision Robotics & CNC Manufacturing",
    duration_months: 12,
    start_date: "2026-08-01",
    end_date: "2027-07-31",
    industry_stipend_monthly: 11500.00,
    govt_dbt_share_monthly: 4500.00,
    total_stipend_monthly: 16000.00,
    contract_status: "Active",
    boat_approval_ref: "BOAT/WR/APPR/2026/90214",
    industry_mentor_name: "Smt. Manjula Rao (Plant Operations Head)",
    created_at: "2026-07-15T11:30:00Z",
    updated_at: "2026-08-01T08:30:00Z",
  },
  {
    id: "con-3",
    contract_code: "NAT-CON-2026-3194",
    student_id: "stu-4",
    student_name: "Sneha Rameshwar Joshi",
    student_nats_id: "NAT-STU-2026-8844",
    establishment_name: "Siemens India Smart Infrastructure",
    establishment_reg_no: "EST-MH-65019",
    apprentice_category: "NEP Embedded Internship",
    training_discipline: "Smart Grid & Building Energy Automation",
    duration_months: 6,
    start_date: "2026-09-01",
    end_date: "2027-02-28",
    industry_stipend_monthly: 10500.00,
    govt_dbt_share_monthly: 4500.00,
    total_stipend_monthly: 15000.00,
    contract_status: "Active",
    boat_approval_ref: "BOAT/WR/APPR/2026/91048",
    industry_mentor_name: "Dr. Anirudh Bhatia (Lead Grid Solutions)",
    created_at: "2026-08-10T14:00:00Z",
    updated_at: "2026-09-01T09:15:00Z",
  },
  {
    id: "con-4",
    contract_code: "NAT-CON-2026-3195",
    student_id: "stu-3",
    student_name: "Rohan Vinod Nair",
    student_nats_id: "NAT-STU-2026-8843",
    establishment_name: "Infosys Limited - Software Engineering Division",
    establishment_reg_no: "EST-KA-11849",
    apprentice_category: "Technician Apprentice",
    training_discipline: "Cloud Microservices & Enterprise DevOps",
    duration_months: 12,
    start_date: "2026-10-01",
    end_date: "2027-09-30",
    industry_stipend_monthly: 9500.00,
    govt_dbt_share_monthly: 4000.00,
    total_stipend_monthly: 13500.00,
    contract_status: "Approved_BOAT",
    boat_approval_ref: "BOAT/SR/APPR/2026/92330",
    industry_mentor_name: "Ms. Shalini Murthy (Delivery Manager)",
    created_at: "2026-09-12T16:00:00Z",
    updated_at: "2026-09-28T10:45:00Z",
  },
  {
    id: "con-5",
    contract_code: "NAT-CON-2026-3196",
    student_id: "stu-5",
    student_name: "Farhan Altaf Mir",
    student_nats_id: "NAT-STU-2026-8845",
    establishment_name: "Serum Institute of India - Biopharma Labs",
    establishment_reg_no: "EST-MH-82910",
    apprentice_category: "NEP Embedded Internship",
    training_discipline: "Downstream Bioprocess Validation & GMP",
    duration_months: 6,
    start_date: "2026-11-01",
    end_date: "2027-04-30",
    industry_stipend_monthly: 12000.00,
    govt_dbt_share_monthly: 4500.00,
    total_stipend_monthly: 16500.00,
    contract_status: "Submitted",
    boat_approval_ref: "BOAT/WR/APPR/2026/PENDING",
    industry_mentor_name: "Dr. Cyrus V. Bharucha (Director of Quality Control)",
    created_at: "2026-10-18T11:20:00Z",
    updated_at: "2026-10-24T17:00:00Z",
  },
];

export const MOCK_NATS_DISBURSEMENTS: NatsStipendDisbursement[] = [
  {
    id: "stip-1",
    disbursement_code: "NAT-STIP-2026-104",
    contract_id: "con-1",
    contract_code: "NAT-CON-2026-3192",
    student_name: "Aditya Narayan Verma",
    establishment_name: "Tata Motors Limited",
    pay_month_year: "September 2026",
    attendance_days: 26,
    total_stipend_claimed: 17000.00,
    industry_share_paid: 12500.00,
    dbt_govt_subsidy: 4500.00,
    pfms_batch_ref: "PFMS-NATS-2026-09-881920",
    disbursement_status: "DBT_Credited",
    processed_date: "2026-10-05",
    created_at: "2026-10-02T10:00:00Z",
    updated_at: "2026-10-05T14:30:00Z",
  },
  {
    id: "stip-2",
    disbursement_code: "NAT-STIP-2026-105",
    contract_id: "con-2",
    contract_code: "NAT-CON-2026-3193",
    student_name: "Pooja Suresh Kadam",
    establishment_name: "Larsen & Toubro Heavy Engineering",
    pay_month_year: "September 2026",
    attendance_days: 25,
    total_stipend_claimed: 16000.00,
    industry_share_paid: 11500.00,
    dbt_govt_subsidy: 4500.00,
    pfms_batch_ref: "PFMS-NATS-2026-09-881921",
    disbursement_status: "DBT_Credited",
    processed_date: "2026-10-05",
    created_at: "2026-10-02T10:15:00Z",
    updated_at: "2026-10-05T14:40:00Z",
  },
  {
    id: "stip-3",
    disbursement_code: "NAT-STIP-2026-106",
    contract_id: "con-3",
    contract_code: "NAT-CON-2026-3194",
    student_name: "Sneha Rameshwar Joshi",
    establishment_name: "Siemens India Smart Infrastructure",
    pay_month_year: "September 2026",
    attendance_days: 24,
    total_stipend_claimed: 15000.00,
    industry_share_paid: 10500.00,
    dbt_govt_subsidy: 4500.00,
    pfms_batch_ref: "PFMS-NATS-2026-09-881922",
    disbursement_status: "DBT_Credited",
    processed_date: "2026-10-06",
    created_at: "2026-10-03T09:45:00Z",
    updated_at: "2026-10-06T11:20:00Z",
  },
  {
    id: "stip-4",
    disbursement_code: "NAT-STIP-2026-107",
    contract_id: "con-1",
    contract_code: "NAT-CON-2026-3192",
    student_name: "Aditya Narayan Verma",
    establishment_name: "Tata Motors Limited",
    pay_month_year: "October 2026",
    attendance_days: 25,
    total_stipend_claimed: 17000.00,
    industry_share_paid: 12500.00,
    dbt_govt_subsidy: 4500.00,
    pfms_batch_ref: "PFMS-NATS-2026-10-901412",
    disbursement_status: "Industry_Credited",
    processed_date: "2026-10-24",
    created_at: "2026-10-22T15:00:00Z",
    updated_at: "2026-10-24T18:10:00Z",
  },
  {
    id: "stip-5",
    disbursement_code: "NAT-STIP-2026-108",
    contract_id: "con-2",
    contract_code: "NAT-CON-2026-3193",
    student_name: "Pooja Suresh Kadam",
    establishment_name: "Larsen & Toubro Heavy Engineering",
    pay_month_year: "October 2026",
    attendance_days: 26,
    total_stipend_claimed: 16000.00,
    industry_share_paid: 11500.00,
    dbt_govt_subsidy: 4500.00,
    pfms_batch_ref: "PFMS-NATS-2026-10-901413",
    disbursement_status: "Pending_Approval",
    processed_date: "2026-10-25",
    created_at: "2026-10-24T16:00:00Z",
    updated_at: "2026-10-25T10:00:00Z",
  },
];

export const MOCK_NATS_CERTIFICATES: NatsCertificateIssuance[] = [
  {
    id: "cert-1",
    certificate_code: "NAT-NAC-2026-7718",
    student_id: "stu-1",
    student_name: "Aditya Narayan Verma",
    student_nats_id: "NAT-STU-2026-8841",
    contract_id: "con-1",
    establishment_name: "Tata Motors Limited",
    certificate_type: "National Apprenticeship Certificate (NAC)",
    final_grade: "O",
    assessed_score_pct: 95.50,
    boat_seal_signature: "DIGISIGN:BOAT-WR-DIRECTOR-MUMBAI-VERIFIED",
    qr_verification_hash: "sha256:boat:nac:0x7718aaee99bb44cc33221100",
    issue_date: "2026-10-20",
    validity_status: "Issued",
    created_at: "2026-10-20T11:00:00Z",
    updated_at: "2026-10-20T11:00:00Z",
  },
  {
    id: "cert-2",
    certificate_code: "NAT-NAC-2026-7719",
    student_id: "stu-2",
    student_name: "Pooja Suresh Kadam",
    student_nats_id: "NAT-STU-2026-8842",
    contract_id: "con-2",
    establishment_name: "Larsen & Toubro Heavy Engineering",
    certificate_type: "National Apprenticeship Certificate (NAC)",
    final_grade: "A+",
    assessed_score_pct: 91.20,
    boat_seal_signature: "DIGISIGN:BOAT-WR-DIRECTOR-MUMBAI-VERIFIED",
    qr_verification_hash: "sha256:boat:nac:0x7719bbff00cc55dd44332211",
    issue_date: "2026-10-21",
    validity_status: "Issued",
    created_at: "2026-10-21T12:00:00Z",
    updated_at: "2026-10-21T12:00:00Z",
  },
  {
    id: "cert-3",
    certificate_code: "NAT-COP-2026-7720",
    student_id: "stu-3",
    student_name: "Rohan Vinod Nair",
    student_nats_id: "NAT-STU-2026-8843",
    contract_id: "con-4",
    establishment_name: "Infosys Limited",
    certificate_type: "Certificate of Proficiency (COP)",
    final_grade: "A",
    assessed_score_pct: 88.00,
    boat_seal_signature: "DIGISIGN:BOAT-SR-DIRECTOR-CHENNAI-VERIFIED",
    qr_verification_hash: "sha256:boat:cop:0x7720cc0011dd66ee55443322",
    issue_date: "2026-10-22",
    validity_status: "Issued",
    created_at: "2026-10-22T14:30:00Z",
    updated_at: "2026-10-22T14:30:00Z",
  },
  {
    id: "cert-4",
    certificate_code: "NAT-NAC-2026-7721",
    student_id: "stu-4",
    student_name: "Sneha Rameshwar Joshi",
    student_nats_id: "NAT-STU-2026-8844",
    contract_id: "con-3",
    establishment_name: "Siemens India Smart Infrastructure",
    certificate_type: "National Apprenticeship Certificate (NAC)",
    final_grade: "O",
    assessed_score_pct: 94.00,
    boat_seal_signature: "DIGISIGN:BOAT-WR-DIRECTOR-MUMBAI-VERIFIED",
    qr_verification_hash: "sha256:boat:nac:0x7721ddee22ff77aa66554433",
    issue_date: "2026-10-23",
    validity_status: "Issued",
    created_at: "2026-10-23T15:10:00Z",
    updated_at: "2026-10-23T15:10:00Z",
  },
];

// ==========================================
// In-Memory Stateful Stores
// ==========================================

let profileStore: NatsInstitutionalProfile = { ...MOCK_NATS_PROFILE };
let studentsStore: NatsStudentEnrollment[] = [...MOCK_NATS_STUDENTS];
let contractsStore: NatsApprenticeshipContract[] = [...MOCK_NATS_CONTRACTS];
let disbursementsStore: NatsStipendDisbursement[] = [...MOCK_NATS_DISBURSEMENTS];
let certificatesStore: NatsCertificateIssuance[] = [...MOCK_NATS_CERTIFICATES];

// ==========================================
// Store Operations
// ==========================================

export function getNatsProfile(): NatsInstitutionalProfile {
  return { ...profileStore };
}

export function updateNatsProfile(
  updates: Partial<NatsInstitutionalProfile>
): NatsInstitutionalProfile {
  profileStore = {
    ...profileStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...profileStore };
}

export function getNatsStudents(): NatsStudentEnrollment[] {
  return [...studentsStore];
}

export function addNatsStudent(
  item: Omit<NatsStudentEnrollment, "id" | "created_at" | "updated_at">
): NatsStudentEnrollment {
  const newStudent: NatsStudentEnrollment = {
    ...item,
    id: `stu-${Date.now()}`,
    student_nats_id: item.student_nats_id || generateNatsStudentCode(),
    dossier_hash: item.dossier_hash || generateNatsSecurityHash(item.student_name),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  studentsStore.unshift(newStudent);
  profileStore.enrolled_students_count += 1;
  return newStudent;
}

export function getNatsContracts(): NatsApprenticeshipContract[] {
  return [...contractsStore];
}

export function addNatsContract(
  item: Omit<NatsApprenticeshipContract, "id" | "created_at" | "updated_at">
): NatsApprenticeshipContract {
  const newContract: NatsApprenticeshipContract = {
    ...item,
    id: `con-${Date.now()}`,
    contract_code: item.contract_code || generateNatsContractCode(),
    boat_approval_ref: item.boat_approval_ref || `BOAT/WR/APPR/2026/${Math.floor(10000 + Math.random() * 90000)}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  contractsStore.unshift(newContract);
  if (newContract.contract_status === "Active") {
    profileStore.active_contracts_count += 1;
  }
  return newContract;
}

export function updateNatsContract(
  id: string,
  updates: Partial<NatsApprenticeshipContract>
): NatsApprenticeshipContract | null {
  const index = contractsStore.findIndex((c) => c.id === id);
  if (index === -1) return null;

  contractsStore[index] = {
    ...contractsStore[index],
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...contractsStore[index] };
}

export function getNatsDisbursements(): NatsStipendDisbursement[] {
  return [...disbursementsStore];
}

export function addNatsDisbursement(
  item: Omit<NatsStipendDisbursement, "id" | "created_at" | "updated_at">
): NatsStipendDisbursement {
  const newDisbursement: NatsStipendDisbursement = {
    ...item,
    id: `stip-${Date.now()}`,
    disbursement_code: item.disbursement_code || generateNatsDisbursementCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  disbursementsStore.unshift(newDisbursement);
  return newDisbursement;
}

export function getNatsCertificates(): NatsCertificateIssuance[] {
  return [...certificatesStore];
}

export function addNatsCertificate(
  item: Omit<NatsCertificateIssuance, "id" | "created_at" | "updated_at">
): NatsCertificateIssuance {
  const newCert: NatsCertificateIssuance = {
    ...item,
    id: `cert-${Date.now()}`,
    certificate_code: item.certificate_code || generateNatsCertificateCode(),
    qr_verification_hash: item.qr_verification_hash || generateNatsSecurityHash(item.student_name),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  certificatesStore.unshift(newCert);
  return newCert;
}

// ==========================================
// Computation & Telemetry Analytics
// ==========================================

export function calculateNatsPlacementRate(): number {
  if (studentsStore.length === 0) return 0;
  const contractedCount = studentsStore.filter(
    (s) => s.dossier_status === "Contracted" || s.dossier_status === "Completed"
  ).length;
  return Math.min(100, Math.round((contractedCount / studentsStore.length) * 100));
}

export function calculateDbtDisbursementTotal(): number {
  const sum = disbursementsStore.reduce((acc, d) => acc + d.dbt_govt_subsidy, 0);
  return Number((sum / 100000).toFixed(2));
}

export function calculateActiveApprenticeshipsCount(): number {
  return contractsStore.filter((c) => c.contract_status === "Active").length;
}

export function calculateBoatComplianceScore(): number {
  const totalContracts = contractsStore.length;
  if (totalContracts === 0) return 100;
  const approvedContracts = contractsStore.filter(
    (c) => c.contract_status === "Active" || c.contract_status === "Approved_BOAT" || c.contract_status === "Completed"
  ).length;
  return Number(((approvedContracts / totalContracts) * 100).toFixed(1));
}

export function getNatsSummaryStats(): NatsSummaryStats {
  return {
    natsInstitutionCode: profileStore.nats_institution_code,
    aisheCode: profileStore.aishe_code,
    boatRegion: profileStore.boat_region,
    nodalOfficerName: profileStore.nodal_officer_name,
    establishmentCategory: profileStore.establishment_category,
    enrolledStudentsCount: studentsStore.length,
    activeContractsCount: calculateActiveApprenticeshipsCount(),
    partnerIndustriesCount: profileStore.partner_industries_count,
    totalDbtDisbursedLakhs: profileStore.total_dbt_disbursed_lakhs,
    complianceScore: calculateBoatComplianceScore(),
    placementRatePct: calculateNatsPlacementRate(),
    activeApprenticeshipsCount: calculateActiveApprenticeshipsCount(),
    profile: { ...profileStore },
    students: [...studentsStore],
    contracts: [...contractsStore],
    disbursements: [...disbursementsStore],
    certificates: [...certificatesStore],
  };
}
