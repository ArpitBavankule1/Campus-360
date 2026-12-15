import {
  IksInstitutionalCell,
  IksNepCourse,
  IksResearchInternship,
  IksManuscriptArchive,
  IksHeritageCertificate,
  IksSummaryStats,
  IksDomain,
  IksInternStatus,
  IksArchiveAccessStatus,
  IksCertificateGrade,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateIksCourseCode(
  domain: IksDomain = "Computational Linguistics & Panini Grammar"
): string {
  const prefix = domain.includes("Linguistics")
    ? "IKS-PAN"
    : domain.includes("Vedic")
    ? "IKS-MAT"
    : domain.includes("Ayurveda")
    ? "IKS-AYU"
    : domain.includes("Architecture")
    ? "IKS-SHL"
    : domain.includes("Metallurgy")
    ? "IKS-MET"
    : "IKS-ART";
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${rand}`;
}

export function generateIksFellowCode(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `IKS-INT-2026-${rand}`;
}

export function generateIksArchiveCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `IKS-MS-2026-${rand}`;
}

export function generateIksCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `IKS-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let iksCellStore: IksInstitutionalCell = {
  id: "iks-cell-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  cell_code: "IKS-CELL-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  iks_tier: "MoE-AICTE IKS Nodal Center",
  aishe_code: "C-48291",
  coordinator_name: "Dr. Madhura A. Chitale",
  coordinator_email: "iks.nodal@campuslens.edu",
  coordinator_phone: "+91 98236 70419",
  iks_courses_offered: 14,
  enrolled_scholars_count: 640,
  manuscripts_digitized_count: 128,
  naac_iks_score: 99.1,
  cell_status: "Active MoE-IKS Accredited",
  created_at: "2024-07-15T08:00:00Z",
  updated_at: "2026-12-14T09:30:00Z",
};

let iksCoursesStore: IksNepCourse[] = [
  {
    id: "iksc-01",
    course_code: "IKS-PAN-301",
    course_title: "Panini Ashtadhyayi & Formal Computational Grammar",
    iks_domain: "Computational Linguistics & Panini Grammar",
    nep_credit_category: "Multidisciplinary Minor (MDM)",
    credits: 3,
    semester_offered: "Sem III / V",
    enrolled_students: 184,
    faculty_lead: "Dr. Madhura A. Chitale",
    course_status: "Active Cohort",
    created_at: "2026-07-01T09:00:00Z",
  },
  {
    id: "iksc-02",
    course_code: "IKS-MAT-204",
    course_title: "Surya Siddhanta Positional Astronomy & Sulba Geometry",
    iks_domain: "Vedic Mathematics & Astronomy",
    nep_credit_category: "IKS Mandatory (AEC/VAC)",
    credits: 2,
    semester_offered: "Sem II / IV",
    enrolled_students: 220,
    faculty_lead: "Prof. Raghavendra Kulkarni",
    course_status: "Active Cohort",
    created_at: "2026-07-10T09:00:00Z",
  },
  {
    id: "iksc-03",
    course_code: "IKS-MET-402",
    course_title: "Wootz Steel Crucible Metallurgy & Rasashastra Materials",
    iks_domain: "Ancient Metallurgy & Material Science",
    nep_credit_category: "IKS Research Honors Track",
    credits: 4,
    semester_offered: "Sem VI / VII",
    enrolled_students: 96,
    faculty_lead: "Dr. Pradeep V. Joshi",
    course_status: "Syllabus Approved (BoS)",
    created_at: "2026-08-05T09:00:00Z",
  },
  {
    id: "iksc-04",
    course_code: "IKS-SHL-312",
    course_title: "Sustainable Water Stepwells & Temple Acoustic Architecture",
    iks_domain: "Bharatiya Architecture & Vastu Shilpa",
    nep_credit_category: "IKS Mandatory (AEC/VAC)",
    credits: 2,
    semester_offered: "Sem III / IV",
    enrolled_students: 140,
    faculty_lead: "Prof. Vasudha Deshpande",
    course_status: "Active Cohort",
    created_at: "2026-08-18T09:00:00Z",
  },
];

let iksInternshipsStore: IksResearchInternship[] = [
  {
    id: "iksi-01",
    fellow_code: "IKS-INT-2026-501204",
    scholar_name: "Gauri Vishwanath Gokhale",
    apaar_id: "APAAR-2026-441019",
    department: "Computer Science & Engineering",
    research_theme: "Sanskrit Sutra Dependency Parsing via Transformer Tokenizers",
    mentor_name: "Dr. Madhura A. Chitale",
    stipend_monthly: 12000,
    hours_logged: 180,
    hours_required: 180,
    completion_pct: 100,
    status: "Certified Fellow",
    dossier_hash: "0x8e41ab902210fe7739bc1104da8812ef66201a3d",
    created_at: "2026-07-20T10:00:00Z",
  },
  {
    id: "iksi-02",
    fellow_code: "IKS-INT-2026-501389",
    scholar_name: "Atharva Sanjay Bhosale",
    apaar_id: "APAAR-2026-441205",
    department: "Metallurgical & Mechanical Engineering",
    research_theme: "Microstructural SEM Replication of Heritage Damascus Wootz Blades",
    mentor_name: "Dr. Pradeep V. Joshi",
    stipend_monthly: 12000,
    hours_logged: 162,
    hours_required: 180,
    completion_pct: 90,
    status: "Monograph Submitted",
    dossier_hash: "0x4f90bc112844de7720ac9914ef3301bc88412d2e",
    created_at: "2026-08-02T10:00:00Z",
  },
  {
    id: "iksi-03",
    fellow_code: "IKS-INT-2026-501512",
    scholar_name: "Tejaswini Milind Patwardhan",
    apaar_id: "APAAR-2026-441390",
    department: "Civil Engineering",
    research_theme: "Hydrological CAD Modeling of Medieval Deccan Kund Stepwells",
    mentor_name: "Prof. Vasudha Deshpande",
    stipend_monthly: 10000,
    hours_logged: 126,
    hours_required: 180,
    completion_pct: 70,
    status: "Field Research",
    dossier_hash: "0x2a77de441098bc3312fa8820ce4419ab77120c9f",
    created_at: "2026-09-01T10:00:00Z",
  },
];

let iksArchivesStore: IksManuscriptArchive[] = [
  {
    id: "iksa-01",
    archive_code: "IKS-MS-2026-104",
    manuscript_title: "Lilavati Ganita Palm-Leaf Codex (Bhaskaracharya II Commentary)",
    script_language: "Sanskrit (Devanagari & Modi Script)",
    era_century: "16th Century CE",
    subject_discipline: "Mathematics & Combinatorics",
    folio_count: 148,
    digitization_dpi: 600,
    ocr_transcribed_pct: 96.4,
    access_status: "Open Scholar Access",
    created_at: "2026-05-12T09:00:00Z",
  },
  {
    id: "iksa-02",
    archive_code: "IKS-MS-2026-208",
    manuscript_title: "Rasaratna Samuchchaya Metallurgical Compendium",
    script_language: "Sanskrit (Grantha & Devanagari)",
    era_century: "14th Century CE",
    subject_discipline: "Alchemy & Metallurgy",
    folio_count: 212,
    digitization_dpi: 800,
    ocr_transcribed_pct: 88.5,
    access_status: "Open Scholar Access",
    created_at: "2026-06-20T09:00:00Z",
  },
  {
    id: "iksa-03",
    archive_code: "IKS-MS-2026-315",
    manuscript_title: "Mayamata Vastu & Hydraulic Temple Engineering Treatise",
    script_language: "Sanskrit & Old Marathi",
    era_century: "17th Century CE",
    subject_discipline: "Civil & Heritage Architecture",
    folio_count: 176,
    digitization_dpi: 600,
    ocr_transcribed_pct: 72.0,
    access_status: "Digitization In Progress",
    created_at: "2026-10-08T09:00:00Z",
  },
];

let iksCertificatesStore: IksHeritageCertificate[] = [
  {
    id: "ikscert-01",
    certificate_code: "IKS-CERT-2026-8410",
    scholar_code: "IKS-INT-2026-501204",
    recipient_name: "Gauri Vishwanath Gokhale",
    apaar_id: "APAAR-2026-441019",
    course_or_project: "Sanskrit Sutra Dependency Parsing via Transformer Tokenizers",
    iks_domain: "Computational Linguistics & Panini Grammar",
    credits_awarded: 4,
    score_pct: 96,
    grade: "Outstanding (O)",
    issue_date: "2026-12-01T12:00:00Z",
    qr_payload: "IKS:MOE:2026:CERT:IKS-CERT-2026-8410:APAAR:APAAR-2026-441019:CRED:4",
    verification_hash: "0xd201fa884122ce7730bc9912ea4409ef77201b6c",
    status: "Issued Active",
    created_at: "2026-12-01T12:00:00Z",
  },
  {
    id: "ikscert-02",
    certificate_code: "IKS-CERT-2026-7924",
    scholar_code: "IKS-MAT-204",
    recipient_name: "Atharva Sanjay Bhosale",
    apaar_id: "APAAR-2026-441205",
    course_or_project: "Surya Siddhanta Positional Astronomy & Sulba Geometry",
    iks_domain: "Vedic Mathematics & Astronomy",
    credits_awarded: 2,
    score_pct: 91,
    grade: "Distinction (A+)",
    issue_date: "2026-11-18T12:00:00Z",
    qr_payload: "IKS:MOE:2026:CERT:IKS-CERT-2026-7924:APAAR:APAAR-2026-441205:CRED:2",
    verification_hash: "0x8a90bc441290de6621fa3309bc8812ef44019a2d",
    status: "Issued Active",
    created_at: "2026-11-18T12:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateIksTotalNepCredits(courses: IksNepCourse[]): number {
  return courses.reduce((sum, c) => sum + c.credits, 0);
}

export function calculateIksAvgOcrPct(archives: IksManuscriptArchive[]): number {
  if (archives.length === 0) return 0;
  const total = archives.reduce((sum, a) => sum + a.ocr_transcribed_pct, 0);
  return Number((total / archives.length).toFixed(2));
}

export function calculateIksCertifiedFellowsCount(internships: IksResearchInternship[]): number {
  return internships.filter(
    (i) => i.status === "Certified Fellow" || i.status === "Monograph Submitted"
  ).length;
}

export function calculateIksNaacScore(
  cell: IksInstitutionalCell,
  avgOcrPct: number
): number {
  const score = Math.min(99.9, cell.naac_iks_score * 0.7 + avgOcrPct * 0.3);
  return Number(score.toFixed(2));
}

// ============================================================================
// CRUD OPERATIONS
// ============================================================================

export function getIksSummaryStats(): IksSummaryStats {
  const totalCredits = calculateIksTotalNepCredits(iksCoursesStore);
  const avgOcr = calculateIksAvgOcrPct(iksArchivesStore);
  const certifiedCount = calculateIksCertifiedFellowsCount(iksInternshipsStore);

  return {
    cellCode: iksCellStore.cell_code,
    iksTier: iksCellStore.iks_tier,
    coursesOffered: iksCellStore.iks_courses_offered,
    enrolledScholarsCount: iksCellStore.enrolled_scholars_count,
    manuscriptsDigitizedCount: iksCellStore.manuscripts_digitized_count,
    totalNepCreditsOffered: totalCredits,
    avgOcrTranscribedPct: avgOcr,
    certifiedFellowsCount: certifiedCount,
    naacIksScore: calculateIksNaacScore(iksCellStore, avgOcr),
    cell: { ...iksCellStore },
    courses: [...iksCoursesStore],
    internships: [...iksInternshipsStore],
    archives: [...iksArchivesStore],
    certificates: [...iksCertificatesStore],
  };
}

export function getIksCell(): IksInstitutionalCell {
  return { ...iksCellStore };
}

export function updateIksCell(updates: Partial<IksInstitutionalCell>): IksInstitutionalCell {
  iksCellStore = {
    ...iksCellStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...iksCellStore };
}

export function getIksCourses(filters?: {
  domain?: IksDomain;
  query?: string;
}): IksNepCourse[] {
  let result = [...iksCoursesStore];
  if (filters?.domain) {
    result = result.filter((c) => c.iks_domain === filters.domain);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (c) =>
        c.course_title.toLowerCase().includes(q) ||
        c.course_code.toLowerCase().includes(q) ||
        c.faculty_lead.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createIksCourse(
  data: Omit<IksNepCourse, "id" | "course_code" | "created_at" | "updated_at"> & {
    course_code?: string;
  }
): IksNepCourse {
  const created: IksNepCourse = {
    ...data,
    id: `iksc-${Date.now()}`,
    course_code: data.course_code?.trim() || generateIksCourseCode(data.iks_domain),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  iksCoursesStore.unshift(created);
  iksCellStore.iks_courses_offered += 1;
  return created;
}

export function getIksInternships(filters?: {
  status?: IksInternStatus;
  query?: string;
}): IksResearchInternship[] {
  let result = [...iksInternshipsStore];
  if (filters?.status) {
    result = result.filter((i) => i.status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (i) =>
        i.scholar_name.toLowerCase().includes(q) ||
        i.fellow_code.toLowerCase().includes(q) ||
        i.apaar_id.toLowerCase().includes(q) ||
        i.research_theme.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollIksIntern(
  data: Omit<
    IksResearchInternship,
    "id" | "fellow_code" | "completion_pct" | "dossier_hash" | "created_at" | "updated_at"
  >
): IksResearchInternship {
  const reqHours = Math.max(Number(data.hours_required) || 180, 1);
  const logged = Math.min(Number(data.hours_logged) || 0, reqHours);
  const pct = Number(((logged / reqHours) * 100).toFixed(2));
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const created: IksResearchInternship = {
    ...data,
    id: `iksi-${Date.now()}`,
    fellow_code: generateIksFellowCode(),
    hours_logged: logged,
    hours_required: reqHours,
    completion_pct: pct,
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  iksInternshipsStore.unshift(created);
  iksCellStore.enrolled_scholars_count += 1;
  return created;
}

export function updateIksIntern(
  fellowCode: string,
  updates: Partial<IksResearchInternship>
): IksResearchInternship | null {
  const idx = iksInternshipsStore.findIndex((i) => i.fellow_code === fellowCode);
  if (idx === -1) return null;

  const existing = iksInternshipsStore[idx];
  const logged = updates.hours_logged ?? existing.hours_logged;
  const reqHours = Math.max(updates.hours_required ?? existing.hours_required, 1);
  const pct = Number(((logged / reqHours) * 100).toFixed(2));

  iksInternshipsStore[idx] = {
    ...existing,
    ...updates,
    hours_logged: logged,
    hours_required: reqHours,
    completion_pct: pct,
    updated_at: new Date().toISOString(),
  };
  return iksInternshipsStore[idx];
}

export function getIksArchives(filters?: {
  accessStatus?: IksArchiveAccessStatus;
}): IksManuscriptArchive[] {
  let result = [...iksArchivesStore];
  if (filters?.accessStatus) {
    result = result.filter((a) => a.access_status === filters.accessStatus);
  }
  return result;
}

export function createIksArchive(
  data: Omit<IksManuscriptArchive, "id" | "archive_code" | "created_at" | "updated_at">
): IksManuscriptArchive {
  const created: IksManuscriptArchive = {
    ...data,
    id: `iksa-${Date.now()}`,
    archive_code: generateIksArchiveCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  iksArchivesStore.unshift(created);
  iksCellStore.manuscripts_digitized_count += 1;
  return created;
}

export function getIksCertificates(filters?: {
  scholarCode?: string;
}): IksHeritageCertificate[] {
  let result = [...iksCertificatesStore];
  if (filters?.scholarCode) {
    result = result.filter((c) => c.scholar_code === filters.scholarCode);
  }
  return result;
}

export function issueIksCertificate(
  data: Omit<
    IksHeritageCertificate,
    "id" | "certificate_code" | "grade" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): IksHeritageCertificate {
  const certCode = generateIksCertificateCode();
  const score = Number(data.score_pct) || 0;
  const grade: IksCertificateGrade =
    score >= 92 ? "Outstanding (O)" : score >= 80 ? "Distinction (A+)" : "Proficient (A)";
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const created: IksHeritageCertificate = {
    ...data,
    id: `ikscert-${Date.now()}`,
    certificate_code: certCode,
    score_pct: score,
    grade,
    issue_date: new Date().toISOString(),
    qr_payload: `IKS:MOE:2026:CERT:${certCode}:APAAR:${data.apaar_id}:CRED:${data.credits_awarded}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  iksCertificatesStore.unshift(created);
  return created;
}
