import {
  SihInstitutionalSpoc,
  SihProblemStatement,
  SihTeamNomination,
  SihInternalEvaluation,
  SihGrandFinaleDossier,
  SihSummaryStats,
  SihInstitutionalTier,
  SihRegistrationStatus,
  SihCategory,
  SihTheme,
  SihDifficulty,
  SihAcademicYear,
  SihTeamStatus,
  SihJuryRecommendation,
  SihTrophyTitle,
  SihFinaleStatus,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateSihTeamCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SIH-TEAM-2026-${rand}`;
}

export function generateSihPsCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SIH2026-${rand}`;
}

export function generateSihEvaluationCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `SIH-EVAL-2026-${rand}`;
}

export function generateSihFinaleDossierCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `SIH-FIN-2026-${rand}`;
}

// ============================================================================
// SEED STORE (MOCK DATABASE PERSISTENCE)
// ============================================================================

let spocProfileStore: SihInstitutionalSpoc = {
  id: "sih-spoc-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  spoc_code: "SIH-SPOC-2026-MH419",
  college_aishe_code: "C-18824-2026",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  spoc_name: "Dr. Rajeshwar S. Patil",
  spoc_designation: "Dean of Research & Innovation / SIH SPOC",
  spoc_email: "r.patil@campuslens.edu",
  spoc_phone: "+91 98220 14892",
  institutional_tier: "Premier Tier-1",
  software_teams_quota: 35,
  hardware_teams_quota: 15,
  total_internal_teams: 84,
  nominated_national_teams: 30,
  grand_finale_teams: 8,
  national_trophies_won: 3,
  registration_status: "Verified Active",
  created_at: "2024-07-15T09:00:00Z",
  updated_at: "2026-10-27T10:00:00Z",
};

let problemStatementsStore: SihProblemStatement[] = [
  {
    id: "ps-01",
    ps_code: "SIH1689",
    title: "AI-Powered Real-Time Track Intrusion & Wildlife Crossing Detection System",
    description: "Design edge-AI camera vision and thermal telemetry along vulnerable railway corridors to detect wild elephants and livestock, signaling train pilots within 3 seconds.",
    category: "Software",
    theme: "Disaster Management",
    organization: "Ministry of Railways & Indian Railway Board",
    difficulty: "Advanced",
    is_active: true,
    submission_deadline: "2026-11-15T18:00:00Z",
    total_applications: 142,
    created_at: "2026-08-01T10:00:00Z",
  },
  {
    id: "ps-02",
    ps_code: "SIH1702",
    title: "Autonomous Drone Swarm for Glacial Lake Outburst Flood (GLOF) Early Alert",
    description: "Autonomous solar UAV swarm capable of operating in -25°C Himalayan altitudes with LiDAR bathymetry to predict sudden glacial moraine dam collapse and trigger civic sirens.",
    category: "Hardware",
    theme: "Robotics & Drones",
    organization: "National Disaster Management Authority (NDMA) & DRDO",
    difficulty: "Grand Finale Level",
    is_active: true,
    submission_deadline: "2026-11-20T18:00:00Z",
    total_applications: 98,
    created_at: "2026-08-05T11:00:00Z",
  },
  {
    id: "ps-03",
    ps_code: "SIH1744",
    title: "Micro-Irrigation Solar Telemetry with Edge ML Soil Moisture Desiccation Forecaster",
    description: "Low-cost sub-₹1,500 IoT hardware sensor pod powered by perovskite mini solar cells transmitting soil capillary potential and nutrient NPK levels to farmer mobile app via LoRaWAN.",
    category: "Hardware",
    theme: "Agriculture & Rural Tech",
    organization: "Ministry of Agriculture & Farmers Welfare (ICAR)",
    difficulty: "Student Standard",
    is_active: true,
    submission_deadline: "2026-11-18T18:00:00Z",
    total_applications: 215,
    created_at: "2026-08-10T09:30:00Z",
  },
  {
    id: "ps-04",
    ps_code: "SIH1788",
    title: "Verifiable Blockchain EHR Exchange for Ayushman Bharat Digital Mission (ABDM)",
    description: "Zero-knowledge cryptographic health record interchange bridging rural primary health centers with tertiary hospital networks with sub-second consent revoking.",
    category: "Software",
    theme: "MedTech / Healthcare",
    organization: "National Health Authority (NHA) & MoHFW",
    difficulty: "Advanced",
    is_active: true,
    submission_deadline: "2026-11-25T18:00:00Z",
    total_applications: 178,
    created_at: "2026-08-12T14:00:00Z",
  },
  {
    id: "ps-05",
    ps_code: "SIH1810",
    title: "Next-Gen EV Battery Thermal Runaway Prediction using Acoustic Emission AI",
    description: "Contact piezo acoustic sensor firmware capable of detecting microscopic lithium dendrite puncture clicks inside NMC 21700 cells 180 seconds before hazardous thermal runaway.",
    category: "Hardware",
    theme: "Smart Vehicles",
    organization: "Heavy Industries Ministry & ARAI Pune",
    difficulty: "Grand Finale Level",
    is_active: true,
    submission_deadline: "2026-11-30T18:00:00Z",
    total_applications: 110,
    created_at: "2026-08-15T15:00:00Z",
  },
  {
    id: "ps-06",
    ps_code: "SIH1855",
    title: "Interactive AI Preservation & 3D Spatial Rendering of Ancient Temple Inscriptions",
    description: "Multi-spectral photogrammetry pipeline translating eroded Brahmi, Grantha, and Kharosthi inscriptions on temple stone walls into vernacular Indian languages with phonetics.",
    category: "Software",
    theme: "Heritage & Culture",
    organization: "Archaeological Survey of India (ASI) & Ministry of Culture",
    difficulty: "Student Standard",
    is_active: true,
    submission_deadline: "2026-11-22T18:00:00Z",
    total_applications: 86,
    created_at: "2026-08-18T12:00:00Z",
  },
];

