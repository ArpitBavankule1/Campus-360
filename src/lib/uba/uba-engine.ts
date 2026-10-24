/**
 * Phase 59: Smart Campus Unnat Bharat Abhiyan (UBA) & Gram Panchayat
 * Rural Development Gateway Engine
 * In-memory stateful store, cryptographic token generators, seed data, and rural analytics.
 */

import {
  UbaInstitutionalProfile,
  UbaAdoptedVillage,
  UbaHouseholdSurvey,
  UbaTechnologyProject,
  UbaGrantAllocation,
  UbaSummaryStats,
  UbaClusterStatus,
  UbaSurveyStatus,
  UbaVdpStatus,
  UbaSegTheme,
  UbaToiletStatus,
  UbaEnergySource,
  UbaProjectStage,
  UbaImplementationStatus,
  UbaGrantScheme,
  UbaUcStatus,
} from "@/types";

// ==========================================
// Cryptographic & Format Generators
// ==========================================

export function generateUbaVillageCode(): string {
  const num = Math.floor(100 + Math.random() * 900);
  const hex = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `VIL-UBA-2026-${hex}-${num}`;
}

export function generateUbaSurveyCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const hex = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `UBA-SURV-2026-${hex}-${num}`;
}

export function generateUbaProjectCode(): string {
  const num = Math.floor(10 + Math.random() * 90);
  const hex = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `UBA-TECH-2026-${hex}-${num}`;
}

export function generateUbaGrantCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `UBA-GRANT-2026-${num}`;
}

