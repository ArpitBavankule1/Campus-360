import {
  VlabsNodalCenter,
  VlabsExperiment,
  VlabsStudentSession,
  VlabsWorkshop,
  VlabsLabCertificate,
  VlabsSummaryStats,
  VlabsDiscipline,
  VlabsSimulationEngine,
  VlabsSessionStatus,
  VlabsWorkshopStatus,
  VlabsCertificateGrade,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateVlabsExperimentCode(
  discipline: VlabsDiscipline = "Computer Science & Engineering"
): string {
  const prefix = discipline.includes("Computer")
    ? "CSE-VL"
    : discipline.includes("Electronics")
    ? "ECE-VL"
    : discipline.includes("Mechanical")
    ? "MECH-VL"
    : discipline.includes("Civil")
    ? "CIV-VL"
    : discipline.includes("Biotechnology")
    ? "BIO-VL"
    : "PHY-VL";
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${rand}`;
}

export function generateVlabsSessionToken(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `VLABS-SES-2026-${rand}`;
}

export function generateVlabsWorkshopCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `VLABS-WRK-2026-${rand}`;
}

export function generateVlabsCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `VLABS-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let vlabsCenterStore: VlabsNodalCenter = {
  id: "vlabs-nc-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  nodal_code: "VLABS-NC-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  mentor_iit: "IIT Bombay (NMEICT Virtual Labs Consortium)",
  aishe_code: "C-48291",
  nodal_tier: "Platinum Nodal Center",
  coordinator_name: "Dr. Prachi V. Gokhale",
  coordinator_email: "vlabs.nodal@campuslens.edu",
  coordinator_phone: "+91 98234 55109",
  active_labs_count: 28,
  total_experiments_hosted: 184,
  total_simulation_runs: 14680,
  naac_ict_score: 99.1,
  center_status: "Active NMEICT Nodal",
  created_at: "2024-08-12T08:00:00Z",
  updated_at: "2026-12-08T09:30:00Z",
};

let vlabsExperimentsStore: VlabsExperiment[] = [
  {
    id: "exp-01",
    experiment_code: "CSE-VL-402",
    title: "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
    discipline: "Computer Science & Engineering",
    developing_institute: "IIIT Hyderabad",
    simulation_engine: "Python & Cloud Sandbox",
    difficulty_tier: "Intermediate",
    estimated_minutes: 40,
    total_runs: 4120,
    avg_completion_pct: 96.4,
    lab_status: "Online 24x7",
    created_at: "2026-07-01T09:00:00Z",
  },
  {
    id: "exp-02",
    experiment_code: "ECE-VL-518",
    title: "CMOS Inverter & 6T SRAM Cell Transient SPICE Characterization",
    discipline: "Electronics & Communications",
    developing_institute: "IIT Bombay",
    simulation_engine: "SPICE Circuit Simulator",
    difficulty_tier: "Advanced Research",
    estimated_minutes: 55,
    total_runs: 3490,
    avg_completion_pct: 93.8,
    lab_status: "Online 24x7",
    created_at: "2026-07-05T09:00:00Z",
  },
  {
    id: "exp-03",
    experiment_code: "MECH-VL-305",
    title: "6-DOF Robotic Arm Inverse Kinematics & Trajectory Control",
    discipline: "Mechanical & Robotics",
    developing_institute: "IIT Kanpur",
    simulation_engine: "WebGL 3D Interactive Lab",
    difficulty_tier: "Intermediate",
    estimated_minutes: 50,
    total_runs: 2840,
    avg_completion_pct: 94.5,
    lab_status: "Online 24x7",
    created_at: "2026-07-12T09:00:00Z",
  },
  {
    id: "exp-04",
    experiment_code: "ECE-VL-610",
    title: "Remote FPGA Hardware Trigger & PWM Motor Drive Telemetry",
    discipline: "Electronics & Communications",
    developing_institute: "IIT Delhi",
    simulation_engine: "Remote Hardware Trigger (RT)",
    difficulty_tier: "Advanced Research",
    estimated_minutes: 60,
    total_runs: 1920,
    avg_completion_pct: 91.2,
    lab_status: "Online 24x7",
    created_at: "2026-08-01T09:00:00Z",
  },
  {
    id: "exp-05",
    experiment_code: "CIV-VL-214",
    title: "Seismic Shake-Table Modal Analysis of Multi-Storey Steel Frames",
    discipline: "Civil & Structural Engineering",
    developing_institute: "IIT Roorkee",
    simulation_engine: "Finite Element Solver",
    difficulty_tier: "Intermediate",
    estimated_minutes: 45,
    total_runs: 2310,
    avg_completion_pct: 95.1,
    lab_status: "Online 24x7",
    created_at: "2026-08-18T09:00:00Z",
  },
];

let vlabsSessionsStore: VlabsStudentSession[] = [
  {
    id: "vses-01",
    session_token: "VLABS-SES-2026-881204",
    student_name: "Tanmayee Girish Deshpande",
    apaar_id: "APAAR-2026-510421",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year",
    experiment_code: "CSE-VL-402",
    experiment_title: "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
    pre_lab_score: 92,
    simulation_progress_pct: 100,
    post_lab_viva_score: 96,
    duration_minutes: 38,
    status: "Mastery Certified",
    report_hash: "0x7b91e4028ac31f55d89100bc2489ae71f40219c8",
    created_at: "2026-11-28T14:20:00Z",
  },
  {
    id: "vses-02",
    session_token: "VLABS-SES-2026-881319",
    student_name: "Siddhant RajeshwarPatil",
    apaar_id: "APAAR-2026-510588",
    department: "Electronics & Telecommunication",
    academic_year: "4th Year",
    experiment_code: "ECE-VL-518",
    experiment_title: "CMOS Inverter & 6T SRAM Cell Transient SPICE Characterization",
    pre_lab_score: 88,
    simulation_progress_pct: 100,
    post_lab_viva_score: 93,
    duration_minutes: 52,
    status: "Faculty Verified",
    report_hash: "0x4e119bc77201ae3988f102dc8419fe0221ab49d1",
    created_at: "2026-12-01T11:10:00Z",
  },
  {
    id: "vses-03",
    session_token: "VLABS-SES-2026-881492",
    student_name: "Pranali Ashokrao Kulkarni",
    apaar_id: "APAAR-2026-510690",
    department: "Mechanical Engineering",
    academic_year: "3rd Year",
    experiment_code: "MECH-VL-305",
    experiment_title: "6-DOF Robotic Arm Inverse Kinematics & Trajectory Control",
    pre_lab_score: 85,
    simulation_progress_pct: 90,
    post_lab_viva_score: 89,
    duration_minutes: 44,
    status: "Report Submitted",
    report_hash: "0x9c4012ab88f77120bc419901ea338810dc5520f2",
    created_at: "2026-12-05T16:00:00Z",
  },
  {
    id: "vses-04",
    session_token: "VLABS-SES-2026-881605",
    student_name: "Omkar Vilas Bhosale",
    apaar_id: "APAAR-2026-510812",
    department: "Civil Engineering",
    academic_year: "2nd Year",
    experiment_code: "CIV-VL-214",
    experiment_title: "Seismic Shake-Table Modal Analysis of Multi-Storey Steel Frames",
    pre_lab_score: 80,
    simulation_progress_pct: 68,
    post_lab_viva_score: 0,
    duration_minutes: 29,
    status: "In Simulation",
    report_hash: "0x3a8814ef2209bc417710de9920ab1144cd8021a7",
    created_at: "2026-12-10T10:30:00Z",
  },
];

let vlabsWorkshopsStore: VlabsWorkshop[] = [
  {
    id: "wrk-01",
    workshop_code: "VLABS-WRK-2026-4102",
    workshop_title: "IIT Bombay Virtual Labs Platinum Nodal Bootcamp — VLSI & FPGA",
    discipline: "Electronics & Communications",
    mentor_iit_team: "IIT Bombay Virtual Labs Core Outreach Team",
    workshop_date: "2026-11-12T10:00:00Z",
    venue_mode: "Hybrid Nodal Lab (Block B)",
    participants_count: 192,
    experiments_covered: 8,
    satisfaction_score: 4.92,
    status: "Completed",
    created_at: "2026-10-25T09:00:00Z",
  },
  {
    id: "wrk-02",
    workshop_code: "VLABS-WRK-2026-4215",
    workshop_title: "IIIT Hyderabad Data Structures & Cloud Simulation Marathon",
    discipline: "Computer Science & Engineering",
    mentor_iit_team: "IIIT Hyderabad Systems Lab Faculty",
    workshop_date: "2026-12-13T10:00:00Z",
    venue_mode: "Central Computing Commons",
    participants_count: 240,
    experiments_covered: 10,
    satisfaction_score: 4.88,
    status: "Live Bootcamp",
    created_at: "2026-11-28T09:00:00Z",
  },
  {
    id: "wrk-03",
    workshop_code: "VLABS-WRK-2026-4390",
    workshop_title: "IIT Kanpur Robotics Kinematics & Digital Twin Workshop",
    discipline: "Mechanical & Robotics",
    mentor_iit_team: "IIT Kanpur Robotics & Mechatronics Cell",
    workshop_date: "2026-12-27T09:30:00Z",
    venue_mode: "Robotics & Mechatronics Studio",
    participants_count: 150,
    experiments_covered: 6,
    satisfaction_score: 4.85,
    status: "Scheduled",
    created_at: "2026-12-06T09:00:00Z",
  },
];

let vlabsCertificatesStore: VlabsLabCertificate[] = [
  {
    id: "vlabs-cert-01",
    certificate_code: "VLABS-CERT-2026-9104",
    session_token: "VLABS-SES-2026-881204",
    student_name: "Tanmayee Girish Deshpande",
    apaar_id: "APAAR-2026-510421",
    experiment_code: "CSE-VL-402",
    experiment_title: "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
    developing_institute: "IIIT Hyderabad",
    composite_score: 94,
    grade: "Exemplary (O)",
    issue_date: "2026-11-29T12:00:00Z",
    qr_payload: "VLABS:NMEICT:2026:CERT:VLABS-CERT-2026-9104:APAAR:APAAR-2026-510421:EXP:CSE-VL-402",
    verification_hash: "0xe419bc882019fa7721dd3309ab8841ef209412c1",
    status: "Issued Active",
    created_at: "2026-11-29T12:00:00Z",
  },
  {
    id: "vlabs-cert-02",
    certificate_code: "VLABS-CERT-2026-9218",
    session_token: "VLABS-SES-2026-881319",
    student_name: "Siddhant Rajeshwar Patil",
    apaar_id: "APAAR-2026-510588",
    experiment_code: "ECE-VL-518",
    experiment_title: "CMOS Inverter & 6T SRAM Cell Transient SPICE Characterization",
    developing_institute: "IIT Bombay",
    composite_score: 90.5,
    grade: "Exemplary (O)",
    issue_date: "2026-12-02T12:00:00Z",
    qr_payload: "VLABS:NMEICT:2026:CERT:VLABS-CERT-2026-9218:APAAR:APAAR-2026-510588:EXP:ECE-VL-518",
    verification_hash: "0x8b2041de7719ca8830ff1294bc1109ee442019a4",
    status: "Issued Active",
    created_at: "2026-12-02T12:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateVlabsAvgCompletionRate(experiments: VlabsExperiment[]): number {
  if (experiments.length === 0) return 0;
  const sum = experiments.reduce((acc, e) => acc + e.avg_completion_pct, 0);
  return Number((sum / experiments.length).toFixed(2));
}

export function calculateVlabsAvgVivaScore(sessions: VlabsStudentSession[]): number {
  const graded = sessions.filter((s) => s.post_lab_viva_score > 0);
  if (graded.length === 0) return 0;
  const sum = graded.reduce((acc, s) => acc + s.post_lab_viva_score, 0);
  return Number((sum / graded.length).toFixed(2));
}

export function calculateVlabsVerifiedSessionsCount(sessions: VlabsStudentSession[]): number {
  return sessions.filter(
    (s) => s.status === "Faculty Verified" || s.status === "Mastery Certified"
  ).length;
}

export function calculateVlabsTotalRuns(
  center: VlabsNodalCenter,
  experiments: VlabsExperiment[]
): number {
  const catalogRuns = experiments.reduce((sum, e) => sum + e.total_runs, 0);
  return Math.max(center.total_simulation_runs, catalogRuns);
}

export function calculateVlabsNaacIctScore(
  center: VlabsNodalCenter,
  avgCompletion: number
): number {
  const score = Math.min(99.9, center.naac_ict_score * 0.65 + avgCompletion * 0.35);
  return Number(score.toFixed(2));
}

// ============================================================================
// CRUD OPERATIONS
// ============================================================================

export function getVlabsSummaryStats(): VlabsSummaryStats {
  const avgCompletion = calculateVlabsAvgCompletionRate(vlabsExperimentsStore);
  const avgViva = calculateVlabsAvgVivaScore(vlabsSessionsStore);
  const verifiedCount = calculateVlabsVerifiedSessionsCount(vlabsSessionsStore);
  const completedWorkshops = vlabsWorkshopsStore.filter((w) => w.status === "Completed").length;

  return {
    nodalCode: vlabsCenterStore.nodal_code,
    mentorIit: vlabsCenterStore.mentor_iit,
    nodalTier: vlabsCenterStore.nodal_tier,
    activeLabsCount: vlabsCenterStore.active_labs_count,
    totalExperimentsHosted: vlabsCenterStore.total_experiments_hosted,
    totalSimulationRuns: calculateVlabsTotalRuns(vlabsCenterStore, vlabsExperimentsStore),
    avgLabCompletionRate: avgCompletion,
    avgVivaScore: avgViva,
    verifiedSessionsCount: verifiedCount,
    completedWorkshopsCount: completedWorkshops,
    naacIctScore: calculateVlabsNaacIctScore(vlabsCenterStore, avgCompletion),
    center: { ...vlabsCenterStore },
    experiments: [...vlabsExperimentsStore],
    sessions: [...vlabsSessionsStore],
    workshops: [...vlabsWorkshopsStore],
    certificates: [...vlabsCertificatesStore],
  };
}

export function getVlabsCenter(): VlabsNodalCenter {
  return { ...vlabsCenterStore };
}

export function updateVlabsCenter(updates: Partial<VlabsNodalCenter>): VlabsNodalCenter {
  vlabsCenterStore = {
    ...vlabsCenterStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...vlabsCenterStore };
}

export function getVlabsExperiments(filters?: {
  discipline?: VlabsDiscipline;
  engine?: VlabsSimulationEngine;
  query?: string;
}): VlabsExperiment[] {
  let result = [...vlabsExperimentsStore];
  if (filters?.discipline) {
    result = result.filter((e) => e.discipline === filters.discipline);
  }
  if (filters?.engine) {
    result = result.filter((e) => e.simulation_engine === filters.engine);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.experiment_code.toLowerCase().includes(q) ||
        e.developing_institute.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createVlabsExperiment(
  data: Omit<VlabsExperiment, "id" | "experiment_code" | "created_at" | "updated_at"> & {
    experiment_code?: string;
  }
): VlabsExperiment {
  const created: VlabsExperiment = {
    ...data,
    id: `exp-${Date.now()}`,
    experiment_code: data.experiment_code?.trim() || generateVlabsExperimentCode(data.discipline),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  vlabsExperimentsStore.unshift(created);
  vlabsCenterStore.total_experiments_hosted += 1;
  return created;
}

export function getVlabsSessions(filters?: {
  experimentCode?: string;
  status?: VlabsSessionStatus;
  query?: string;
}): VlabsStudentSession[] {
  let result = [...vlabsSessionsStore];
  if (filters?.experimentCode) {
    result = result.filter((s) => s.experiment_code === filters.experimentCode);
  }
  if (filters?.status) {
    result = result.filter((s) => s.status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (s) =>
        s.student_name.toLowerCase().includes(q) ||
        s.session_token.toLowerCase().includes(q) ||
        s.apaar_id.toLowerCase().includes(q) ||
        s.experiment_code.toLowerCase().includes(q)
    );
  }
  return result;
}

export function logVlabsSession(
  data: Omit<VlabsStudentSession, "id" | "session_token" | "report_hash" | "created_at" | "updated_at">
): VlabsStudentSession {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const created: VlabsStudentSession = {
    ...data,
    id: `vses-${Date.now()}`,
    session_token: generateVlabsSessionToken(),
    report_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  vlabsSessionsStore.unshift(created);
  vlabsCenterStore.total_simulation_runs += 1;
  return created;
}

export function updateVlabsSession(
  sessionToken: string,
  updates: Partial<VlabsStudentSession>
): VlabsStudentSession | null {
  const idx = vlabsSessionsStore.findIndex((s) => s.session_token === sessionToken);
  if (idx === -1) return null;

  vlabsSessionsStore[idx] = {
    ...vlabsSessionsStore[idx],
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return vlabsSessionsStore[idx];
}

export function getVlabsWorkshops(filters?: {
  status?: VlabsWorkshopStatus;
}): VlabsWorkshop[] {
  let result = [...vlabsWorkshopsStore];
  if (filters?.status) {
    result = result.filter((w) => w.status === filters.status);
  }
  return result;
}

export function createVlabsWorkshop(
  data: Omit<VlabsWorkshop, "id" | "workshop_code" | "created_at" | "updated_at">
): VlabsWorkshop {
  const created: VlabsWorkshop = {
    ...data,
    id: `wrk-${Date.now()}`,
    workshop_code: generateVlabsWorkshopCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  vlabsWorkshopsStore.unshift(created);
  return created;
}

export function getVlabsCertificates(filters?: {
  sessionToken?: string;
}): VlabsLabCertificate[] {
  let result = [...vlabsCertificatesStore];
  if (filters?.sessionToken) {
    result = result.filter((c) => c.session_token === filters.sessionToken);
  }
  return result;
}

export function issueVlabsCertificate(
  data: Omit<
    VlabsLabCertificate,
    "id" | "certificate_code" | "grade" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): VlabsLabCertificate {
  const certCode = generateVlabsCertificateCode();
  const score = Number(data.composite_score) || 0;
  const grade: VlabsCertificateGrade =
    score >= 90 ? "Exemplary (O)" : score >= 75 ? "Proficient (A+)" : "Completed (A)";
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const created: VlabsLabCertificate = {
    ...data,
    id: `vlabs-cert-${Date.now()}`,
    certificate_code: certCode,
    composite_score: score,
    grade,
    issue_date: new Date().toISOString(),
    qr_payload: `VLABS:NMEICT:2026:CERT:${certCode}:APAAR:${data.apaar_id}:EXP:${data.experiment_code}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  vlabsCertificatesStore.unshift(created);
  return created;
}