let teamNominationsStore: SihTeamNomination[] = [
  {
    id: "team-01",
    team_code: "SIH-TEAM-2026-1011",
    team_name: "NeuralTrackers",
    team_leader_name: "Devika S. Nair",
    team_leader_email: "devika.nair@campuslens.edu",
    team_leader_apaar_id: "APAAR-2026-881920",
    department: "Computer Science & Engineering",
    academic_year: "4th Year",
    female_members_count: 2,
    total_members_count: 6,
    internal_mentor_name: "Prof. Aniket Verma",
    external_industry_mentor_name: "Siddharth Rao (Lead AI Architect, NVIDIA)",
    ps_code: "SIH1689",
    ps_title: "AI-Powered Real-Time Track Intrusion & Wildlife Crossing Detection System",
    category: "Software",
    status: "National Winner",
    dossier_hash: "0x8fae31009cd71142bc89a71092ef54ca87612091c",
    created_at: "2026-08-20T10:00:00Z",
    updated_at: "2026-10-25T16:00:00Z",
  },
  {
    id: "team-02",
    team_code: "SIH-TEAM-2026-1012",
    team_name: "AeroSurge Swarm",
    team_leader_name: "Kabir Mehra",
    team_leader_email: "kabir.mehra@campuslens.edu",
    team_leader_apaar_id: "APAAR-2026-881921",
    department: "Robotics & Automation",
    academic_year: "3rd Year",
    female_members_count: 2,
    total_members_count: 6,
    internal_mentor_name: "Dr. Sandeep Kulkarni",
    external_industry_mentor_name: "Dr. Neha Bhasin (Senior Scientist, DRDO)",
    ps_code: "SIH1702",
    ps_title: "Autonomous Drone Swarm for Glacial Lake Outburst Flood (GLOF) Early Alert",
    category: "Hardware",
    status: "Grand Finale Finalist",
    dossier_hash: "0x7bc299104fa2810a90df11847120de84091ab3128",
    created_at: "2026-08-22T11:00:00Z",
    updated_at: "2026-10-26T12:00:00Z",
  },
  {
    id: "team-03",
    team_code: "SIH-TEAM-2026-1013",
    team_name: "KisanLoRa",
    team_leader_name: "Pooja Sharma",
    team_leader_email: "pooja.sharma@campuslens.edu",
    team_leader_apaar_id: "APAAR-2026-881922",
    department: "Electronics & Telecommunication",
    academic_year: "3rd Year",
    female_members_count: 3,
    total_members_count: 6,
    internal_mentor_name: "Prof. Sunita R. Joshi",
    external_industry_mentor_name: "Vikram Shenoy (VP Agritech, DeHaat)",
    ps_code: "SIH1744",
    ps_title: "Micro-Irrigation Solar Telemetry with Edge ML Soil Moisture Desiccation Forecaster",
    category: "Hardware",
    status: "Nominated to National Portal",
    dossier_hash: "0x61ac72883ef01029cba88102987f6110290ab9912",
    created_at: "2026-08-25T14:30:00Z",
    updated_at: "2026-10-24T09:00:00Z",
  },
  {
    id: "team-04",
    team_code: "SIH-TEAM-2026-1014",
    team_name: "AyurLedger",
    team_leader_name: "Tanya Sen",
    team_leader_email: "tanya.sen@campuslens.edu",
    team_leader_apaar_id: "APAAR-2026-881923",
    department: "Information Technology",
    academic_year: "4th Year",
    female_members_count: 2,
    total_members_count: 6,
    internal_mentor_name: "Dr. Manish G. Shinde",
    external_industry_mentor_name: "Rohit Agarwal (Security Fellow, Polygon Labs)",
    ps_code: "SIH1788",
    ps_title: "Verifiable Blockchain EHR Exchange for Ayushman Bharat Digital Mission (ABDM)",
    category: "Software",
    status: "Internal Hackathon Shortlisted",
    dossier_hash: "0x54db81029ba8771190bc10984810287410098fa01",
    created_at: "2026-08-28T09:00:00Z",
    updated_at: "2026-10-23T15:00:00Z",
  },
  {
    id: "team-05",
    team_code: "SIH-TEAM-2026-1015",
    team_name: "VoltAcoustics",
    team_leader_name: "Arjun K. Gupta",
    team_leader_email: "arjun.gupta@campuslens.edu",
    team_leader_apaar_id: "APAAR-2026-881924",
    department: "Mechanical & Mechatronics",
    academic_year: "4th Year",
    female_members_count: 1,
    total_members_count: 6,
    internal_mentor_name: "Dr. Arvind Deshmukh",
    external_industry_mentor_name: "Sameer Nambiar (Battery Engineering, Ola Electric)",
    ps_code: "SIH1810",
    ps_title: "Next-Gen EV Battery Thermal Runaway Prediction using Acoustic Emission AI",
    category: "Hardware",
    status: "Grand Finale Finalist",
    dossier_hash: "0x44fa78190bc981029381710928f66100918bcda11",
    created_at: "2026-09-01T11:00:00Z",
    updated_at: "2026-10-26T18:00:00Z",
  },
  {
    id: "team-06",
    team_code: "SIH-TEAM-2026-1016",
    team_name: "VedicVision",
    team_leader_name: "Isha Sundaram",
    team_leader_email: "isha.sundaram@campuslens.edu",
    team_leader_apaar_id: "APAAR-2026-881925",
    department: "Data Science & Artificial Intelligence",
    academic_year: "2nd Year",
    female_members_count: 3,
    total_members_count: 6,
    internal_mentor_name: "Prof. Meenakshi Sundaram",
    external_industry_mentor_name: "Harish Pillai (Principal Architect, Red Hat)",
    ps_code: "SIH1855",
    ps_title: "Interactive AI Preservation & 3D Spatial Rendering of Ancient Temple Inscriptions",
    category: "Software",
    status: "Nominated to National Portal",
    dossier_hash: "0x33aa910287f71190bc10928f5510290ab9182390a",
    created_at: "2026-09-05T13:00:00Z",
    updated_at: "2026-10-25T11:30:00Z",
  },
];

