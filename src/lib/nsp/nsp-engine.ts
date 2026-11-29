import {
  NspInstitutionalProfile,
  NspScholarshipScheme,
  NspStudentApplication,
  NspPfmsDbtDisbursement,
  NspComplianceCertificate,
  NspSummaryStats,
  NspInstitutionalTier,
  NspRegistrationStatus,
  NspAcademicYear,
  NspSchemeCategory,
  NspVerificationStage,
  NspPfmsStatus,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateNspApplicationId(): string {
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `NSP-2026-${rand}`;
}

export function generateNspTransactionId(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `PFMS-TXN-2026-${rand}`;
}

export function generateNspUtrNumber(): string {
  const rand = Math.floor(100000000000 + Math.random() * 900000000000);
  return `UTR${rand}`;
}

export function generateNspCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NSP-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (MOCK DATABASE PERSISTENCE)
// ============================================================================

let nspProfileStore: NspInstitutionalProfile = {
  id: "nsp-prof-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  college_aishe_code: "C-18824-2026",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  nodal_officer_name: "Dr. Sunanda R. Deshpande",
  nodal_officer_designation: "Institute Nodal Officer (INO) & Associate Dean",
  nodal_officer_email: "s.deshpande@campuslens.edu",
  nodal_officer_phone: "+91 98221 44019",
  institutional_tier: "Premier Tier-1",
  total_applications_verified: 420,
  total_disbursed_amount: 14500000.0,
  naac_criterion_5_1_score: 98.4,
  registration_status: "Verified Active",
  created_at: "2024-07-01T09:00:00Z",
  updated_at: "2026-10-29T10:00:00Z",
};

let nspSchemesStore: NspScholarshipScheme[] = [
  {
    id: "scheme-01",
    scheme_code: "NSP-PRAGATI-2026",
    scheme_name: "AICTE Pragati Scholarship for Girl Students (Degree)",
    ministry_department: "All India Council for Technical Education (AICTE)",
    category: "Girls In STEM (AICTE Pragati)",
    annual_grant_per_student: 50000.0,
    application_deadline: "2026-12-15T18:00:00Z",
    is_active: true,
    total_beneficiaries_enrolled: 142,
    created_at: "2026-08-01T10:00:00Z",
  },
  {
    id: "scheme-02",
    scheme_code: "NSP-SAKSHAM-2026",
    scheme_name: "AICTE Saksham Scholarship for Specially-Abled Students",
    ministry_department: "All India Council for Technical Education (AICTE)",
    category: "Differently-Abled (AICTE Saksham)",
    annual_grant_per_student: 50000.0,
    application_deadline: "2026-12-15T18:00:00Z",
    is_active: true,
    total_beneficiaries_enrolled: 38,
    created_at: "2026-08-01T10:00:00Z",
  },
  {
    id: "scheme-03",
    scheme_code: "NSP-CSSS-2026",
    scheme_name: "Central Sector Scheme of Scholarships for College & University Students",
    ministry_department: "Department of Higher Education, Ministry of Education",
    category: "Central Sector Scheme (CSSS)",
    annual_grant_per_student: 20000.0,
    application_deadline: "2026-12-20T18:00:00Z",
    is_active: true,
    total_beneficiaries_enrolled: 185,
    created_at: "2026-08-10T11:00:00Z",
  },
  {
    id: "scheme-04",
    scheme_code: "NSP-SWANATH-2026",
    scheme_name: "AICTE Swanath Scholarship Scheme (Orphan / Martyr Wards)",
    ministry_department: "All India Council for Technical Education (AICTE)",
    category: "Orphan / Martyr Wards (AICTE Swanath)",
    annual_grant_per_student: 50000.0,
    application_deadline: "2026-12-15T18:00:00Z",
    is_active: true,
    total_beneficiaries_enrolled: 15,
    created_at: "2026-08-15T10:00:00Z",
  },
  {
    id: "scheme-05",
    scheme_code: "NSP-POSTMATRIC-2026",
    scheme_name: "Post-Matric Scholarship Scheme for SC/ST/OBC Scholars",
    ministry_department: "Ministry of Social Justice and Empowerment",
    category: "Post-Matric SC/ST/OBC Welfare",
    annual_grant_per_student: 35000.0,
    application_deadline: "2026-12-30T18:00:00Z",
    is_active: true,
    total_beneficiaries_enrolled: 220,
    created_at: "2026-08-20T12:00:00Z",
  },
];

let nspApplicationsStore: NspStudentApplication[] = [
  {
    id: "app-01",
    application_id: "NSP-2026-88191",
    student_name: "Ananya Deshmukh",
    roll_number: "23CSE042",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year",
    apaar_id: "APAAR-2026-881901",
    scheme_code: "NSP-PRAGATI-2026",
    scheme_name: "AICTE Pragati Scholarship for Girl Students (Degree)",
    parental_annual_income: 380000.0,
    aadhaar_seeded_bank_name: "State Bank of India (SBI)",
    biometric_facerd_verified: true,
    verification_stage: "PFMS DBT Disbursed",
    dossier_hash: "0x88f1920acb0129bc10928f66100918bcda110291",
    created_at: "2026-09-01T10:00:00Z",
    updated_at: "2026-10-25T14:00:00Z",
  },
  {
    id: "app-02",
    application_id: "NSP-2026-88192",
    student_name: "Pooja Sharma",
    roll_number: "24ECE019",
    department: "Electronics & Telecommunication",
    academic_year: "2nd Year",
    apaar_id: "APAAR-2026-881902",
    scheme_code: "NSP-PRAGATI-2026",
    scheme_name: "AICTE Pragati Scholarship for Girl Students (Degree)",
    parental_annual_income: 420000.0,
    aadhaar_seeded_bank_name: "Bank of Baroda",
    biometric_facerd_verified: true,
    verification_stage: "Ministry Sanctioned",
    dossier_hash: "0x77fa1109bc1028fa110290ab9182390a18290119",
    created_at: "2026-09-05T11:30:00Z",
    updated_at: "2026-10-26T16:00:00Z",
  },
  {
    id: "app-03",
    application_id: "NSP-2026-88193",
    student_name: "Vikram K. Shinde",
    roll_number: "25MECH088",
    department: "Mechanical Engineering",
    academic_year: "1st Year",
    apaar_id: "APAAR-2026-881903",
    scheme_code: "NSP-CSSS-2026",
    scheme_name: "Central Sector Scheme of Scholarships for College & University Students",
    parental_annual_income: 250000.0,
    aadhaar_seeded_bank_name: "Punjab National Bank",
    biometric_facerd_verified: true,
    verification_stage: "College Level Verified",
    dossier_hash: "0x66ea9102819029bc102984810287410098fa0119",
    created_at: "2026-09-10T09:00:00Z",
    updated_at: "2026-10-24T12:00:00Z",
  },
  {
    id: "app-04",
    application_id: "NSP-2026-88194",
    student_name: "Aditya N. Roy",
    roll_number: "23IT021",
    department: "Information Technology",
    academic_year: "3rd Year",
    apaar_id: "APAAR-2026-881904",
    scheme_code: "NSP-SAKSHAM-2026",
    scheme_name: "AICTE Saksham Scholarship for Specially-Abled Students",
    parental_annual_income: 300000.0,
    aadhaar_seeded_bank_name: "Canara Bank",
    biometric_facerd_verified: true,
    verification_stage: "PFMS DBT Disbursed",
    dossier_hash: "0x55da8190bc1029381710928f66100918bcda1102",
    created_at: "2026-09-12T14:00:00Z",
    updated_at: "2026-10-25T11:00:00Z",
  },
  {
    id: "app-05",
    application_id: "NSP-2026-88195",
    student_name: "Isha Sundaram",
    roll_number: "24CIVIL015",
    department: "Civil Engineering",
    academic_year: "2nd Year",
    apaar_id: "APAAR-2026-881905",
    scheme_code: "NSP-POSTMATRIC-2026",
    scheme_name: "Post-Matric Scholarship Scheme for SC/ST/OBC Scholars",
    parental_annual_income: 200000.0,
    aadhaar_seeded_bank_name: "Union Bank of India",
    biometric_facerd_verified: true,
    verification_stage: "State Nodal Approved",
    dossier_hash: "0x44ca78190bc981029381710928f66100918bcda11",
    created_at: "2026-09-15T15:30:00Z",
    updated_at: "2026-10-27T09:00:00Z",
  },
];

let nspDisbursementsStore: NspPfmsDbtDisbursement[] = [
  {
    id: "dbt-01",
    transaction_id: "PFMS-TXN-2026-4011",
    application_id: "NSP-2026-88191",
    student_name: "Ananya Deshmukh",
    utr_number: "UTR982201948191",
    disbursed_amount: 50000.0,
    disbursement_date: "2026-10-25T10:30:00Z",
    central_share_amount: 50000.0,
    state_share_amount: 0.0,
    pfms_status: "Credited via PFMS DBT",
    created_at: "2026-10-25T10:30:00Z",
  },
  {
    id: "dbt-02",
    transaction_id: "PFMS-TXN-2026-4012",
    application_id: "NSP-2026-88194",
    student_name: "Aditya N. Roy",
    utr_number: "UTR982201948192",
    disbursed_amount: 50000.0,
    disbursement_date: "2026-10-25T11:00:00Z",
    central_share_amount: 50000.0,
    state_share_amount: 0.0,
    pfms_status: "Credited via PFMS DBT",
    created_at: "2026-10-25T11:00:00Z",
  },
];

let nspCertificatesStore: NspComplianceCertificate[] = [
  {
    id: "cert-01",
    certificate_code: "NSP-CERT-2026-0941",
    application_id: "NSP-2026-88191",
    student_name: "Ananya Deshmukh",
    apaar_id: "APAAR-2026-881901",
    scheme_name: "AICTE Pragati Scholarship for Girl Students",
    academic_session: "2026-27",
    total_scholarship_amount: 50000.0,
    issue_date: "2026-10-25T12:00:00Z",
    qr_payload: "NSP:2026:CERT:PRAGATI:APP-88191:HASH:0x88f1920acb0129",
    verification_hash: "0x88f1920acb0129bc10928f66100918bcda110291",
    status: "Issued Active",
    created_at: "2026-10-25T12:00:00Z",
  },
  {
    id: "cert-02",
    certificate_code: "NSP-CERT-2026-0942",
    application_id: "NSP-2026-88194",
    student_name: "Aditya N. Roy",
    apaar_id: "APAAR-2026-881904",
    scheme_name: "AICTE Saksham Differently-Abled Scholarship",
    academic_session: "2026-27",
    total_scholarship_amount: 50000.0,
    issue_date: "2026-10-25T13:00:00Z",
    qr_payload: "NSP:2026:CERT:SAKSHAM:APP-88194:HASH:0x55da8190bc1029",
    verification_hash: "0x55da8190bc1029381710928f66100918bcda1102",
    status: "Issued Active",
    created_at: "2026-10-25T13:00:00Z",
  },
];

// ============================================================================
// COMPUTATION & ANALYTICS ENGINES
// ============================================================================

export function calculateNspTotalDisbursed(disbursements: NspPfmsDbtDisbursement[]): number {
  if (!disbursements || disbursements.length === 0) return 0;
  return disbursements.reduce((acc, d) => acc + (Number(d.disbursed_amount) || 0), 0);
}

export function calculateNspVerificationSuccessRate(applications: NspStudentApplication[]): number {
  if (!applications || applications.length === 0) return 0;
  const verified = applications.filter((a) => a.verification_stage !== "Application Submitted").length;
  return Number(((verified / applications.length) * 100).toFixed(1));
}

export function calculateNspBiometricAuthRate(applications: NspStudentApplication[]): number {
  if (!applications || applications.length === 0) return 0;
  const bio = applications.filter((a) => a.biometric_facerd_verified).length;
  return Number(((bio / applications.length) * 100).toFixed(1));
}

export function calculateNspNaacCriterionScore(
  profile: NspInstitutionalProfile,
  totalDisbursed: number
): number {
  if (!profile) return 0;
  const base = 48.4;
  const bonus = Math.min((totalDisbursed / 20000000) * 50, 50);
  return Number((base + bonus).toFixed(2));
}

export function getNspSummaryStats(): NspSummaryStats {
  const totalDisbursed = calculateNspTotalDisbursed(nspDisbursementsStore);
  const naacScore = calculateNspNaacCriterionScore(nspProfileStore, totalDisbursed);

  return {
    collegeAisheCode: nspProfileStore.college_aishe_code,
    institutionalTier: nspProfileStore.institutional_tier,
    totalVerified: nspProfileStore.total_applications_verified,
    totalDisbursedAmount: nspProfileStore.total_disbursed_amount,
    naacCriterionScore: naacScore,
    activeSchemesCount: nspSchemesStore.filter((s) => s.is_active).length,
    profile: nspProfileStore,
    schemes: nspSchemesStore,
    applications: nspApplicationsStore,
    disbursements: nspDisbursementsStore,
    certificates: nspCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE METHODS
// ============================================================================

export function getNspProfile(): NspInstitutionalProfile {
  return nspProfileStore;
}

export function updateNspProfile(updates: Partial<NspInstitutionalProfile>): NspInstitutionalProfile {
  nspProfileStore = {
    ...nspProfileStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return nspProfileStore;
}

export function getNspSchemes(filters?: { category?: NspSchemeCategory; query?: string }): NspScholarshipScheme[] {
  let result = [...nspSchemesStore];
  if (filters?.category) {
    result = result.filter((s) => s.category === filters.category);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (s) =>
        s.scheme_name.toLowerCase().includes(q) ||
        s.scheme_code.toLowerCase().includes(q) ||
        s.ministry_department.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createNspScheme(
  data: Omit<NspScholarshipScheme, "id" | "scheme_code" | "total_beneficiaries_enrolled" | "created_at" | "updated_at">
): NspScholarshipScheme {
  const newScheme: NspScholarshipScheme = {
    ...data,
    id: `scheme-${Date.now()}`,
    scheme_code: `NSP-SCHEME-${Date.now().toString().slice(-4)}`,
    total_beneficiaries_enrolled: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nspSchemesStore.unshift(newScheme);
  return newScheme;
}

export function getNspApplications(filters?: {
  stage?: NspVerificationStage;
  schemeCode?: string;
  query?: string;
}): NspStudentApplication[] {
  let result = [...nspApplicationsStore];
  if (filters?.stage) {
    result = result.filter((a) => a.verification_stage === filters.stage);
  }
  if (filters?.schemeCode) {
    result = result.filter((a) => a.scheme_code === filters.schemeCode);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (a) =>
        a.student_name.toLowerCase().includes(q) ||
        a.application_id.toLowerCase().includes(q) ||
        a.roll_number.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q) ||
        a.scheme_name.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createNspApplication(
  data: Omit<NspStudentApplication, "id" | "application_id" | "verification_stage" | "dossier_hash" | "created_at" | "updated_at">
): NspStudentApplication {
  const appId = generateNspApplicationId();
  const hexHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newApp: NspStudentApplication = {
    ...data,
    id: `app-${Date.now()}`,
    application_id: appId,
    verification_stage: "College Level Verified",
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nspApplicationsStore.unshift(newApp);
  nspProfileStore.total_applications_verified += 1;
  return newApp;
}

export function updateNspApplicationStage(
  applicationId: string,
  stage: NspVerificationStage
): NspStudentApplication | null {
  const index = nspApplicationsStore.findIndex((a) => a.application_id === applicationId);
  if (index === -1) return null;

  nspApplicationsStore[index] = {
    ...nspApplicationsStore[index],
    verification_stage: stage,
    updated_at: new Date().toISOString(),
  };
  return nspApplicationsStore[index];
}

export function getNspDisbursements(filters?: { pfmsStatus?: NspPfmsStatus }): NspPfmsDbtDisbursement[] {
  let result = [...nspDisbursementsStore];
  if (filters?.pfmsStatus) {
    result = result.filter((d) => d.pfms_status === filters.pfmsStatus);
  }
  return result;
}

export function createNspDisbursement(
  data: Omit<NspPfmsDbtDisbursement, "id" | "transaction_id" | "utr_number" | "disbursement_date" | "pfms_status" | "created_at" | "updated_at">
): NspPfmsDbtDisbursement {
  const newDbt: NspPfmsDbtDisbursement = {
    ...data,
    id: `dbt-${Date.now()}`,
    transaction_id: generateNspTransactionId(),
    utr_number: generateNspUtrNumber(),
    disbursement_date: new Date().toISOString(),
    pfms_status: "Credited via PFMS DBT",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nspDisbursementsStore.unshift(newDbt);
  nspProfileStore.total_disbursed_amount += Number(data.disbursed_amount || 0);
  return newDbt;
}

export function getNspCertificates(filters?: { applicationId?: string }): NspComplianceCertificate[] {
  let result = [...nspCertificatesStore];
  if (filters?.applicationId) {
    result = result.filter((c) => c.application_id === filters.applicationId);
  }
  return result;
}

export function createNspCertificate(
  data: Omit<NspComplianceCertificate, "id" | "certificate_code" | "qr_payload" | "verification_hash" | "issue_date" | "status" | "created_at" | "updated_at">
): NspComplianceCertificate {
  const certCode = generateNspCertificateCode();
  const hexHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newCert: NspComplianceCertificate = {
    ...data,
    id: `cert-${Date.now()}`,
    certificate_code: certCode,
    issue_date: new Date().toISOString(),
    qr_payload: `NSP:2026:CERT:${certCode}:APP:${data.application_id}:HASH:${hexHash.slice(0, 16)}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nspCertificatesStore.unshift(newCert);
  return newCert;
}
