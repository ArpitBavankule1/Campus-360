import {
  SidhSkillHubProfile,
  SidhNsqfCourse,
  SidhLearnerEnrollment,
  SidhAssessmentBatch,
  SidhSkillCertificate,
  SidhSummaryStats,
  SidhSectorCouncil,
  SidhSchemeType,
  SidhNsqfLevel,
  SidhLearnerStatus,
  SidhAssessmentStatus,
  SidhCertificateGrade,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateSidhLearnerId(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `SIDH-LRN-2026-${rand}`;
}

export function generateSidhCourseCode(sector: SidhSectorCouncil = "IT-ITeS Sector Skill Council NASSCOM"): string {
  const prefix = sector.includes("NASSCOM")
    ? "SSC/Q"
    : sector.includes("ESSCI")
    ? "ELE/Q"
    : sector.includes("ASDC")
    ? "ASC/Q"
    : sector.includes("SCGJ")
    ? "SGJ/Q"
    : sector.includes("BFSI")
    ? "BSC/Q"
    : "CSC/Q";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}${rand}`;
}

export function generateSidhAssessmentCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SIDH-ASM-2026-${rand}`;
}

export function generateSidhCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SIDH-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let sidhHubStore: SidhSkillHubProfile = {
  id: "sidh-hub-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  hub_code: "SIDH-MH-SH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  aishe_code: "C-48291",
  nsdc_partner_id: "TP-NSDC-MH-88412",
  ncvet_accreditation_tier: "Grade A+ Skill Hub (PMKVY 4.0)",
  nodal_officer_name: "Dr. Ashwini R. Deshpande",
  nodal_officer_email: "sidh.skillhub@campuslens.edu",
  nodal_officer_phone: "+91 98224 61904",
  sanctioned_intake: 320,
  active_learners_count: 294,
  placement_rate_pct: 91.2,
  naac_vocational_score: 98.9,
  hub_status: "Active NCVET Accredited",
  created_at: "2025-07-01T08:00:00Z",
  updated_at: "2026-12-01T09:30:00Z",
};

let sidhCoursesStore: SidhNsqfCourse[] = [
  {
    id: "crs-01",
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    sector_council: "IT-ITeS Sector Skill Council NASSCOM",
    scheme_type: "FutureSkills PRIME (MeitY-NASSCOM)",
    nsqf_level: "Level 6.0",
    theory_hours: 100,
    practical_ojt_hours: 180,
    abc_credits: 6,
    enrolled_learners: 88,
    lead_trainer_name: "Prof. Siddharth Kulkarni",
    batch_status: "Active Cohort",
    created_at: "2026-07-10T09:00:00Z",
  },
  {
    id: "crs-02",
    qp_code: "ELE/Q6102",
    course_title: "VLSI Physical Design & Semiconductor Verification",
    sector_council: "Electronics Sector Skills Council (ESSCI)",
    scheme_type: "PMKVY 4.0 (Skill Hub)",
    nsqf_level: "Level 6.5",
    theory_hours: 110,
    practical_ojt_hours: 190,
    abc_credits: 6,
    enrolled_learners: 64,
    lead_trainer_name: "Dr. Meenakshi Patil",
    batch_status: "Assessment Ready",
    created_at: "2026-07-12T09:00:00Z",
  },
  {
    id: "crs-03",
    qp_code: "ASC/Q8402",
    course_title: "EV Battery Management & Powertrain Diagnostics",
    sector_council: "Automotive Skills Development Council (ASDC)",
    scheme_type: "NAPS Embedded Apprenticeship",
    nsqf_level: "Level 5.5",
    theory_hours: 90,
    practical_ojt_hours: 150,
    abc_credits: 4,
    enrolled_learners: 52,
    lead_trainer_name: "Prof. Rajeshwar Kale",
    batch_status: "Active Cohort",
    created_at: "2026-08-01T09:00:00Z",
  },
  {
    id: "crs-04",
    qp_code: "SGJ/Q0108",
    course_title: "Solar Microgrid O&M & Green Hydrogen Technician",
    sector_council: "Skill Council for Green Jobs (SCGJ)",
    scheme_type: "PMKVY 4.0 (Skill Hub)",
    nsqf_level: "Level 5.0",
    theory_hours: 80,
    practical_ojt_hours: 140,
    abc_credits: 4,
    enrolled_learners: 48,
    lead_trainer_name: "Dr. Aniket Joshi",
    batch_status: "Completed",
    created_at: "2026-06-15T09:00:00Z",
  },
  {
    id: "crs-05",
    qp_code: "SSC/Q0901",
    course_title: "Cloud Security Analyst & SOC Operations",
    sector_council: "IT-ITeS Sector Skill Council NASSCOM",
    scheme_type: "NEP 2020 Skill Enhancement (SEC)",
    nsqf_level: "Level 5.5",
    theory_hours: 90,
    practical_ojt_hours: 150,
    abc_credits: 4,
    enrolled_learners: 42,
    lead_trainer_name: "Prof. Neha Gokhale",
    batch_status: "Active Cohort",
    created_at: "2026-08-20T09:00:00Z",
  },
];