let internalEvaluationsStore: SihInternalEvaluation[] = [
  {
    id: "eval-01",
    evaluation_code: "SIH-EVAL-2026-041",
    team_code: "SIH-TEAM-2026-1011",
    team_name: "NeuralTrackers",
    ps_code: "SIH1689",
    jury_chair_name: "Dr. K. S. Ramanathan (Former ISRO Chief Scientist)",
    jury_panel: "Academic & Industry Joint Jury",
    novelty_score: 24.5,
    technical_feasibility_score: 24.0,
    impact_score: 25.0,
    presentation_prototype_score: 24.5,
    total_score: 98.0,
    jury_recommendation: "Nominated for National SIH Portal",
    remarks: "Exceptional edge-computing pipeline with 99.4% detection accuracy for track animals under fog and rainfall.",
    evaluated_at: "2026-09-20T14:30:00Z",
  },
  {
    id: "eval-02",
    evaluation_code: "SIH-EVAL-2026-042",
    team_code: "SIH-TEAM-2026-1012",
    team_name: "AeroSurge Swarm",
    ps_code: "SIH1702",
    jury_chair_name: "Col. Sanjeev Varma (DRDO Defense Avionics)",
    jury_panel: "Academic & Industry Joint Jury",
    novelty_score: 24.0,
    technical_feasibility_score: 23.5,
    impact_score: 24.5,
    presentation_prototype_score: 24.0,
    total_score: 96.0,
    jury_recommendation: "Nominated for National SIH Portal",
    remarks: "Robust sub-zero battery thermal insulation casing and functional decentralized swarm meshing demonstrated.",
    evaluated_at: "2026-09-20T16:00:00Z",
  },
  {
    id: "eval-03",
    evaluation_code: "SIH-EVAL-2026-043",
    team_code: "SIH-TEAM-2026-1013",
    team_name: "KisanLoRa",
    ps_code: "SIH1744",
    jury_chair_name: "Prof. Nalini Gokhale (Agri-Electronics Chair)",
    jury_panel: "Academic & Industry Joint Jury",
    novelty_score: 23.0,
    technical_feasibility_score: 23.0,
    impact_score: 24.0,
    presentation_prototype_score: 22.5,
    total_score: 92.5,
    jury_recommendation: "Nominated for National SIH Portal",
    remarks: "Very affordable hardware BOM (<₹1,100). Farmer voice assistant works seamlessly in Marathi and Hindi.",
    evaluated_at: "2026-09-21T11:00:00Z",
  },
  {
    id: "eval-04",
    evaluation_code: "SIH-EVAL-2026-044",
    team_code: "SIH-TEAM-2026-1015",
    team_name: "VoltAcoustics",
    ps_code: "SIH1810",
    jury_chair_name: "Dr. K. S. Ramanathan (Former ISRO Chief Scientist)",
    jury_panel: "Academic & Industry Joint Jury",
    novelty_score: 24.0,
    technical_feasibility_score: 24.0,
    impact_score: 23.5,
    presentation_prototype_score: 23.0,
    total_score: 94.5,
    jury_recommendation: "Nominated for National SIH Portal",
    remarks: "Novel acoustic filtering algorithm eliminates chassis vibrations and isolates dendrite frequency bands.",
    evaluated_at: "2026-09-21T15:30:00Z",
  },
];