export function generateUbaSecurityHash(payload: string = ""): string {
  const chars = "0123456789abcdef";
  let hash = "sha256:0x";
  for (let i = 0; i < 40; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

// ==========================================
// Seed Data
// ==========================================

export const MOCK_UBA_PROFILE: UbaInstitutionalProfile = {
  id: "uba-prof-10492",
  uba_pi_code: "UBA-PI-10492",
  aishe_code: "C-41258",
  coordinator_name: "Dr. Arvind Ramesh Deshmukh",
  coordinator_email: "uba.coordinator@campuslens.edu.in",
  coordinator_phone: "+91 98231 44520",
  rci_name: "IIT Bombay (Regional Coordinating Institute)",
  nci_name: "IIT Delhi (National Coordinating Institute)",
  allocated_cluster_size: 5,
  active_adopted_villages: 5,
  total_surveys_completed: 850,
  total_tech_projects: 4,
  grant_sanctioned_lakhs: 7.50,
  grant_utilized_lakhs: 5.80,
  status: "Active",
  created_at: "2024-07-15T10:00:00Z",
  updated_at: "2026-10-24T12:00:00Z",
};

export const MOCK_UBA_VILLAGES: UbaAdoptedVillage[] = [
  {
    id: "vil-001",
    village_code: "VIL-MH-2024-01",
    village_name: "Pimpalgaon Tarf Khed",
    gram_panchayat: "Pimpalgaon GP",
    sub_district_taluka: "Khed",
    district: "Pune",
    state: "Maharashtra",
    census_code: "555812",
    total_households: 340,
    total_population: 1680,
    adoption_date: "2024-08-10",
    sarpanch_name: "Smt. Sunita Kondiba Patil",
    sarpanch_phone: "+91 94220 18231",
    baseline_survey_status: "Completed",
    surveyed_households: 340,
    vdp_status: "Approved",
    created_at: "2024-08-10T09:30:00Z",
    updated_at: "2026-09-12T14:00:00Z",
  },
  {
    id: "vil-002",
    village_code: "VIL-MH-2024-02",
    village_name: "Chas Kaman",
    gram_panchayat: "Chas GP",
    sub_district_taluka: "Khed",
    district: "Pune",
    state: "Maharashtra",
    census_code: "555819",
    total_households: 290,
    total_population: 1420,
    adoption_date: "2024-08-10",
    sarpanch_name: "Shri Maruti Babanrao Thakar",
    sarpanch_phone: "+91 98901 77240",
    baseline_survey_status: "Completed",
    surveyed_households: 290,
    vdp_status: "Approved",
    created_at: "2024-08-10T09:30:00Z",
    updated_at: "2026-09-18T11:00:00Z",
  },
  {
    id: "vil-003",
    village_code: "VIL-MH-2024-03",
    village_name: "Wafgaon",
    gram_panchayat: "Wafgaon GP",
    sub_district_taluka: "Khed",
    district: "Pune",
    state: "Maharashtra",
    census_code: "555825",
    total_households: 220,
    total_population: 1105,
    adoption_date: "2024-09-01",
    sarpanch_name: "Shri Pandurang Tukaram Shinde",
    sarpanch_phone: "+91 98500 23145",
    baseline_survey_status: "In_Progress",
    surveyed_households: 150,
    vdp_status: "Submitted",
    created_at: "2024-09-01T10:00:00Z",
    updated_at: "2026-10-10T16:20:00Z",
  },
  {
    id: "vil-004",
    village_code: "VIL-MH-2024-04",
    village_name: "Kharpudi Khurd",
    gram_panchayat: "Kharpudi GP",
    sub_district_taluka: "Haveli",
    district: "Pune",
    state: "Maharashtra",
    census_code: "555831",
    total_households: 180,
    total_population: 920,
    adoption_date: "2024-09-15",
    sarpanch_name: "Smt. Anita Vikas Jadhav",
    sarpanch_phone: "+91 97631 88902",
    baseline_survey_status: "In_Progress",
    surveyed_households: 70,
    vdp_status: "Draft",
    created_at: "2024-09-15T11:15:00Z",
    updated_at: "2026-10-15T09:40:00Z",
  },
  {
    id: "vil-005",
    village_code: "VIL-MH-2024-05",
    village_name: "Alandi Rural Habitation",
    gram_panchayat: "Alandi Rural GP",
    sub_district_taluka: "Haveli",
    district: "Pune",
    state: "Maharashtra",
    census_code: "555840",
    total_households: 150,
    total_population: 760,
    adoption_date: "2024-10-01",
    sarpanch_name: "Shri Balasaheb Ganpat Gawade",
    sarpanch_phone: "+91 98224 55109",
    baseline_survey_status: "Pending",
    surveyed_households: 0,
    vdp_status: "Draft",
    created_at: "2024-10-01T08:00:00Z",
    updated_at: "2026-10-20T10:00:00Z",
  },
];

export const MOCK_UBA_SURVEYS: UbaHouseholdSurvey[] = [
  {
    id: "surv-001",
    survey_code: "UBA-SURV-2026-PK-0101",
    village_id: "vil-001",
    village_name: "Pimpalgaon Tarf Khed",
    family_head_name: "Dnyaneshwar Sopan Patil",
    household_members_count: 5,
    primary_occupation: "Farmer (Soybean & Onion)",
    drinking_water_source: "Borewell & RO Community Point",
    toilet_facility_status: "Individual_Household_Latrine",
    energy_source: "LPG_Ujjwala",
    annual_income_bracket: "₹1,20,000 - ₹2,50,000",
    primary_community_need: "Solar Microgrid for Irrigation Pump & Drip Automation",
    surveyor_student_id: "STU-AGRI-2024-042",
    survey_date: "2026-02-14",
    verification_status: "Verified",
    created_at: "2026-02-14T11:00:00Z",
  },
  {
    id: "surv-002",
    survey_code: "UBA-SURV-2026-PK-0102",
    village_id: "vil-001",
    village_name: "Pimpalgaon Tarf Khed",
    family_head_name: "Kashinath Ramchandra Gite",
    household_members_count: 4,
    primary_occupation: "Dairy Cooperative Producer",
    drinking_water_source: "Piped Jal Jeevan Scheme",
    toilet_facility_status: "Individual_Household_Latrine",
    energy_source: "LPG_Ujjwala",
    annual_income_bracket: "₹80,000 - ₹1,20,000",
    primary_community_need: "Cattle Feed Cold Storage & Biogas Digester Facility",
    surveyor_student_id: "STU-ELEC-2024-019",
    survey_date: "2026-02-15",
    verification_status: "Verified",
    created_at: "2026-02-15T14:30:00Z",
  },
  {
    id: "surv-003",
    survey_code: "UBA-SURV-2026-CK-0201",
    village_id: "vil-002",
    village_name: "Chas Kaman",
    family_head_name: "Sumanbai Vithalrao Kale",
    household_members_count: 3,
    primary_occupation: "Village Artisan / Bamboo Weaver",
    drinking_water_source: "Community Well with Filtration",
    toilet_facility_status: "Individual_Household_Latrine",
    energy_source: "Biomass_Wood",
    annual_income_bracket: "Below ₹80,000",
    primary_community_need: "Smokeless Biomass Cookstove & Bamboo Product Marketing",
    surveyor_student_id: "STU-MECH-2024-088",
    survey_date: "2026-03-02",
    verification_status: "Verified",
    created_at: "2026-03-02T10:15:00Z",
  },
  {
    id: "surv-004",
    survey_code: "UBA-SURV-2026-CK-0202",
    village_id: "vil-002",
    village_name: "Chas Kaman",
    family_head_name: "Bhikaji Nathu Thakar",
    household_members_count: 6,
    primary_occupation: "Fisheries & Small Holder Agriculture",
    drinking_water_source: "Dam Canal & Filtered Tank",
    toilet_facility_status: "Community_Toilet",
    energy_source: "Solar_Rooftop",
    annual_income_bracket: "₹1,20,000 - ₹2,50,000",
    primary_community_need: "Solar Fish Aerator & Clean Community Sanitation Complex",
    surveyor_student_id: "STU-CIVIL-2024-035",
    survey_date: "2026-03-05",
    verification_status: "Verified",
    created_at: "2026-03-05T16:00:00Z",
  },
  {
    id: "surv-005",
    survey_code: "UBA-SURV-2026-WF-0301",
    village_id: "vil-003",
    village_name: "Wafgaon",
    family_head_name: "Vishwanath Sakharam More",
    household_members_count: 4,
    primary_occupation: "Dryland Grain Cultivator (Jowar/Bajra)",
    drinking_water_source: "Open Dug Well",
    toilet_facility_status: "Individual_Household_Latrine",
    energy_source: "LPG_Ujjwala",
    annual_income_bracket: "₹80,000 - ₹1,20,000",
    primary_community_need: "Farm Pond Lining & Drought Resistant Seed Bank",
    surveyor_student_id: "STU-COMP-2024-112",
    survey_date: "2026-04-12",
    verification_status: "Verified",
    created_at: "2026-04-12T09:45:00Z",
  },
  {
    id: "surv-006",
    survey_code: "UBA-SURV-2026-KK-0401",
    village_id: "vil-004",
    village_name: "Kharpudi Khurd",
    family_head_name: "Mangala Ashok Deshmukh",
    household_members_count: 5,
    primary_occupation: "Poultry Farming & Horticulture",
    drinking_water_source: "Piped Jal Jeevan Scheme",
    toilet_facility_status: "Individual_Household_Latrine",
    energy_source: "Grid_Electricity",
    annual_income_bracket: "₹2,50,000 - ₹5,00,000",
    primary_community_need: "Smart Sensor Cold Chain & Digital Mandi Price Display",
    surveyor_student_id: "STU-AI-2024-007",
    survey_date: "2026-05-18",
    verification_status: "Verified",
    created_at: "2026-05-18T13:20:00Z",
  },
];

export const MOCK_UBA_PROJECTS: UbaTechnologyProject[] = [
  {
    id: "proj-001",
    project_code: "UBA-TECH-2026-01",
    title: "Smart IoT Soil Moisture Sensor & Automated Drip Fertigation Unit",
    seg_theme: "SUSTAINABLE_AGRICULTURE",
    village_id: "vil-001",
    village_name: "Pimpalgaon Tarf Khed",
    innovative_solution:
      "Low-cost capacitive soil moisture nodes powered by small solar cells communicating via LoRa to automate solenoid valves, conserving 38% water for onion crops.",
    sanctioned_amount_lakhs: 1.00,
    expenditure_lakhs: 0.98,
    target_beneficiary_families: 180,
    approval_stage: "Implemented",
    implementation_status: "Deployed",
    created_at: "2025-01-10T10:00:00Z",
    updated_at: "2026-08-15T15:00:00Z",
  },
  {
    id: "proj-002",
    project_code: "UBA-TECH-2026-02",
    title: "Decentralized Solar-Powered RO & UV Drinking Water Purification Station",
    seg_theme: "WATER_RESOURCE_MANAGEMENT",
    village_id: "vil-002",
    village_name: "Chas Kaman",
    innovative_solution:
      "2,000 LPD solar-driven reverse osmosis and dual-stage filtration unit with automated smart card vending dispensing clean drinking water at 20 paise/litre.",
    sanctioned_amount_lakhs: 1.00,
    expenditure_lakhs: 1.00,
    target_beneficiary_families: 290,
    approval_stage: "Implemented",
    implementation_status: "Deployed",
    created_at: "2025-02-14T11:30:00Z",
    updated_at: "2026-07-20T12:00:00Z",
  },
  {
    id: "proj-003",
    project_code: "UBA-TECH-2026-03",
    title: "Community Solar Hybrid Agro-Produce Dehydrator & Cold Storage Chamber",
    seg_theme: "RENEWABLE_ENERGY",
    village_id: "vil-001",
    village_name: "Pimpalgaon Tarf Khed",
    innovative_solution:
      "5-ton thermal solar assisted phase-change cold chamber preserving tomatoes and vegetables, doubling shelf life and eliminating post-harvest distress sales.",
    sanctioned_amount_lakhs: 1.00,
    expenditure_lakhs: 0.95,
    target_beneficiary_families: 140,
    approval_stage: "Sanctioned",
    implementation_status: "Field_Validated",
    created_at: "2025-06-01T09:00:00Z",
    updated_at: "2026-09-05T14:30:00Z",
  },
  {
    id: "proj-004",
    project_code: "UBA-TECH-2026-04",
    title: "Bio-Enzyme Agri-Waste Composting & Handloom Khadi Dyeing Upgrade",
    seg_theme: "ARTISANS_RURAL_LIVELIHOOD",
    village_id: "vil-003",
    village_name: "Wafgaon",
    innovative_solution:
      "Accelerated microbial inoculation composting of crop residue into organic manure paired with eco-friendly natural plant dyes for village handloom weavers.",
    sanctioned_amount_lakhs: 0.75,
    expenditure_lakhs: 0.50,
    target_beneficiary_families: 85,
    approval_stage: "Sanctioned",
    implementation_status: "Pilot_Testing",
    created_at: "2025-11-20T14:00:00Z",
    updated_at: "2026-10-01T11:00:00Z",
  },
];

export const MOCK_UBA_GRANTS: UbaGrantAllocation[] = [
  {
    id: "grant-001",
    grant_code: "UBA-GRANT-2024-7712",
    scheme_category: "VILLAGE_SURVEY_SEED_GRANT",
    sanction_order_ref: "MoE/UBA-NCI/2024/INST-10492/SURVEY",
    sanction_date: "2024-08-01",
    disbursed_amount_lakhs: 1.75,
    spent_amount_lakhs: 1.75,
    pfms_payment_ref: "PFMS-UBA-2024-TXN-88129",
    uc_submission_status: "Audited",
    created_at: "2024-08-01T10:00:00Z",
  },
  {
    id: "grant-002",
    grant_code: "UBA-GRANT-2025-8831",
    scheme_category: "SEG_TECH_CUSTOMIZATION",
    sanction_order_ref: "MoE/UBA-SEG-WATER/2025/APP-304",
    sanction_date: "2025-02-10",
    disbursed_amount_lakhs: 1.00,
    spent_amount_lakhs: 1.00,
    pfms_payment_ref: "PFMS-UBA-2025-TXN-90214",
    uc_submission_status: "Audited",
    created_at: "2025-02-10T12:00:00Z",
  },
  {
    id: "grant-003",
    grant_code: "UBA-GRANT-2025-9942",
    scheme_category: "SEG_TECH_DEVELOPMENT",
    sanction_order_ref: "MoE/UBA-SEG-ENERGY/2025/APP-512",
    sanction_date: "2025-06-15",
    disbursed_amount_lakhs: 1.00,
    spent_amount_lakhs: 0.95,
    pfms_payment_ref: "PFMS-UBA-2025-TXN-94112",
    uc_submission_status: "Submitted",
    created_at: "2025-06-15T09:30:00Z",
  },
  {
    id: "grant-004",
    grant_code: "UBA-GRANT-2026-1188",
    scheme_category: "DISTRICT_CONVERGENCE",
    sanction_order_ref: "ZP-PUNE/RURAL-DEV/CONVERGE/2026/08",
    sanction_date: "2026-01-20",
    disbursed_amount_lakhs: 2.05,
    spent_amount_lakhs: 2.10,
    pfms_payment_ref: "PFMS-ZP-PUNE-2026-TXN-112",
    uc_submission_status: "Accepted",
    created_at: "2026-01-20T11:00:00Z",
  },
];

// ==========================================
// In-Memory Stateful Store
// ==========================================

let profileStore: UbaInstitutionalProfile = { ...MOCK_UBA_PROFILE };
let villagesStore: UbaAdoptedVillage[] = [...MOCK_UBA_VILLAGES];
let surveysStore: UbaHouseholdSurvey[] = [...MOCK_UBA_SURVEYS];
let projectsStore: UbaTechnologyProject[] = [...MOCK_UBA_PROJECTS];
let grantsStore: UbaGrantAllocation[] = [...MOCK_UBA_GRANTS];

// ==========================================
// Accessor & Mutation Methods
// ==========================================

export function getUbaProfile(): UbaInstitutionalProfile {
  return { ...profileStore };
}

export function updateUbaProfile(
  patch: Partial<UbaInstitutionalProfile>
): UbaInstitutionalProfile {
  profileStore = {
    ...profileStore,
    ...patch,
    updated_at: new Date().toISOString(),
  };
  return { ...profileStore };
}

export function getUbaVillages(): UbaAdoptedVillage[] {
  return [...villagesStore];
}

export function addUbaVillage(
  village: Omit<UbaAdoptedVillage, "id" | "village_code" | "created_at" | "updated_at">
): UbaAdoptedVillage {
  const newVillage: UbaAdoptedVillage = {
    ...village,
    id: `vil-${Date.now()}`,
    village_code: generateUbaVillageCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  villagesStore = [newVillage, ...villagesStore];
  profileStore.active_adopted_villages = villagesStore.length;
  return newVillage;
}

export function updateUbaVillage(
  id: string,
  patch: Partial<UbaAdoptedVillage>
): UbaAdoptedVillage | null {
  const index = villagesStore.findIndex((v) => v.id === id);
  if (index === -1) return null;
  villagesStore[index] = {
    ...villagesStore[index],
    ...patch,
    updated_at: new Date().toISOString(),
  };
  return { ...villagesStore[index] };
}

export function getUbaSurveys(villageId?: string): UbaHouseholdSurvey[] {
  if (villageId) {
    return surveysStore.filter((s) => s.village_id === villageId);
  }
  return [...surveysStore];
}

export function addUbaSurvey(
  survey: Omit<UbaHouseholdSurvey, "id" | "survey_code" | "created_at" | "updated_at">
): UbaHouseholdSurvey {
  const newSurvey: UbaHouseholdSurvey = {
    ...survey,
    id: `surv-${Date.now()}`,
    survey_code: generateUbaSurveyCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  surveysStore = [newSurvey, ...surveysStore];
  profileStore.total_surveys_completed += 1;
  return newSurvey;
}

export function getUbaProjects(segTheme?: string): UbaTechnologyProject[] {
  if (segTheme && segTheme !== "ALL") {
    return projectsStore.filter((p) => p.seg_theme === segTheme);
  }
  return [...projectsStore];
}

export function addUbaProject(
  project: Omit<UbaTechnologyProject, "id" | "project_code" | "created_at" | "updated_at">
): UbaTechnologyProject {
  const newProject: UbaTechnologyProject = {
    ...project,
    id: `proj-${Date.now()}`,
    project_code: generateUbaProjectCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  projectsStore = [newProject, ...projectsStore];
  profileStore.total_tech_projects = projectsStore.length;
  return newProject;
}

export function updateUbaProject(
  id: string,
  patch: Partial<UbaTechnologyProject>
): UbaTechnologyProject | null {
  const index = projectsStore.findIndex((p) => p.id === id);
  if (index === -1) return null;
  projectsStore[index] = {
    ...projectsStore[index],
    ...patch,
    updated_at: new Date().toISOString(),
  };
  return { ...projectsStore[index] };
}

export function getUbaGrants(): UbaGrantAllocation[] {
  return [...grantsStore];
}

export function addUbaGrant(
  grant: Omit<UbaGrantAllocation, "id" | "grant_code" | "created_at" | "updated_at">
): UbaGrantAllocation {
  const newGrant: UbaGrantAllocation = {
    ...grant,
    id: `grant-${Date.now()}`,
    grant_code: generateUbaGrantCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  grantsStore = [newGrant, ...grantsStore];
  profileStore.grant_sanctioned_lakhs += newGrant.disbursed_amount_lakhs;
  profileStore.grant_utilized_lakhs += newGrant.spent_amount_lakhs;
  return newGrant;
}

// ==========================================
// Computation & Telemetry Analytics
// ==========================================

export function calculateSurveyCompletionRate(): number {
  const totalTarget = villagesStore.reduce((acc, v) => acc + v.total_households, 0);
  const totalCompleted = villagesStore.reduce((acc, v) => acc + v.surveyed_households, 0);
  if (totalTarget === 0) return 0;
  return Math.min(100, Math.round((totalCompleted / totalTarget) * 100));
}

export function calculateGrantUtilizationRate(): number {
  if (profileStore.grant_sanctioned_lakhs === 0) return 0;
  return Math.min(
    100,
    Math.round(
      (profileStore.grant_utilized_lakhs / profileStore.grant_sanctioned_lakhs) * 100
    )
  );
}

export function calculateRuralBeneficiariesTotal(): number {
  return projectsStore.reduce((acc, p) => acc + p.target_beneficiary_families, 0);
}

export function calculateActiveDeploymentsCount(): number {
  return projectsStore.filter(
    (p) => p.implementation_status === "Deployed" || p.implementation_status === "Field_Validated"
  ).length;
}

export function getUbaSummaryStats(): UbaSummaryStats {
  const totalTargetHouseholds = villagesStore.reduce(
    (acc, v) => acc + v.total_households,
    0
  );

  return {
    ubaPiCode: profileStore.uba_pi_code,
    aisheCode: profileStore.aishe_code,
    rciName: profileStore.rci_name,
    nciName: profileStore.nci_name,
    allocatedClusterSize: profileStore.allocated_cluster_size,
    activeAdoptedVillages: villagesStore.length,
    totalSurveysCompleted: profileStore.total_surveys_completed,
    totalHouseholdsTargeted: totalTargetHouseholds,
    surveyCompletionRatePct: calculateSurveyCompletionRate(),
    totalTechProjectsCount: projectsStore.length,
    activeDeploymentsCount: calculateActiveDeploymentsCount(),
    totalGrantSanctionedLakhs: profileStore.grant_sanctioned_lakhs,
    totalGrantUtilizedLakhs: profileStore.grant_utilized_lakhs,
    grantUtilizationRatePct: calculateGrantUtilizationRate(),
    totalRuralBeneficiaries: calculateRuralBeneficiariesTotal(),
    profile: { ...profileStore },
    villages: [...villagesStore],
    surveys: [...surveysStore],
    projects: [...projectsStore],
    grants: [...grantsStore],
  };
}