let sidhLearnersStore: SidhLearnerEnrollment[] = [
  {
    id: "lrn-01",
    sidh_learner_id: "SIDH-LRN-2026-401928",
    full_name: "Aarav Vikramaditya Deshmukh",
    apaar_id: "APAAR-2026-901244",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year",
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    nsqf_level: "Level 6.0",
    ekyc_verified: true,
    hours_completed: 280,
    hours_required: 280,
    completion_pct: 100,
    abc_credits_earned: 6,
    status: "NSQF Certified",
    dossier_hash: "0x8a1c4f9201b77c2e1089da3410ef71bc90241a8e",
    created_at: "2026-07-15T10:00:00Z",
  },
  {
    id: "lrn-02",
    sidh_learner_id: "SIDH-LRN-2026-401955",
    full_name: "Ananya Shashank Kulkarni",
    apaar_id: "APAAR-2026-901312",
    department: "Electronics & Telecommunication",
    academic_year: "4th Year",
    qp_code: "ELE/Q6102",
    course_title: "VLSI Physical Design & Semiconductor Verification",
    nsqf_level: "Level 6.5",
    ekyc_verified: true,
    hours_completed: 292,
    hours_required: 300,
    completion_pct: 97.33,
    abc_credits_earned: 6,
    status: "Assessment Ready",
    dossier_hash: "0x5d9022ef88a124bc9011de2455fa8812cb0049e3",
    created_at: "2026-07-18T10:00:00Z",
  },
  {
    id: "lrn-03",
    sidh_learner_id: "SIDH-LRN-2026-402011",
    full_name: "Rohan Milind Bhosale",
    apaar_id: "APAAR-2026-901488",
    department: "Mechanical Engineering",
    academic_year: "3rd Year",
    qp_code: "ASC/Q8402",
    course_title: "EV Battery Management & Powertrain Diagnostics",
    nsqf_level: "Level 5.5",
    ekyc_verified: true,
    hours_completed: 210,
    hours_required: 240,
    completion_pct: 87.5,
    abc_credits_earned: 4,
    status: "OJT Placement",
    dossier_hash: "0x2e77bc1094ff8132de651109ac4419bd88712c0a",
    created_at: "2026-08-05T10:00:00Z",
  },
  {
    id: "lrn-04",
    sidh_learner_id: "SIDH-LRN-2026-402104",
    full_name: "Ishita Pravin Sawant",
    apaar_id: "APAAR-2026-901590",
    department: "Electrical Engineering",
    academic_year: "2nd Year",
    qp_code: "SGJ/Q0108",
    course_title: "Solar Microgrid O&M & Green Hydrogen Technician",
    nsqf_level: "Level 5.0",
    ekyc_verified: true,
    hours_completed: 220,
    hours_required: 220,
    completion_pct: 100,
    abc_credits_earned: 4,
    status: "NSQF Certified",
    dossier_hash: "0x91cf33aa8720bc1944fe002198de7611aa5432bc",
    created_at: "2026-06-20T10:00:00Z",
  },
  {
    id: "lrn-05",
    sidh_learner_id: "SIDH-LRN-2026-402290",
    full_name: "Kunal Rajendra Shinde",
    apaar_id: "APAAR-2026-901715",
    department: "Information Technology",
    academic_year: "2nd Year",
    qp_code: "SSC/Q0901",
    course_title: "Cloud Security Analyst & SOC Operations",
    nsqf_level: "Level 5.5",
    ekyc_verified: true,
    hours_completed: 168,
    hours_required: 240,
    completion_pct: 70,
    abc_credits_earned: 0,
    status: "In Training",
    dossier_hash: "0x4c19de8871aa0943bc551299fe1104dc77812b9e",
    created_at: "2026-08-25T10:00:00Z",
  },
];

