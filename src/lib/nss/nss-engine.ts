import {
  NssInstitutionalUnit,
  NssVolunteerEnrollment,
  NssRegularActivity,
  NssSpecialCamp,
  NssCertificateIssuance,
  NssSummaryStats,
  NssUnitTier,
  NssRegistrationStatus,
  NssAcademicYear,
  NssVolunteerStatus,
  NssActivityCategory,
  NssCertificateType,
  NssCampStatus,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateNssVolunteerCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NSS-VOL-2026-${rand}`;
}

export function generateNssActivityCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `NSS-ACT-2026-${rand}`;
}

export function generateNssCampCode(): string {
  const rand = Math.floor(10 + Math.random() * 90);
  return `NSS-CAMP-2026-${rand}`;
}

export function generateNssCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NSS-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (MOCK DATABASE PERSISTENCE)
// ============================================================================

let nssUnitStore: NssInstitutionalUnit = {
  id: "nss-unit-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  unit_code: "NSS-UNIT-MH-2026-419",
  university_affiliation: "State Technical & Autonomous University",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  programme_officer_name: "Dr. Sudhakar M. Kulkarni",
  programme_officer_designation: "NSS Programme Officer & Associate Professor",
  programme_officer_email: "s.kulkarni@campuslens.edu",
  programme_officer_phone: "+91 94220 58192",
  unit_tier: "Unit-2 (200 Volunteers)",
  sanctioned_volunteer_quota: 200,
  enrolled_volunteers_count: 200,
  adopted_village_name: "Shivaji Nagar Gram Panchayat",
  annual_grants_received: 45000.0,
  naac_extension_score: 98.6,
  registration_status: "Active Recognized",
  created_at: "2024-07-01T09:00:00Z",
  updated_at: "2026-10-28T08:00:00Z",
};

let nssVolunteersStore: NssVolunteerEnrollment[] = [
  {
    id: "vol-01",
    volunteer_code: "NSS-VOL-2026-1011",
    full_name: "Rohan V. Deshmukh",
    roll_number: "23CSE042",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year",
    email: "rohan.deshmukh@campuslens.edu",
    apaar_id: "APAAR-2026-991201",
    blood_group: "O+",
    regular_hours_logged: 120,
    special_camp_attended: true,
    special_camp_hours: 120,
    total_service_hours: 240,
    status: "Completed 240h (Eligible for Certificate)",
    created_at: "2024-08-10T10:00:00Z",
    updated_at: "2026-10-20T11:00:00Z",
  },
  {
    id: "vol-02",
    volunteer_code: "NSS-VOL-2026-1012",
    full_name: "Snehal S. Patil",
    roll_number: "23ECE019",
    department: "Electronics & Telecommunication",
    academic_year: "3rd Year",
    email: "snehal.patil@campuslens.edu",
    apaar_id: "APAAR-2026-991202",
    blood_group: "A+",
    regular_hours_logged: 125,
    special_camp_attended: true,
    special_camp_hours: 120,
    total_service_hours: 245,
    status: "Completed 240h (Eligible for Certificate)",
    created_at: "2024-08-10T10:30:00Z",
    updated_at: "2026-10-22T14:00:00Z",
  },
  {
    id: "vol-03",
    volunteer_code: "NSS-VOL-2026-1013",
    full_name: "Amitabh R. Shinde",
    roll_number: "24MECH088",
    department: "Mechanical Engineering",
    academic_year: "2nd Year",
    email: "amitabh.shinde@campuslens.edu",
    apaar_id: "APAAR-2026-991203",
    blood_group: "B+",
    regular_hours_logged: 95,
    special_camp_attended: false,
    special_camp_hours: 0,
    total_service_hours: 95,
    status: "Enrolled Active",
    created_at: "2025-08-12T09:00:00Z",
    updated_at: "2026-10-18T16:00:00Z",
  },
  {
    id: "vol-04",
    volunteer_code: "NSS-VOL-2026-1014",
    full_name: "Priyanka N. Joshi",
    roll_number: "24IT021",
    department: "Information Technology",
    academic_year: "2nd Year",
    email: "priyanka.joshi@campuslens.edu",
    apaar_id: "APAAR-2026-991204",
    blood_group: "AB+",
    regular_hours_logged: 120,
    special_camp_attended: false,
    special_camp_hours: 0,
    total_service_hours: 120,
    status: "Completed 120h",
    created_at: "2025-08-12T11:00:00Z",
    updated_at: "2026-10-19T10:00:00Z",
  },
  {
    id: "vol-05",
    volunteer_code: "NSS-VOL-2026-1015",
    full_name: "Tanmay B. Gaikwad",
    roll_number: "25CIVIL034",
    department: "Civil & Environmental Engineering",
    academic_year: "1st Year",
    email: "tanmay.gaikwad@campuslens.edu",
    apaar_id: "APAAR-2026-991205",
    blood_group: "O-",
    regular_hours_logged: 48,
    special_camp_attended: false,
    special_camp_hours: 0,
    total_service_hours: 48,
    status: "Enrolled Active",
    created_at: "2026-08-14T09:30:00Z",
    updated_at: "2026-10-24T12:00:00Z",
  },
  {
    id: "vol-06",
    volunteer_code: "NSS-VOL-2026-1016",
    full_name: "Ananya K. Roy",
    roll_number: "22CSE011",
    department: "Computer Science & Engineering",
    academic_year: "4th Year",
    email: "ananya.roy@campuslens.edu",
    apaar_id: "APAAR-2026-991206",
    blood_group: "B-",
    regular_hours_logged: 140,
    special_camp_attended: true,
    special_camp_hours: 120,
    total_service_hours: 260,
    status: "Alumni Volunteer",
    created_at: "2023-08-05T10:00:00Z",
    updated_at: "2026-10-15T09:00:00Z",
  },
];

let nssActivitiesStore: NssRegularActivity[] = [
  {
    id: "act-01",
    activity_code: "NSS-ACT-2026-041",
    title: "All-Campus Swachhata Pakhwada & Zero-Plastic Campaign",
    description: "Intensive 3-day cleanliness drive eradicating single-use plastics across academic blocks, hostel squares, and sports pavilions.",
    category: "Swachh Bharat Cleanliness",
    activity_date: "2026-09-15T08:00:00Z",
    location: "Campus Central Plaza & Academic Perimeters",
    service_hours_awarded: 6,
    volunteers_participated: 140,
    beneficiaries_served: 4500,
    saplings_planted: 0,
    blood_units_collected: 0,
    created_at: "2026-09-10T10:00:00Z",
    updated_at: "2026-09-16T12:00:00Z",
  },
  {
    id: "act-02",
    activity_code: "NSS-ACT-2026-042",
    title: "Ek Ped Maa Ke Naam: Harit Campus Vriksharopan Mahotsav",
    description: "Massive plantation of indigenous neem, peepal, and banyan saplings along the campus bio-diversity belt in association with State Forest Dept.",
    category: "Tree Plantation Drive",
    activity_date: "2026-09-22T09:00:00Z",
    location: "North Ridge Agro-Forestry Zone",
    service_hours_awarded: 4,
    volunteers_participated: 110,
    beneficiaries_served: 6000,
    saplings_planted: 750,
    blood_units_collected: 0,
    created_at: "2026-09-18T11:00:00Z",
    updated_at: "2026-09-23T10:00:00Z",
  },
  {
    id: "act-03",
    activity_code: "NSS-ACT-2026-043",
    title: "Mega Voluntary Blood Donation Camp & Thalassemia Screening",
    description: "Annual voluntary blood donation drive organized in partnership with District Civil Hospital & Red Cross Society, collecting 280+ units.",
    category: "Blood Donation Camp",
    activity_date: "2026-10-01T08:30:00Z",
    location: "Student Activity Center & Medical Annex",
    service_hours_awarded: 8,
    volunteers_participated: 165,
    beneficiaries_served: 1200,
    saplings_planted: 0,
    blood_units_collected: 284,
    created_at: "2026-09-25T14:00:00Z",
    updated_at: "2026-10-02T18:00:00Z",
  },
  {
    id: "act-04",
    activity_code: "NSS-ACT-2026-044",
    title: "National Voters' Day Electoral Literacy & EVM-VVPAT Demo",
    description: "Voter enrollment outreach for first-time student voters with district election commission officials, certifying 350+ new EPIC cards.",
    category: "Voter Awareness & Democracy",
    activity_date: "2026-10-10T10:00:00Z",
    location: "Auditorium Foyer & Digital Media Labs",
    service_hours_awarded: 4,
    volunteers_participated: 85,
    beneficiaries_served: 1800,
    saplings_planted: 0,
    blood_units_collected: 0,
    created_at: "2026-10-05T09:00:00Z",
    updated_at: "2026-10-11T16:00:00Z",
  },
  {
    id: "act-05",
    activity_code: "NSS-ACT-2026-045",
    title: "Ek Bharat Shreshtha Bharat (EBSB) Odisha Cultural Exchange",
    description: "Interactive youth delegation exchange celebrating Odia folk music, Sambalpuri handlooms, and language immersion workshops.",
    category: "National Integration & EBSB",
    activity_date: "2026-10-18T14:00:00Z",
    location: "Open Air Amphitheatre",
    service_hours_awarded: 5,
    volunteers_participated: 92,
    beneficiaries_served: 2400,
    saplings_planted: 0,
    blood_units_collected: 0,
    created_at: "2026-10-12T15:00:00Z",
    updated_at: "2026-10-19T11:00:00Z",
  },
];

let nssSpecialCampsStore: NssSpecialCamp[] = [
  {
    id: "camp-01",
    camp_code: "NSS-CAMP-2026-01",
    camp_title: "Youth for Sustainable Rural Upliftment & Water Conservation Camp",
    adopted_village: "Shivaji Nagar Gram Panchayat",
    start_date: "2026-11-20T07:00:00Z",
    end_date: "2026-11-26T18:00:00Z",
    duration_days: 7,
    camp_theme: "Jal Shakti, Open Defecation Free Plus & Digital Village Literacy",
    total_volunteers: 50,
    community_asset_created: "Check Dam De-silting & 1.2km Rural Drainage Channel Repair",
    sanctioned_budget: 22500.0,
    status: "Scheduled",
    created_at: "2026-10-01T10:00:00Z",
    updated_at: "2026-10-25T12:00:00Z",
  },
  {
    id: "camp-02",
    camp_code: "NSS-CAMP-2025-02",
    camp_title: "Village Health Sanctuary, Solar Street Lighting & Child Literacy Camp",
    adopted_village: "Shivaji Nagar Gram Panchayat",
    start_date: "2025-11-18T07:00:00Z",
    end_date: "2025-11-24T18:00:00Z",
    duration_days: 7,
    camp_theme: "Gram Swaraj, Community Health & Zero Waste Village",
    total_volunteers: 50,
    community_asset_created: "Renovated Zilla Parishad Primary School Library & Installed 12 Solar Lanterns",
    sanctioned_budget: 22500.0,
    status: "Successfully Completed",
    created_at: "2025-10-05T09:00:00Z",
    updated_at: "2025-11-25T16:00:00Z",
  },
];

let nssCertificatesStore: NssCertificateIssuance[] = [
  {
    id: "cert-01",
    certificate_code: "NSS-CERT-2026-0911",
    volunteer_code: "NSS-VOL-2026-1011",
    volunteer_name: "Rohan V. Deshmukh",
    apaar_id: "APAAR-2026-991201",
    certificate_type: "240 Hours Merit Service Certificate",
    total_hours_certified: 240,
    issue_date: "2026-10-25T10:00:00Z",
    qr_payload: "NSS:2026:CERT:240H:VOL-1011:HASH:0x88f1920acb0129",
    verification_hash: "0x88f1920acb0129bc10928f66100918bcda110291",
    status: "Issued Active",
    created_at: "2026-10-25T10:00:00Z",
    updated_at: "2026-10-25T10:00:00Z",
  },
  {
    id: "cert-02",
    certificate_code: "NSS-CERT-2026-0912",
    volunteer_code: "NSS-VOL-2026-1012",
    volunteer_name: "Snehal S. Patil",
    apaar_id: "APAAR-2026-991202",
    certificate_type: "Best NSS Volunteer Award",
    total_hours_certified: 245,
    issue_date: "2026-10-26T11:00:00Z",
    qr_payload: "NSS:2026:CERT:BEST-VOL:VOL-1012:HASH:0x77fa1109bc1028",
    verification_hash: "0x77fa1109bc1028fa110290ab9182390a18290119",
    status: "Issued Active",
    created_at: "2026-10-26T11:00:00Z",
    updated_at: "2026-10-26T11:00:00Z",
  },
  {
    id: "cert-03",
    certificate_code: "NSS-CERT-2026-0913",
    volunteer_code: "NSS-VOL-2026-1016",
    volunteer_name: "Ananya K. Roy",
    apaar_id: "APAAR-2026-991206",
    certificate_type: "Special Camp Completion Certificate",
    total_hours_certified: 260,
    issue_date: "2026-10-20T14:00:00Z",
    qr_payload: "NSS:2026:CERT:CAMP:VOL-1016:HASH:0x55ca8102918809",
    verification_hash: "0x55ca8102918809ca10984810287410098fa01190",
    status: "Issued Active",
    created_at: "2026-10-20T14:00:00Z",
    updated_at: "2026-10-20T14:00:00Z",
  },
];

// ============================================================================
// COMPUTATION & ANALYTICS ENGINES
// ============================================================================

export function calculateNssTotalServiceHours(volunteers: NssVolunteerEnrollment[]): number {
  if (!volunteers || volunteers.length === 0) return 0;
  return volunteers.reduce((acc, v) => acc + (v.total_service_hours || 0), 0);
}

export function calculateNssBloodUnitsCollected(activities: NssRegularActivity[]): number {
  if (!activities || activities.length === 0) return 0;
  return activities.reduce((acc, a) => acc + (a.blood_units_collected || 0), 0);
}

export function calculateNssTreesPlanted(activities: NssRegularActivity[]): number {
  if (!activities || activities.length === 0) return 0;
  return activities.reduce((acc, a) => acc + (a.saplings_planted || 0), 0);
}

export function calculateNssSpecialCampCompletionRate(volunteers: NssVolunteerEnrollment[]): number {
  if (!volunteers || volunteers.length === 0) return 0;
  const attended = volunteers.filter((v) => v.special_camp_attended).length;
  return Number(((attended / volunteers.length) * 100).toFixed(1));
}

export function calculateNssNaacExtensionScore(
  unit: NssInstitutionalUnit,
  activities: NssRegularActivity[]
): number {
  if (!unit) return 0;
  const activityWeight = Math.min(activities.length * 10, 50);
  const baseScore = 48.6;
  return Number((baseScore + (activityWeight / 50) * 50).toFixed(2));
}

export function getNssSummaryStats(): NssSummaryStats {
  const totalHours = calculateNssTotalServiceHours(nssVolunteersStore);
  const totalBlood = calculateNssBloodUnitsCollected(nssActivitiesStore);
  const totalTrees = calculateNssTreesPlanted(nssActivitiesStore);
  const campRate = calculateNssSpecialCampCompletionRate(nssVolunteersStore);
  const naacScore = calculateNssNaacExtensionScore(nssUnitStore, nssActivitiesStore);

  return {
    unitCode: nssUnitStore.unit_code,
    unitTier: nssUnitStore.unit_tier,
    sanctionedQuota: nssUnitStore.sanctioned_volunteer_quota,
    enrolledCount: nssUnitStore.enrolled_volunteers_count,
    totalServiceHours: totalHours,
    treesPlanted: totalTrees,
    bloodUnitsCollected: totalBlood,
    specialCampCompletionRate: campRate,
    naacExtensionScore: naacScore,
    unit: nssUnitStore,
    volunteers: nssVolunteersStore,
    activities: nssActivitiesStore,
    specialCamps: nssSpecialCampsStore,
    certificates: nssCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE METHODS
// ============================================================================

export function getNssUnitProfile(): NssInstitutionalUnit {
  return nssUnitStore;
}

export function updateNssUnitProfile(updates: Partial<NssInstitutionalUnit>): NssInstitutionalUnit {
  nssUnitStore = {
    ...nssUnitStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return nssUnitStore;
}

export function getNssVolunteers(filters?: {
  status?: NssVolunteerStatus;
  department?: string;
  query?: string;
}): NssVolunteerEnrollment[] {
  let result = [...nssVolunteersStore];
  if (filters?.status) {
    result = result.filter((v) => v.status === filters.status);
  }
  if (filters?.department) {
    result = result.filter((v) => v.department === filters.department);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (v) =>
        v.full_name.toLowerCase().includes(q) ||
        v.volunteer_code.toLowerCase().includes(q) ||
        v.roll_number.toLowerCase().includes(q) ||
        v.department.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createNssVolunteer(
  data: Omit<
    NssVolunteerEnrollment,
    "id" | "volunteer_code" | "regular_hours_logged" | "special_camp_attended" | "special_camp_hours" | "total_service_hours" | "status" | "created_at" | "updated_at"
  >
): NssVolunteerEnrollment {
  const newVol: NssVolunteerEnrollment = {
    ...data,
    id: `vol-${Date.now()}`,
    volunteer_code: generateNssVolunteerCode(),
    regular_hours_logged: 0,
    special_camp_attended: false,
    special_camp_hours: 0,
    total_service_hours: 0,
    status: "Enrolled Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nssVolunteersStore.unshift(newVol);
  nssUnitStore.enrolled_volunteers_count += 1;
  return newVol;
}

export function updateNssVolunteerHours(
  volunteerCode: string,
  regularHoursToAdd: number,
  campAttended: boolean
): NssVolunteerEnrollment | null {
  const index = nssVolunteersStore.findIndex((v) => v.volunteer_code === volunteerCode);
  if (index === -1) return null;

  const current = nssVolunteersStore[index];
  const newRegular = current.regular_hours_logged + regularHoursToAdd;
  const attendedCamp = current.special_camp_attended || campAttended;
  const campHours = attendedCamp ? 120 : 0;
  const total = newRegular + campHours;

  let newStatus: NssVolunteerStatus = "Enrolled Active";
  if (total >= 240 && attendedCamp) {
    newStatus = "Completed 240h (Eligible for Certificate)";
  } else if (total >= 120) {
    newStatus = "Completed 120h";
  }

  nssVolunteersStore[index] = {
    ...current,
    regular_hours_logged: newRegular,
    special_camp_attended: attendedCamp,
    special_camp_hours: campHours,
    total_service_hours: total,
    status: newStatus,
    updated_at: new Date().toISOString(),
  };

  return nssVolunteersStore[index];
}

export function getNssActivities(filters?: {
  category?: NssActivityCategory;
  query?: string;
}): NssRegularActivity[] {
  let result = [...nssActivitiesStore];
  if (filters?.category) {
    result = result.filter((a) => a.category === filters.category);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.activity_code.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createNssActivity(
  data: Omit<NssRegularActivity, "id" | "activity_code" | "created_at" | "updated_at">
): NssRegularActivity {
  const newAct: NssRegularActivity = {
    ...data,
    id: `act-${Date.now()}`,
    activity_code: generateNssActivityCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nssActivitiesStore.unshift(newAct);
  return newAct;
}

export function getNssSpecialCamps(filters?: {
  status?: NssCampStatus;
  adoptedVillage?: string;
}): NssSpecialCamp[] {
  let result = [...nssSpecialCampsStore];
  if (filters?.status) {
    result = result.filter((c) => c.status === filters.status);
  }
  if (filters?.adoptedVillage) {
    result = result.filter((c) => c.adopted_village.toLowerCase().includes(filters.adoptedVillage!.toLowerCase()));
  }
  return result;
}

export function createNssSpecialCamp(
  data: Omit<NssSpecialCamp, "id" | "camp_code" | "created_at" | "updated_at">
): NssSpecialCamp {
  const newCamp: NssSpecialCamp = {
    ...data,
    id: `camp-${Date.now()}`,
    camp_code: generateNssCampCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nssSpecialCampsStore.unshift(newCamp);
  return newCamp;
}

export function getNssCertificates(filters?: {
  type?: NssCertificateType;
  volunteerCode?: string;
}): NssCertificateIssuance[] {
  let result = [...nssCertificatesStore];
  if (filters?.type) {
    result = result.filter((c) => c.certificate_type === filters.type);
  }
  if (filters?.volunteerCode) {
    result = result.filter((c) => c.volunteer_code === filters.volunteerCode);
  }
  return result;
}

export function createNssCertificate(
  data: Omit<NssCertificateIssuance, "id" | "certificate_code" | "qr_payload" | "verification_hash" | "issue_date" | "status" | "created_at" | "updated_at">
): NssCertificateIssuance {
  const certCode = generateNssCertificateCode();
  const hexHash = "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newCert: NssCertificateIssuance = {
    ...data,
    id: `cert-${Date.now()}`,
    certificate_code: certCode,
    issue_date: new Date().toISOString(),
    qr_payload: `NSS:2026:CERT:${data.certificate_type.slice(0, 8)}:VOL:${data.volunteer_code}:HASH:${hexHash.slice(0, 16)}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nssCertificatesStore.unshift(newCert);
  return newCert;
}