let grandFinaleDossiersStore: SihGrandFinaleDossier[] = [
  {
    id: "fin-01",
    dossier_code: "SIH-FIN-2026-901",
    team_code: "SIH-TEAM-2026-1011",
    team_name: "NeuralTrackers",
    nodal_center_name: "IIT Bombay Innovation Hub",
    nodal_center_state: "Maharashtra",
    travel_grant_amount: 35000.0,
    prize_awarded_amount: 100000.0,
    national_rank: 1,
    trophy_title: "1st Prize National Winner (₹1 Lakh)",
    qr_payload: "SIH:2026:FIN:WINNER:SIH1689:TEAM-1011:PRIZE-100000",
    verification_hash: "0x8fae31009cd71142bc89a71092ef54ca87612091c",
    status: "Completed & Certified",
    created_at: "2026-10-10T10:00:00Z",
    updated_at: "2026-10-25T16:00:00Z",
  },
  {
    id: "fin-02",
    dossier_code: "SIH-FIN-2026-902",
    team_code: "SIH-TEAM-2026-1012",
    team_name: "AeroSurge Swarm",
    nodal_center_name: "MIT World Peace University Nodal Hub",
    nodal_center_state: "Maharashtra",
    travel_grant_amount: 35000.0,
    prize_awarded_amount: 75000.0,
    national_rank: 2,
    trophy_title: "1st Runner Up (₹75,000)",
    qr_payload: "SIH:2026:FIN:RUNNERUP:SIH1702:TEAM-1012:PRIZE-75000",
    verification_hash: "0x7bc299104fa2810a90df11847120de84091ab3128",
    status: "Completed & Certified",
    created_at: "2026-10-12T11:00:00Z",
    updated_at: "2026-10-26T12:00:00Z",
  },
  {
    id: "fin-03",
    dossier_code: "SIH-FIN-2026-903",
    team_code: "SIH-TEAM-2026-1015",
    team_name: "VoltAcoustics",
    nodal_center_name: "T-Hub Hyderabad Innovation Center",
    nodal_center_state: "Telangana",
    travel_grant_amount: 40000.0,
    prize_awarded_amount: 0.0,
    national_rank: 4,
    trophy_title: "AICTE Special Innovation Citation",
    qr_payload: "SIH:2026:FIN:CITATION:SIH1810:TEAM-1015:AICTE-SPECIAL",
    verification_hash: "0x44fa78190bc981029381710928f66100918bcda11",
    status: "Sprint Ongoing",
    created_at: "2026-10-15T14:00:00Z",
    updated_at: "2026-10-27T08:00:00Z",
  },
];