let sidhAssessmentsStore: SidhAssessmentBatch[] = [
  {
    id: "asm-01",
    batch_code: "SIDH-ASM-2026-8104",
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    assessing_body: "Mettle-NASSCOM National Skill Assessment Agency",
    assessor_name: "Vikramjit Singhania (Certified SSC Assessor)",
    assessment_date: "2026-11-18T10:00:00Z",
    candidates_appeared: 86,
    candidates_passed: 82,
    pass_rate_pct: 95.35,
    avg_score_pct: 86.4,
    status: "Completed",
    created_at: "2026-11-05T09:00:00Z",
  },
  {
    id: "asm-02",
    batch_code: "SIDH-ASM-2026-6102",
    qp_code: "ELE/Q6102",
    course_title: "VLSI Physical Design & Semiconductor Verification",
    assessing_body: "ESSCI Semiconductor Verification Board",
    assessor_name: "Dr. Raghavendra Rao (ESSCI Panel)",
    assessment_date: "2026-12-14T10:00:00Z",
    candidates_appeared: 64,
    candidates_passed: 60,
    pass_rate_pct: 93.75,
    avg_score_pct: 84.8,
    status: "Proctoring Live",
    created_at: "2026-12-01T09:00:00Z",
  },
  {
    id: "asm-03",
    batch_code: "SIDH-ASM-2026-0108",
    qp_code: "SGJ/Q0108",
    course_title: "Solar Microgrid O&M & Green Hydrogen Technician",
    assessing_body: "SCGJ Green Skills Assessment Council",
    assessor_name: "Er. Pradeep Mahajan",
    assessment_date: "2026-10-25T09:30:00Z",
    candidates_appeared: 48,
    candidates_passed: 46,
    pass_rate_pct: 95.83,
    avg_score_pct: 88.2,
    status: "Completed",
    created_at: "2026-10-10T09:00:00Z",
  },
  {
    id: "asm-04",
    batch_code: "SIDH-ASM-2026-8402",
    qp_code: "ASC/Q8402",
    course_title: "EV Battery Management & Powertrain Diagnostics",
    assessing_body: "ASDC Automotive Testing & Certification Wing",
    assessor_name: "Sandeep Deshpande (ASDC Master Assessor)",
    assessment_date: "2026-12-22T10:00:00Z",
    candidates_appeared: 52,
    candidates_passed: 0,
    pass_rate_pct: 0,
    avg_score_pct: 0,
    status: "Scheduled",
    created_at: "2026-12-04T09:00:00Z",
  },
];

