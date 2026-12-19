import {
  MmttpInstitutionalCenter,
  MmttpNepProgram,
  MmttpFacultyTrainee,
  MmttpPedagogyProject,
  MmttpCasCertificate,
  MmttpSummaryStats,
  MmttpTrackCategory,
  MmttpCompletionStatus,
  MmttpCertificateGrade,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateMmttpProgramCode(
  track: MmttpTrackCategory = "NEP 2020 Orientation & Sensitization"
): string {
  const prefix = track.includes("Guru-Dakshta")
    ? "FIP"
    : track.includes("Refresher")
    ? "RC"
    : track.includes("Leadership")
    ? "NFLP"
    : track.includes("Short Term")
    ? "STP"
    : "NEP";
  const rand = Math.floor(100 + Math.random() * 900);
  return `MMTTP-${prefix}-2026-${rand}`;
}

export function generateMmttpTraineeCode(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `MMTTP-FAC-2026-${rand}`;
}

export function generateMmttpProjectCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `MMTTP-PED-2026-${rand}`;
}

export function generateMmttpCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MMTTP-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let mmttpCenterStore: MmttpInstitutionalCenter = {
  id: "mmttp-ctr-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  center_code: "UGC-MMTTC-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  aishe_code: "C-48291",
  center_tier: "UGC-Approved Malaviya Mission TTC",
  director_name: "Prof. (Dr.) Vandana K. Joshi",
  director_email: "mmttc.director@campuslens.edu",
  director_phone: "+91 98231 40819",
  total_programs_conducted: 32,
  total_faculty_trained: 940,
  cas_credit_compliance_rate: 97.6,
  naac_criterion_6_score: 99.3,
  center_status: "Active UGC-MMTTP Accredited",
  created_at: "2024-06-01T09:00:00Z",
  updated_at: "2026-12-19T10:00:00Z",
};

let mmttpProgramsStore: MmttpNepProgram[] = [
  {
    id: "mprog-01",
    program_code: "MMTTP-NEP-2026-401",
    title: "NEP 2020 Orientation & Sensitization: Holistic Education, ABC & IKS Integration",
    track_category: "NEP 2020 Orientation & Sensitization",
    theme_pillar: "Holistic & Multidisciplinary Education + IKS",
    duration_days: 8,
    cas_credits: 2,
    start_date: "2026-11-10T09:30:00Z",
    max_seats: 120,
    enrolled_count: 114,
    program_status: "Completed",
    created_at: "2026-10-15T09:00:00Z",
  },
  {
    id: "mprog-02",
    program_code: "MMTTP-FIP-2026-405",
    title: "24th Guru-Dakshta Faculty Induction Programme (FIP) for Assistant Professors",
    track_category: "Guru-Dakshta Faculty Induction (FIP)",
    theme_pillar: "Academic Leadership, Outcome-Based Education & Research Ethics",
    duration_days: 30,
    cas_credits: 4,
    start_date: "2026-11-24T09:00:00Z",
    max_seats: 80,
    enrolled_count: 76,
    program_status: "Ongoing Batch",
    created_at: "2026-11-01T10:00:00Z",
  },
  {
    id: "mprog-03",
    program_code: "MMTTP-RC-2026-412",
    title: "2-Week Refresher Course in Generative AI, Quantum Computing & Cyber Resilience",
    track_category: "Subject Refresher Course (2-Week)",
    theme_pillar: "ICT, Digital Pedagogy & Deep-Tech Curriculum",
    duration_days: 14,
    cas_credits: 3,
    start_date: "2026-12-28T09:30:00Z",
    max_seats: 90,
    enrolled_count: 68,
    program_status: "Admissions Open",
    created_at: "2026-11-20T11:00:00Z",
  },
  {
    id: "mprog-04",
    program_code: "MMTTP-NFLP-2026-419",
    title: "Nurturing Future Leadership Programme (NFLP) for Heads of Departments & Deans",
    track_category: "Nurturing Future Leadership Program",
    theme_pillar: "Academic Leadership, Governance & Accreditation Mastery",
    duration_days: 5,
    cas_credits: 2,
    start_date: "2026-10-14T09:30:00Z",
    max_seats: 45,
    enrolled_count: 45,
    program_status: "Completed",
    created_at: "2026-09-25T10:00:00Z",
  },
];