// ============================================================================
// COMPUTATION & ANALYTICS ENGINES
// ============================================================================

export function calculateSihFemaleParticipationRate(teams: SihTeamNomination[]): number {
  if (!teams || teams.length === 0) return 0;
  const totalFemale = teams.reduce((acc, t) => acc + (t.female_members_count || 0), 0);
  const totalMembers = teams.reduce((acc, t) => acc + (t.total_members_count || 6), 0);
  if (totalMembers === 0) return 0;
  return Number(((totalFemale / totalMembers) * 100).toFixed(1));
}

export function calculateSihTotalPrizeWon(dossiers: SihGrandFinaleDossier[]): number {
  if (!dossiers) return 0;
  return dossiers.reduce((acc, d) => acc + (Number(d.prize_awarded_amount) || 0), 0);
}

export function calculateSihTotalTravelGrants(dossiers: SihGrandFinaleDossier[]): number {
  if (!dossiers) return 0;
  return dossiers.reduce((acc, d) => acc + (Number(d.travel_grant_amount) || 0), 0);
}

export function calculateSihGrandFinaleSuccessRate(
  spoc: SihInstitutionalSpoc,
  dossiers: SihGrandFinaleDossier[]
): number {
  if (!spoc || spoc.nominated_national_teams === 0) return 0;
  const winnersCount = dossiers.filter((d) => d.trophy_title.includes("Winner") || d.trophy_title.includes("Runner Up")).length;
  return Number(((winnersCount / spoc.nominated_national_teams) * 100).toFixed(1));
}

export function getSihSummaryStats(): SihSummaryStats {
  const femaleRate = calculateSihFemaleParticipationRate(teamNominationsStore);
  const totalPrize = calculateSihTotalPrizeWon(grandFinaleDossiersStore);
  const totalGrants = calculateSihTotalTravelGrants(grandFinaleDossiersStore);

  return {
    spocCode: spocProfileStore.spoc_code,
    institutionalTier: spocProfileStore.institutional_tier,
    totalInternalTeams: spocProfileStore.total_internal_teams,
    nominatedNationalTeams: spocProfileStore.nominated_national_teams,
    grandFinaleTeams: spocProfileStore.grand_finale_teams,
    nationalTrophiesWon: spocProfileStore.national_trophies_won,
    totalPrizeWon: totalPrize,
    totalTravelGrants: totalGrants,
    femaleParticipationRate: femaleRate,
    spoc: spocProfileStore,
    problemStatements: problemStatementsStore,
    teams: teamNominationsStore,
    evaluations: internalEvaluationsStore,
    finaleDossiers: grandFinaleDossiersStore,
  };
}

// ============================================================================
// CRUD STORE METHODS
// ============================================================================

export function getSihSpocProfile(): SihInstitutionalSpoc {
  return spocProfileStore;
}