let sidhCertificatesStore: SidhSkillCertificate[] = [
  {
    id: "sidh-cert-01",
    certificate_code: "SIDH-CERT-2026-7410",
    sidh_learner_id: "SIDH-LRN-2026-401928",
    learner_name: "Aarav Vikramaditya Deshmukh",
    apaar_id: "APAAR-2026-901244",
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    nsqf_level: "Level 6.0",
    abc_credits_banked: 6,
    theory_score: 46,
    practical_viva_score: 48,
    total_score: 94,
    grade: "Distinction (O)",
    issue_date: "2026-11-24T12:00:00Z",
    qr_payload: "SIDH:NCVET:2026:CERT:SIDH-CERT-2026-7410:APAAR:APAAR-2026-901244:NSQF:6.0:ABC:6",
    verification_hash: "0xf29a1b884c2019de772a5510bc8812ef94301a22",
    status: "Issued Active",
    created_at: "2026-11-24T12:00:00Z",
  },
  {
    id: "sidh-cert-02",
    certificate_code: "SIDH-CERT-2026-6290",
    sidh_learner_id: "SIDH-LRN-2026-402104",
    learner_name: "Ishita Pravin Sawant",
    apaar_id: "APAAR-2026-901590",
    qp_code: "SGJ/Q0108",
    course_title: "Solar Microgrid O&M & Green Hydrogen Technician",
    nsqf_level: "Level 5.0",
    abc_credits_banked: 4,
    theory_score: 43,
    practical_viva_score: 45,
    total_score: 88,
    grade: "First Class (A+)",
    issue_date: "2026-11-02T12:00:00Z",
    qr_payload: "SIDH:NCVET:2026:CERT:SIDH-CERT-2026-6290:APAAR:APAAR-2026-901590:NSQF:5.0:ABC:4",
    verification_hash: "0x7c881a92ef0412bc3390aa1108fd4512ee9041b8",
    status: "Issued Active",
    created_at: "2026-11-02T12:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateSidhPlacementRate(hub: SidhSkillHubProfile): number {
  return Number(hub.placement_rate_pct.toFixed(1));
}

export function calculateSidhTotalTrainingHours(courses: SidhNsqfCourse[]): number {
  return courses.reduce(
    (sum, c) => sum + (c.theory_hours + c.practical_ojt_hours) * c.enrolled_learners,
    0
  );
}

export function calculateSidhTotalAbcCreditsBanked(learners: SidhLearnerEnrollment[]): number {
  return learners.reduce((sum, l) => sum + l.abc_credits_earned, 0);
}

export function calculateSidhAvgAssessmentPassRate(assessments: SidhAssessmentBatch[]): number {
  const evaluated = assessments.filter((a) => a.candidates_appeared > 0 && a.status !== "Scheduled");
  if (evaluated.length === 0) return 0;
  const totalPass = evaluated.reduce((sum, a) => sum + a.pass_rate_pct, 0);
  return Number((totalPass / evaluated.length).toFixed(2));
}

export function calculateSidhNaacVocationalScore(
  hub: SidhSkillHubProfile,
  avgPassRate: number
): number {
  const score = Math.min(99.9, hub.naac_vocational_score * 0.65 + avgPassRate * 0.35);
  return Number(score.toFixed(2));
}

// ============================================================================
// CRUD OPERATIONS
// ============================================================================

export function getSidhSummaryStats(): SidhSummaryStats {
  const avgPass = calculateSidhAvgAssessmentPassRate(sidhAssessmentsStore);
  const totalCredits = calculateSidhTotalAbcCreditsBanked(sidhLearnersStore);
  const totalHours = calculateSidhTotalTrainingHours(sidhCoursesStore);
  const activeCoursesCount = sidhCoursesStore.filter((c) => c.batch_status !== "Completed").length;

  return {
    hubCode: sidhHubStore.hub_code,
    nsdcPartnerId: sidhHubStore.nsdc_partner_id,
    accreditationTier: sidhHubStore.ncvet_accreditation_tier,
    activeLearners: sidhHubStore.active_learners_count,
    sanctionedIntake: sidhHubStore.sanctioned_intake,
    placementRatePct: calculateSidhPlacementRate(sidhHubStore),
    totalTrainingHours: totalHours,
    totalAbcCreditsBanked: totalCredits,
    avgAssessmentPassRate: avgPass,
    activeCoursesCount,
    naacVocationalScore: calculateSidhNaacVocationalScore(sidhHubStore, avgPass),
    hub: { ...sidhHubStore },
    courses: [...sidhCoursesStore],
    learners: [...sidhLearnersStore],
    assessments: [...sidhAssessmentsStore],
    certificates: [...sidhCertificatesStore],
  };
}

export function getSidhHub(): SidhSkillHubProfile {
  return { ...sidhHubStore };
}

export function updateSidhHub(updates: Partial<SidhSkillHubProfile>): SidhSkillHubProfile {
  sidhHubStore = {
    ...sidhHubStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...sidhHubStore };
}

export function getSidhCourses(filters?: {
  sectorCouncil?: SidhSectorCouncil;
  nsqfLevel?: SidhNsqfLevel;
  query?: string;
}): SidhNsqfCourse[] {
  let result = [...sidhCoursesStore];
  if (filters?.sectorCouncil) {
    result = result.filter((c) => c.sector_council === filters.sectorCouncil);
  }
  if (filters?.nsqfLevel) {
    result = result.filter((c) => c.nsqf_level === filters.nsqfLevel);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (c) =>
        c.course_title.toLowerCase().includes(q) ||
        c.qp_code.toLowerCase().includes(q) ||
        c.sector_council.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createSidhCourse(
  data: Omit<SidhNsqfCourse, "id" | "qp_code" | "created_at" | "updated_at"> & { qp_code?: string }
): SidhNsqfCourse {
  const newCourse: SidhNsqfCourse = {
    ...data,
    id: `crs-${Date.now()}`,
    qp_code: data.qp_code?.trim() || generateSidhCourseCode(data.sector_council),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  sidhCoursesStore.unshift(newCourse);
  return newCourse;
}

export function getSidhLearners(filters?: {
  qpCode?: string;
  status?: SidhLearnerStatus;
  query?: string;
}): SidhLearnerEnrollment[] {
  let result = [...sidhLearnersStore];
  if (filters?.qpCode) {
    result = result.filter((l) => l.qp_code === filters.qpCode);
  }
  if (filters?.status) {
    result = result.filter((l) => l.status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (l) =>
        l.full_name.toLowerCase().includes(q) ||
        l.sidh_learner_id.toLowerCase().includes(q) ||
        l.apaar_id.toLowerCase().includes(q) ||
        l.qp_code.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollSidhLearner(
  data: Omit<
    SidhLearnerEnrollment,
    "id" | "sidh_learner_id" | "completion_pct" | "abc_credits_earned" | "dossier_hash" | "created_at" | "updated_at"
  >
): SidhLearnerEnrollment {
  const required = Math.max(Number(data.hours_required) || 240, 1);
  const completed = Math.min(Number(data.hours_completed) || 0, required);
  const pct = Number(((completed / required) * 100).toFixed(2));
  const matchedCourse = sidhCoursesStore.find((c) => c.qp_code === data.qp_code);
  const credits = pct >= 90 ? matchedCourse?.abc_credits ?? 4 : 0;
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newLearner: SidhLearnerEnrollment = {
    ...data,
    id: `lrn-${Date.now()}`,
    sidh_learner_id: generateSidhLearnerId(),
    hours_completed: completed,
    hours_required: required,
    completion_pct: pct,
    abc_credits_earned: credits,
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  sidhLearnersStore.unshift(newLearner);
  sidhHubStore.active_learners_count = Math.min(
    sidhHubStore.active_learners_count + 1,
    sidhHubStore.sanctioned_intake
  );
  return newLearner;
}

export function updateSidhLearner(
  sidhLearnerId: string,
  updates: Partial<SidhLearnerEnrollment>
): SidhLearnerEnrollment | null {
  const idx = sidhLearnersStore.findIndex((l) => l.sidh_learner_id === sidhLearnerId);
  if (idx === -1) return null;

  const existing = sidhLearnersStore[idx];
  const completed = updates.hours_completed ?? existing.hours_completed;
  const required = Math.max(updates.hours_required ?? existing.hours_required, 1);
  const pct = Number(((completed / required) * 100).toFixed(2));

  sidhLearnersStore[idx] = {
    ...existing,
    ...updates,
    hours_completed: completed,
    hours_required: required,
    completion_pct: pct,
    updated_at: new Date().toISOString(),
  };
  return sidhLearnersStore[idx];
}

export function getSidhAssessments(filters?: {
  qpCode?: string;
  status?: SidhAssessmentStatus;
}): SidhAssessmentBatch[] {
  let result = [...sidhAssessmentsStore];
  if (filters?.qpCode) {
    result = result.filter((a) => a.qp_code === filters.qpCode);
  }
  if (filters?.status) {
    result = result.filter((a) => a.status === filters.status);
  }
  return result;
}

export function createSidhAssessment(
  data: Omit<SidhAssessmentBatch, "id" | "batch_code" | "pass_rate_pct" | "created_at" | "updated_at">
): SidhAssessmentBatch {
  const appeared = Math.max(Number(data.candidates_appeared) || 0, 0);
  const passed = Math.min(Number(data.candidates_passed) || 0, appeared);
  const passRate = appeared > 0 ? Number(((passed / appeared) * 100).toFixed(2)) : 0;

  const newBatch: SidhAssessmentBatch = {
    ...data,
    id: `asm-${Date.now()}`,
    batch_code: generateSidhAssessmentCode(),
    candidates_appeared: appeared,
    candidates_passed: passed,
    pass_rate_pct: passRate,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  sidhAssessmentsStore.unshift(newBatch);
  return newBatch;
}

export function getSidhCertificates(filters?: {
  sidhLearnerId?: string;
}): SidhSkillCertificate[] {
  let result = [...sidhCertificatesStore];
  if (filters?.sidhLearnerId) {
    result = result.filter((c) => c.sidh_learner_id === filters.sidhLearnerId);
  }
  return result;
}

export function issueSidhCertificate(
  data: Omit<
    SidhSkillCertificate,
    "id" | "certificate_code" | "total_score" | "grade" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): SidhSkillCertificate {
  const certCode = generateSidhCertificateCode();
  const theory = Number(data.theory_score) || 0;
  const practical = Number(data.practical_viva_score) || 0;
  const total = theory + practical;
  const grade: SidhCertificateGrade =
    total >= 90 ? "Distinction (O)" : total >= 75 ? "First Class (A+)" : "Competent (A)";
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCert: SidhSkillCertificate = {
    ...data,
    id: `sidh-cert-${Date.now()}`,
    certificate_code: certCode,
    theory_score: theory,
    practical_viva_score: practical,
    total_score: total,
    grade,
    issue_date: new Date().toISOString(),
    qr_payload: `SIDH:NCVET:2026:CERT:${certCode}:APAAR:${data.apaar_id}:NSQF:${data.nsqf_level}:ABC:${data.abc_credits_banked}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  sidhCertificatesStore.unshift(newCert);
  return newCert;
}