let mmttpTraineesStore: MmttpFacultyTrainee[] = [
  {
    id: "mtrn-01",
    trainee_code: "MMTTP-FAC-2026-501201",
    faculty_name: "Dr. Ashwini R. Gokhale",
    designation: "Associate Professor",
    department: "Computer Science & Engineering",
    orcid_or_vidwan_id: "VIDWAN-188421",
    program_code: "MMTTP-NEP-2026-401",
    program_title: "NEP 2020 Orientation & Sensitization: Holistic Education, ABC & IKS Integration",
    attendance_pct: 96.5,
    mcq_assessment_score: 92.0,
    capstone_pedagogy_submitted: true,
    completion_status: "CAS Certified",
    dossier_hash: "0x7b21cf90a819e2c11084a9120bc7812ea994022d",
    created_at: "2026-11-10T09:00:00Z",
  },
  {
    id: "mtrn-02",
    trainee_code: "MMTTP-FAC-2026-501209",
    faculty_name: "Prof. Nikhil S. Deshmukh",
    designation: "Assistant Professor",
    department: "Electronics & Telecommunication",
    orcid_or_vidwan_id: "VIDWAN-219044",
    program_code: "MMTTP-FIP-2026-405",
    program_title: "24th Guru-Dakshta Faculty Induction Programme (FIP) for Assistant Professors",
    attendance_pct: 94.0,
    mcq_assessment_score: 88.5,
    capstone_pedagogy_submitted: true,
    completion_status: "Assessment Completed",
    dossier_hash: "0x4c19de8810bc7724fa2290a1198cd4021ab88412",
    created_at: "2026-11-24T09:00:00Z",
  },
  {
    id: "mtrn-03",
    trainee_code: "MMTTP-FAC-2026-501215",
    faculty_name: "Dr. Madhura A. Chitale",
    designation: "Professor & Dean Academics",
    department: "Humanities & IKS Studies",
    orcid_or_vidwan_id: "VIDWAN-142091",
    program_code: "MMTTP-NFLP-2026-419",
    program_title: "Nurturing Future Leadership Programme (NFLP) for Heads of Departments & Deans",
    attendance_pct: 100.0,
    mcq_assessment_score: 96.0,
    capstone_pedagogy_submitted: true,
    completion_status: "CAS Certified",
    dossier_hash: "0x9e31af7702bc8812da19ef44028bc1194fd88021",
    created_at: "2026-10-14T09:00:00Z",
  },
  {
    id: "mtrn-04",
    trainee_code: "MMTTP-FAC-2026-501224",
    faculty_name: "Prof. Sujata P. Kulkarni",
    designation: "Assistant Professor",
    department: "Mechanical Engineering",
    orcid_or_vidwan_id: "VIDWAN-245112",
    program_code: "MMTTP-FIP-2026-405",
    program_title: "24th Guru-Dakshta Faculty Induction Programme (FIP) for Assistant Professors",
    attendance_pct: 91.0,
    mcq_assessment_score: 84.0,
    capstone_pedagogy_submitted: false,
    completion_status: "In Training",
    dossier_hash: "0x2a88df1209bc4412fe881092a31c4409ef218824",
    created_at: "2026-11-25T10:00:00Z",
  },
];

let mmttpProjectsStore: MmttpPedagogyProject[] = [
  {
    id: "mprj-01",
    project_code: "MMTTP-PED-2026-201",
    project_title: "Bloom's Taxonomy + AI Micro-Rubric Engine for Operating Systems Labs",
    faculty_name: "Dr. Ashwini R. Gokhale",
    department: "Computer Science & Engineering",
    pedagogy_tool: "OBE Rubric + Flipped Classroom + Virtual Lab",
    peer_review_score: 95.4,
    adoption_status: "Deployed in Curriculum",
    created_at: "2026-11-18T14:00:00Z",
  },
  {
    id: "mprj-02",
    project_code: "MMTTP-PED-2026-204",
    project_title: "Bilingual Marathi-English Technical Concept Maps for First-Year Engineering",
    faculty_name: "Dr. Madhura A. Chitale",
    department: "Humanities & IKS Studies",
    pedagogy_tool: "NEP Multilingual Inclusive Pedagogy",
    peer_review_score: 96.8,
    adoption_status: "Deployed in Curriculum",
    created_at: "2026-10-22T11:30:00Z",
  },
  {
    id: "mprj-03",
    project_code: "MMTTP-PED-2026-209",
    project_title: "Remote Hardware-in-the-Loop Embedded DSP Studio Assessments",
    faculty_name: "Prof. Nikhil S. Deshmukh",
    department: "Electronics & Telecommunication",
    pedagogy_tool: "Blended Experiential Assessment",
    peer_review_score: 91.2,
    adoption_status: "BoS Approved Pilot",
    created_at: "2026-12-05T15:00:00Z",
  },
];