export function updateSihSpocProfile(updates: Partial<SihInstitutionalSpoc>): SihInstitutionalSpoc {
  spocProfileStore = {
    ...spocProfileStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return spocProfileStore;
}

export function getSihProblemStatements(filters?: {
  category?: SihCategory;
  theme?: SihTheme;
  query?: string;
}): SihProblemStatement[] {
  let result = [...problemStatementsStore];
  if (filters?.category) {
    result = result.filter((p) => p.category === filters.category);
  }
  if (filters?.theme) {
    result = result.filter((p) => p.theme === filters.theme);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.ps_code.toLowerCase().includes(q) ||
        p.organization.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createSihProblemStatement(
  data: Omit<SihProblemStatement, "id" | "ps_code" | "created_at" | "total_applications">
): SihProblemStatement {
  const newPs: SihProblemStatement = {
    ...data,
    id: `ps-${Date.now()}`,
    ps_code: generateSihPsCode(),
    total_applications: 0,
    created_at: new Date().toISOString(),
  };
  problemStatementsStore.unshift(newPs);
  return newPs;
}

export function getSihTeams(filters?: {
  status?: SihTeamStatus;
  category?: SihCategory;
  query?: string;
}): SihTeamNomination[] {
  let result = [...teamNominationsStore];
  if (filters?.status) {
    result = result.filter((t) => t.status === filters.status);
  }
  if (filters?.category) {
    result = result.filter((t) => t.category === filters.category);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (t) =>
        t.team_name.toLowerCase().includes(q) ||
        t.team_code.toLowerCase().includes(q) ||
        t.team_leader_name.toLowerCase().includes(q) ||
        t.department.toLowerCase().includes(q) ||
        t.ps_code.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createSihTeam(
  data: Omit<SihTeamNomination, "id" | "team_code" | "dossier_hash" | "created_at">
): SihTeamNomination {
  const teamCode = generateSihTeamCode();
  const hexHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newTeam: SihTeamNomination = {
    ...data,
    id: `team-${Date.now()}`,
    team_code: teamCode,
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
  };
  teamNominationsStore.unshift(newTeam);
  return newTeam;
}

export function updateSihTeamStatus(teamCode: string, status: SihTeamStatus): SihTeamNomination | null {
  const index = teamNominationsStore.findIndex((t) => t.team_code === teamCode);
  if (index === -1) return null;
  teamNominationsStore[index] = {
    ...teamNominationsStore[index],
    status,
    updated_at: new Date().toISOString(),
  };
  return teamNominationsStore[index];
}

export function getSihEvaluations(filters?: {
  recommendation?: SihJuryRecommendation;
  query?: string;
}): SihInternalEvaluation[] {
  let result = [...internalEvaluationsStore];
  if (filters?.recommendation) {
    result = result.filter((e) => e.jury_recommendation === filters.recommendation);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (e) =>
        e.team_name.toLowerCase().includes(q) ||
        e.team_code.toLowerCase().includes(q) ||
        e.jury_chair_name.toLowerCase().includes(q) ||
        e.ps_code.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createSihEvaluation(
  data: Omit<SihInternalEvaluation, "id" | "evaluation_code" | "total_score" | "evaluated_at">
): SihInternalEvaluation {
  const evalCode = generateSihEvaluationCode();
  const total = Number(
    (
      Number(data.novelty_score) +
      Number(data.technical_feasibility_score) +
      Number(data.impact_score) +
      Number(data.presentation_prototype_score)
    ).toFixed(2)
  );

  const newEval: SihInternalEvaluation = {
    ...data,
    id: `eval-${Date.now()}`,
    evaluation_code: evalCode,
    total_score: total,
    evaluated_at: new Date().toISOString(),
  };
  internalEvaluationsStore.unshift(newEval);
  return newEval;
}

export function getSihGrandFinaleDossiers(filters?: {
  status?: SihFinaleStatus;
  trophy?: SihTrophyTitle;
}): SihGrandFinaleDossier[] {
  let result = [...grandFinaleDossiersStore];
  if (filters?.status) {
    result = result.filter((d) => d.status === filters.status);
  }
  if (filters?.trophy) {
    result = result.filter((d) => d.trophy_title === filters.trophy);
  }
  return result;
}

export function createSihGrandFinaleDossier(
  data: Omit<SihGrandFinaleDossier, "id" | "dossier_code" | "verification_hash" | "qr_payload" | "created_at">
): SihGrandFinaleDossier {
  const dossierCode = generateSihFinaleDossierCode();
  const hexHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newDossier: SihGrandFinaleDossier = {
    ...data,
    id: `fin-${Date.now()}`,
    dossier_code: dossierCode,
    verification_hash: hexHash,
    qr_payload: `SIH:2026:FIN:${dossierCode}:TEAM:${data.team_code}:HASH:${hexHash.slice(0, 16)}`,
    created_at: new Date().toISOString(),
  };
  grandFinaleDossiersStore.unshift(newDossier);
  return newDossier;
}