let mmttpCertificatesStore: MmttpCasCertificate[] = [
  {
    id: "mmttp-cert-01",
    certificate_code: "MMTTP-CERT-2026-8401",
    trainee_code: "MMTTP-FAC-2026-501201",
    faculty_name: "Dr. Ashwini R. Gokhale",
    vidwan_id: "VIDWAN-188421",
    program_title: "NEP 2020 Orientation & Sensitization: Holistic Education, ABC & IKS Integration",
    certificate_type: "UGC-MMTTP NEP Orientation Certificate",
    grade: "Grade A+",
    cas_hours_certified: 48,
    issue_date: "2026-11-20T10:00:00Z",
    qr_payload: "MMTTP:2026:CERT:MMTTP-CERT-2026-8401:FAC:MMTTP-FAC-2026-501201:GRADE:A+",
    verification_hash: "0x8a91bc4412fe884c1129a31b4410ef9a7720cd88",
    status: "Issued Active",
    created_at: "2026-11-20T10:00:00Z",
  },
  {
    id: "mmttp-cert-02",
    certificate_code: "MMTTP-CERT-2026-8409",
    trainee_code: "MMTTP-FAC-2026-501215",
    faculty_name: "Dr. Madhura A. Chitale",
    vidwan_id: "VIDWAN-142091",
    program_title: "Nurturing Future Leadership Programme (NFLP) for Heads of Departments & Deans",
    certificate_type: "NAAC 6.3 Faculty Empowerment Audit",
    grade: "Grade A+",
    cas_hours_certified: 40,
    issue_date: "2026-10-21T12:00:00Z",
    qr_payload: "MMTTP:2026:CERT:MMTTP-CERT-2026-8409:FAC:MMTTP-FAC-2026-501215:GRADE:A+",
    verification_hash: "0x4c92ef1088ac33b91042ce88a1290bc77312aa19",
    status: "Issued Active",
    created_at: "2026-10-21T12:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateMmttpAvgAssessmentScore(trainees: MmttpFacultyTrainee[]): number {
  if (!trainees.length) return 0;
  const sum = trainees.reduce((acc, t) => acc + Number(t.mcq_assessment_score || 0), 0);
  return Number((sum / trainees.length).toFixed(2));
}

export function calculateMmttpCertifiedFacultyCount(trainees: MmttpFacultyTrainee[]): number {
  return trainees.filter((t) => t.completion_status === "CAS Certified").length;
}

export function calculateMmttpTotalCasHours(certs: MmttpCasCertificate[]): number {
  return certs.reduce((sum, c) => sum + Number(c.cas_hours_certified || 0), 0);
}

export function calculateMmttpNaacCriterion6Score(
  center: MmttpInstitutionalCenter,
  programs: MmttpNepProgram[],
  projects: MmttpPedagogyProject[]
): number {
  if (!center) return 0;
  const base = 72;
  const progBonus = Math.min(programs.length * 4.5, 18);
  const projBonus = Math.min(projects.length * 3.1, 9.5);
  return Number(Math.min(base + progBonus + projBonus, 99.6).toFixed(2));
}

export function getMmttpSummaryStats(): MmttpSummaryStats {
  const avgAssessmentScore = calculateMmttpAvgAssessmentScore(mmttpTraineesStore);
  const certifiedFacultyCount = calculateMmttpCertifiedFacultyCount(mmttpTraineesStore);
  const totalCasHoursCertified = calculateMmttpTotalCasHours(mmttpCertificatesStore);
  const naacCriterion6Score = calculateMmttpNaacCriterion6Score(
    mmttpCenterStore,
    mmttpProgramsStore,
    mmttpProjectsStore
  );

  return {
    centerCode: mmttpCenterStore.center_code,
    centerTier: mmttpCenterStore.center_tier,
    totalProgramsConducted: Math.max(
      mmttpCenterStore.total_programs_conducted,
      mmttpProgramsStore.length
    ),
    totalFacultyTrained: mmttpCenterStore.total_faculty_trained,
    casCreditComplianceRate: mmttpCenterStore.cas_credit_compliance_rate,
    avgAssessmentScore,
    certifiedFacultyCount,
    totalCasHoursCertified,
    naacCriterion6Score,
    center: mmttpCenterStore,
    programs: mmttpProgramsStore,
    trainees: mmttpTraineesStore,
    projects: mmttpProjectsStore,
    certificates: mmttpCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE OPERATIONS
// ============================================================================

export function getMmttpCenter(): MmttpInstitutionalCenter {
  return mmttpCenterStore;
}

export function updateMmttpCenter(
  updates: Partial<MmttpInstitutionalCenter>
): MmttpInstitutionalCenter {
  mmttpCenterStore = {
    ...mmttpCenterStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return mmttpCenterStore;
}

export function getMmttpPrograms(filters?: {
  track?: MmttpTrackCategory;
  query?: string;
}): MmttpNepProgram[] {
  let result = [...mmttpProgramsStore];
  if (filters?.track) {
    result = result.filter((p) => p.track_category === filters.track);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.program_code.toLowerCase().includes(q) ||
        p.theme_pillar.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createMmttpProgram(
  data: Omit<MmttpNepProgram, "id" | "program_code" | "created_at" | "updated_at">
): MmttpNepProgram {
  const newProg: MmttpNepProgram = {
    ...data,
    id: `mprog-${Date.now()}`,
    program_code: generateMmttpProgramCode(data.track_category),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mmttpProgramsStore.unshift(newProg);
  mmttpCenterStore.total_programs_conducted += 1;
  return newProg;
}

export function getMmttpTrainees(filters?: {
  status?: MmttpCompletionStatus;
  query?: string;
}): MmttpFacultyTrainee[] {
  let result = [...mmttpTraineesStore];
  if (filters?.status) {
    result = result.filter((t) => t.completion_status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (t) =>
        t.faculty_name.toLowerCase().includes(q) ||
        t.trainee_code.toLowerCase().includes(q) ||
        t.department.toLowerCase().includes(q) ||
        t.orcid_or_vidwan_id.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollMmttpTrainee(
  data: Omit<
    MmttpFacultyTrainee,
    "id" | "trainee_code" | "dossier_hash" | "created_at" | "updated_at"
  >
): MmttpFacultyTrainee {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newTrainee: MmttpFacultyTrainee = {
    ...data,
    id: `mtrn-${Date.now()}`,
    trainee_code: generateMmttpTraineeCode(),
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mmttpTraineesStore.unshift(newTrainee);
  mmttpCenterStore.total_faculty_trained += 1;
  return newTrainee;
}

export function certifyMmttpTrainee(
  traineeCode: string,
  completionStatus: MmttpCompletionStatus = "CAS Certified"
): MmttpFacultyTrainee | null {
  const idx = mmttpTraineesStore.findIndex((t) => t.trainee_code === traineeCode);
  if (idx === -1) return null;

  mmttpTraineesStore[idx] = {
    ...mmttpTraineesStore[idx],
    completion_status: completionStatus,
    capstone_pedagogy_submitted: true,
    updated_at: new Date().toISOString(),
  };
  return mmttpTraineesStore[idx];
}

export function getMmttpProjects(filters?: { query?: string }): MmttpPedagogyProject[] {
  let result = [...mmttpProjectsStore];
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.project_title.toLowerCase().includes(q) ||
        p.faculty_name.toLowerCase().includes(q) ||
        p.project_code.toLowerCase().includes(q) ||
        p.pedagogy_tool.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createMmttpProject(
  data: Omit<MmttpPedagogyProject, "id" | "project_code" | "created_at" | "updated_at">
): MmttpPedagogyProject {
  const newProj: MmttpPedagogyProject = {
    ...data,
    id: `mprj-${Date.now()}`,
    project_code: generateMmttpProjectCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mmttpProjectsStore.unshift(newProj);
  return newProj;
}

export function getMmttpCertificates(filters?: { traineeCode?: string }): MmttpCasCertificate[] {
  let result = [...mmttpCertificatesStore];
  if (filters?.traineeCode) {
    result = result.filter((c) => c.trainee_code === filters.traineeCode);
  }
  return result;
}

export function issueMmttpCertificate(
  data: Omit<
    MmttpCasCertificate,
    "id" | "certificate_code" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): MmttpCasCertificate {
  const certCode = generateMmttpCertificateCode();
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const grade: MmttpCertificateGrade = data.grade || "Grade A+";

  const newCert: MmttpCasCertificate = {
    ...data,
    id: `mmttp-cert-${Date.now()}`,
    certificate_code: certCode,
    grade,
    issue_date: new Date().toISOString(),
    qr_payload: `MMTTP:2026:CERT:${certCode}:FAC:${data.trainee_code}:GRADE:${grade.replace("Grade ", "")}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  mmttpCertificatesStore.unshift(newCert);
  return newCert;
}
