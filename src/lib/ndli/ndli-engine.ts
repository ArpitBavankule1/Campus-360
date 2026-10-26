import {
  NdliInstitutionalClub,
  NdliMemberRegistration,
  NdliDigitalResource,
  NdliClubEvent,
  NdliCertificateIssuance,
  NdliSummaryStats,
  NdliClubTier,
  NdliMemberRole,
  NdliRegistrationStatus,
  NdliResourceType,
  NdliDiscipline,
  NdliEventCategory,
  NdliCertificateType,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateNdliMemberCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NDLI-MEM-2026-${rand}`;
}

export function generateNdliResourceCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NDLI-RES-2026-${rand}`;
}

export function generateNdliEventCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NDLI-EVT-2026-${rand}`;
}

export function generateNdliCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CL-NDLI-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (MOCK DATABASE PERSISTENCE)
// ============================================================================

let clubProfileStore: NdliInstitutionalClub = {
  id: "ndli-club-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  club_code: "NDLI-CLUB-MH-2026-0842",
  institution_name: "Metropolitan Institute of Technology & Autonomous Research",
  passkey: "NDLI-MITR-SEC-9842",
  registration_date: "2024-08-15T09:00:00Z",
  patron_name: "Dr. Arvind K. Deshmukh",
  patron_designation: "Director & Principal Patron",
  president_name: "Prof. Sunita R. Joshi",
  president_designation: "Chief University Librarian & Professor",
  secretary_name: "Dr. Manish G. Shinde",
  secretary_designation: "Assistant Librarian & Secretary",
  executive_members_count: 12,
  club_tier: "Diamond",
  naac_criterion_score: 98.4,
  annual_reading_hours: 18450.5,
  total_active_patrons: 4210,
  created_at: "2024-08-15T09:00:00Z",
  updated_at: "2026-10-26T12:00:00Z",
};

let membersStore: NdliMemberRegistration[] = [
  {
    id: "mem-01",
    member_code: "NDLI-MEM-2026-1021",
    user_id: "usr-student-01",
    full_name: "Aarav Sharma",
    email: "aarav.sharma@campuslens.edu",
    member_role: "Executive Member",
    department: "Computer Science & Engineering",
    ndli_user_id: "NDLI-IN-2026-881920",
    registration_status: "Verified Active",
    reading_hours: 142.5,
    downloads_count: 68,
    club_events_attended: 8,
    registered_at: "2024-09-01T10:00:00Z",
    last_synced_at: "2026-10-25T14:30:00Z",
  },
  {
    id: "mem-02",
    member_code: "NDLI-MEM-2026-1022",
    user_id: "usr-faculty-01",
    full_name: "Dr. Meenakshi Sundaram",
    email: "m.sundaram@campuslens.edu",
    member_role: "Faculty",
    department: "Electrical & Electronics",
    ndli_user_id: "NDLI-IN-2026-881921",
    registration_status: "Verified Active",
    reading_hours: 215.0,
    downloads_count: 114,
    club_events_attended: 12,
    registered_at: "2024-08-20T11:00:00Z",
    last_synced_at: "2026-10-26T08:15:00Z",
  },
  {
    id: "mem-03",
    member_code: "NDLI-MEM-2026-1023",
    user_id: "usr-scholar-01",
    full_name: "Ananya Iyer",
    email: "ananya.iyer@campuslens.edu",
    member_role: "Research Scholar",
    department: "Biotechnology & Health",
    ndli_user_id: "NDLI-IN-2026-881922",
    registration_status: "Verified Active",
    reading_hours: 310.8,
    downloads_count: 185,
    club_events_attended: 10,
    registered_at: "2024-09-10T09:30:00Z",
    last_synced_at: "2026-10-26T09:45:00Z",
  },
  {
    id: "mem-04",
    member_code: "NDLI-MEM-2026-1024",
    user_id: "usr-student-02",
    full_name: "Rohan V. Kulkarni",
    email: "rohan.kulkarni@campuslens.edu",
    member_role: "Student",
    department: "Mechanical Engineering",
    ndli_user_id: "NDLI-IN-2026-881923",
    registration_status: "Verified Active",
    reading_hours: 88.0,
    downloads_count: 42,
    club_events_attended: 5,
    registered_at: "2025-01-15T14:00:00Z",
    last_synced_at: "2026-10-24T16:00:00Z",
  },
  {
    id: "mem-05",
    member_code: "NDLI-MEM-2026-1025",
    user_id: "usr-student-03",
    full_name: "Pooja Patel",
    email: "pooja.patel@campuslens.edu",
    member_role: "Student",
    department: "Management & Commerce",
    ndli_user_id: "NDLI-IN-2026-881924",
    registration_status: "Pending Sync",
    reading_hours: 12.0,
    downloads_count: 6,
    club_events_attended: 1,
    registered_at: "2026-10-24T11:20:00Z",
    last_synced_at: "2026-10-24T11:20:00Z",
  },
  {
    id: "mem-06",
    member_code: "NDLI-MEM-2026-1026",
    user_id: "usr-alumni-01",
    full_name: "Vikram Malhotra",
    email: "vikram.m@alumni.campuslens.edu",
    member_role: "Alumni",
    department: "Computer Science & Engineering",
    ndli_user_id: "NDLI-IN-2026-881925",
    registration_status: "Verified Active",
    reading_hours: 74.2,
    downloads_count: 29,
    club_events_attended: 4,
    registered_at: "2024-11-05T12:00:00Z",
    last_synced_at: "2026-10-22T10:00:00Z",
  },
];

let resourcesStore: NdliDigitalResource[] = [
  {
    id: "res-01",
    resource_code: "NDLI-RES-2026-2001",
    title: "Distributed Systems & Cloud Infrastructure: Architectural Patterns",
    author: "Prof. Andrew S. Tanenbaum & Dr. Maarten van Steen",
    resource_type: "Textbook",
    discipline: "Computer Science & Engineering",
    source_repository: "NDLI Central IIT-Kharagpur / Open Educational Resources",
    access_url: "https://ndl.iitkgp.ac.in/document/CS_DIST_SYS_2026",
    language: "English",
    is_open_access: true,
    downloads_count: 1420,
    curated_by: "Central Library Information Committee",
    created_at: "2024-09-01T08:00:00Z",
  },
  {
    id: "res-02",
    resource_code: "NDLI-RES-2026-2002",
    title: "Deep Reinforcement Learning for Autonomous Drone Navigation",
    author: "Dr. Rajesh K. Varma et al.",
    resource_type: "Research Article",
    discipline: "Electrical & Electronics",
    source_repository: "IEEE Xplore via NDLI Consortium Access",
    access_url: "https://ndl.iitkgp.ac.in/document/IEEE_DRL_DRONE_2026",
    language: "English",
    is_open_access: true,
    downloads_count: 980,
    curated_by: "Department of EEE & Robotics Club",
    created_at: "2024-10-12T10:30:00Z",
  },
  {
    id: "res-03",
    resource_code: "NDLI-RES-2026-2003",
    title: "CRISPR-Cas9 Base Editing Therapeutics: Preclinical Models",
    author: "Dr. Ananya Iyer",
    resource_type: "Thesis & Dissertation",
    discipline: "Biotechnology & Health",
    source_repository: "Shodhganga / NDLI National Theses Portal",
    access_url: "https://ndl.iitkgp.ac.in/document/SHODH_BIOTECH_2026_09",
    language: "English",
    is_open_access: true,
    downloads_count: 650,
    curated_by: "Postgraduate Doctoral Defense Committee",
    created_at: "2025-02-18T14:00:00Z",
  },
  {
    id: "res-04",
    resource_code: "NDLI-RES-2026-2004",
    title: "Virtual Micro-Grid Power Electronics Simulation Suite",
    author: "IIT Delhi Virtual Labs Initiative",
    resource_type: "Simulated Experiment",
    discipline: "Electrical & Electronics",
    source_repository: "Virtual Labs MHRD / NDLI Simulation Portal",
    access_url: "https://ndl.iitkgp.ac.in/document/VIRT_LAB_GRID_2026",
    language: "English",
    is_open_access: true,
    downloads_count: 1120,
    curated_by: "Smart Energy Research Center",
    created_at: "2025-04-05T09:15:00Z",
  },
  {
    id: "res-05",
    resource_code: "NDLI-RES-2026-2005",
    title: "Foundations of Ancient Indian Mathematics: Aryabhatiya Commentary",
    author: "Prof. K. Ramasubramanian (IIT Bombay)",
    resource_type: "Historical Manuscript",
    discipline: "Humanities & Social Sciences",
    source_repository: "National Mission for Manuscripts / NDLI Heritage Portal",
    access_url: "https://ndl.iitkgp.ac.in/document/MANUSCRIPT_ARYA_MATH",
    language: "Sanskrit with English Commentary",
    is_open_access: true,
    downloads_count: 480,
    curated_by: "Indian Knowledge Systems (IKS) Study Circle",
    created_at: "2025-06-20T11:00:00Z",
  },
  {
    id: "res-06",
    resource_code: "NDLI-RES-2026-2006",
    title: "FinTech Regulations & Global Digital Currency Architectures",
    author: "Dr. Arvind Subramanian & Prof. Radhika Sen",
    resource_type: "Audio/Video Lecture",
    discipline: "Management & Commerce",
    source_repository: "NPTEL MoE / NDLI Video Repository",
    access_url: "https://ndl.iitkgp.ac.in/document/FINTECH_CENTRAL_BANK_DIG",
    language: "English",
    is_open_access: true,
    downloads_count: 890,
    curated_by: "Faculty of Management Studies",
    created_at: "2025-08-14T15:20:00Z",
  },
];

let eventsStore: NdliClubEvent[] = [
  {
    id: "evt-01",
    event_code: "NDLI-EVT-2026-3001",
    title: "National Digital Reading Month Challenge 2026",
    event_category: "Reading Challenge",
    description: "30-day campus reading sprint across peer-reviewed monographs, STEM textbooks, and open access papers with verified reading hours logging.",
    event_date: "2026-03-01T09:00:00Z",
    venue: "Hybrid / Central Digital Reading Hall & NDLI Portal",
    registered_participants: 620,
    max_capacity: 1000,
    national_rank: 4,
    status: "Completed",
    created_at: "2026-02-15T10:00:00Z",
  },
  {
    id: "evt-02",
    event_code: "NDLI-EVT-2026-3002",
    title: "All-India Knowledge Master Inter-Collegiate Quiz",
    event_category: "National Quiz",
    description: "National algorithmic, historical, and scientific trivia championship hosted simultaneously across 1,200+ NDLI Institutional Clubs.",
    event_date: "2026-05-18T14:00:00Z",
    venue: "Auditorium Main Stage & Virtual Testing Engine",
    registered_participants: 340,
    max_capacity: 500,
    national_rank: 2,
    status: "Completed",
    created_at: "2026-04-20T11:00:00Z",
  },
  {
    id: "evt-03",
    event_code: "NDLI-EVT-2026-3003",
    title: "Research Ethics & Systematic Literature Review Workshop",
    event_category: "Research Methodology Workshop",
    description: "Interactive session by IIT Kharagpur NDLI trainers on querying Shodhganga, IEEE, and Springer repositories for scoping reviews.",
    event_date: "2026-11-15T10:00:00Z",
    venue: "Central Seminar Hall 2 & WebEx Livestream",
    registered_participants: 280,
    max_capacity: 400,
    national_rank: 1,
    status: "Upcoming",
    created_at: "2026-10-15T09:00:00Z",
  },
  {
    id: "evt-04",
    event_code: "NDLI-EVT-2026-3004",
    title: "National Book Review Hackathon: Scientific Classics",
    event_category: "Book Review Hackathon",
    description: "48-hour student sprint submitting critical literature reviews on classic texts from Turing, Feynman, and Ramanujan for NDLI publication.",
    event_date: "2026-11-28T09:00:00Z",
    venue: "Digital Commons & Makerspace Hub",
    registered_participants: 195,
    max_capacity: 300,
    status: "Upcoming",
    created_at: "2026-10-20T14:30:00Z",
  },
];

let certificatesStore: NdliCertificateIssuance[] = [
  {
    id: "cert-01",
    certificate_code: "CL-NDLI-CERT-2026-9011",
    recipient_name: "Aarav Sharma",
    ndli_user_id: "NDLI-IN-2026-881920",
    certificate_type: "National Reading Champion",
    event_title: "National Digital Reading Month Challenge 2026",
    issued_on: "2026-04-02T10:00:00Z",
    verification_hash: "0x89abf43e120d8847ac2b6388e2c0119f4a",
    qr_payload: "NDLI:VERIFY:CERT:CL-NDLI-CERT-2026-9011:HASH:0x89abf43e120d8847",
    is_revoked: false,
    created_at: "2026-04-02T10:00:00Z",
  },
  {
    id: "cert-02",
    certificate_code: "CL-NDLI-CERT-2026-9012",
    recipient_name: "Ananya Iyer",
    ndli_user_id: "NDLI-IN-2026-881922",
    certificate_type: "Knowledge Master Quiz",
    event_title: "All-India Knowledge Master Inter-Collegiate Quiz",
    issued_on: "2026-05-20T16:30:00Z",
    verification_hash: "0x34ccf928e19d7142bd1a7299b4d3027e1f",
    qr_payload: "NDLI:VERIFY:CERT:CL-NDLI-CERT-2026-9012:HASH:0x34ccf928e19d7142",
    is_revoked: false,
    created_at: "2026-05-20T16:30:00Z",
  },
  {
    id: "cert-03",
    certificate_code: "CL-NDLI-CERT-2026-9013",
    recipient_name: "Dr. Meenakshi Sundaram",
    ndli_user_id: "NDLI-IN-2026-881921",
    certificate_type: "NDLI Club Executive Citation",
    event_title: "Annual Institutional Club Patron Leadership",
    issued_on: "2026-06-15T11:00:00Z",
    verification_hash: "0x77eeaa55bc321499ff304192bb821034c5",
    qr_payload: "NDLI:VERIFY:CERT:CL-NDLI-CERT-2026-9013:HASH:0x77eeaa55bc321499",
    is_revoked: false,
    created_at: "2026-06-15T11:00:00Z",
  },
  {
    id: "cert-04",
    certificate_code: "CL-NDLI-CERT-2026-9014",
    recipient_name: "Rohan V. Kulkarni",
    ndli_user_id: "NDLI-IN-2026-881923",
    certificate_type: "Book Review Distinction",
    event_title: "National Digital Reading Month Challenge 2026",
    issued_on: "2026-04-05T12:00:00Z",
    verification_hash: "0x12bb9988fc440188ea672911aa430294da",
    qr_payload: "NDLI:VERIFY:CERT:CL-NDLI-CERT-2026-9014:HASH:0x12bb9988fc440188",
    is_revoked: false,
    created_at: "2026-04-05T12:00:00Z",
  },
  {
    id: "cert-05",
    certificate_code: "CL-NDLI-CERT-2026-9015",
    recipient_name: "Vikram Malhotra",
    ndli_user_id: "NDLI-IN-2026-881925",
    certificate_type: "Webinar Participation",
    event_title: "National Digital Reading Month Challenge 2026",
    issued_on: "2026-04-02T10:00:00Z",
    verification_hash: "0x99ffee4422bb1188dc445588cc221199aa",
    qr_payload: "NDLI:VERIFY:CERT:CL-NDLI-CERT-2026-9015:HASH:0x99ffee4422bb1188",
    is_revoked: false,
    created_at: "2026-04-02T10:00:00Z",
  },
];

// ============================================================================
// ANALYTICS & COMPUTATION ENGINES
// ============================================================================

export function calculateNdliActiveMembershipRate(members: NdliMemberRegistration[]): number {
  if (!members || members.length === 0) return 0;
  const activeCount = members.filter((m) => m.registration_status === "Verified Active").length;
  return Number(((activeCount / members.length) * 100).toFixed(1));
}

export function calculateNdliReadingHoursTotal(members: NdliMemberRegistration[]): number {
  if (!members || members.length === 0) return 0;
  return Number(members.reduce((acc, m) => acc + (m.reading_hours || 0), 0).toFixed(1));
}

export function calculateNdliEventParticipationCount(events: NdliClubEvent[]): number {
  if (!events || events.length === 0) return 0;
  return events.reduce((acc, e) => acc + (e.registered_participants || 0), 0);
}

export function calculateNdliNaacComplianceScore(
  club: NdliInstitutionalClub,
  members: NdliMemberRegistration[],
  events: NdliClubEvent[]
): number {
  let score = 70; // baseline for active registration
  if (club.club_tier === "Diamond") score += 15;
  else if (club.club_tier === "Gold") score += 10;
  else if (club.club_tier === "Silver") score += 5;

  const activeRate = calculateNdliActiveMembershipRate(members);
  if (activeRate >= 80) score += 10;
  else if (activeRate >= 60) score += 5;

  if (events.length >= 3) score += 5;
  return Math.min(100, Math.max(0, Number(score.toFixed(1))));
}

export function getNdliSummaryStats(): NdliSummaryStats {
  const activeMembers = membersStore.filter((m) => m.registration_status === "Verified Active");
  const totalHours = calculateNdliReadingHoursTotal(membersStore);
  const totalDownloads = resourcesStore.reduce((acc, r) => acc + (r.downloads_count || 0), 0);
  const completedEvents = eventsStore.filter((e) => e.status === "Completed").length;
  const naacScore = calculateNdliNaacComplianceScore(clubProfileStore, membersStore, eventsStore);

  return {
    clubCode: clubProfileStore.club_code,
    clubTier: clubProfileStore.club_tier,
    totalMembers: membersStore.length,
    activePatrons: activeMembers.length,
    totalReadingHours: totalHours,
    totalDownloads: totalDownloads,
    curatedResourcesCount: resourcesStore.length,
    completedEventsCount: completedEvents,
    certificatesIssuedCount: certificatesStore.length,
    naacComplianceScore: naacScore,
    club: clubProfileStore,
    members: membersStore,
    resources: resourcesStore,
    events: eventsStore,
    certificates: certificatesStore,
  };
}

// ============================================================================
// CRUD STORE METHODS
// ============================================================================

export function getNdliClubProfile(): NdliInstitutionalClub {
  return clubProfileStore;
}

export function updateNdliClubProfile(updates: Partial<NdliInstitutionalClub>): NdliInstitutionalClub {
  clubProfileStore = {
    ...clubProfileStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return clubProfileStore;
}

export function getNdliMembers(filters?: {
  role?: NdliMemberRole;
  status?: NdliRegistrationStatus;
  query?: string;
}): NdliMemberRegistration[] {
  let result = [...membersStore];
  if (filters?.role) {
    result = result.filter((m) => m.member_role === filters.role);
  }
  if (filters?.status) {
    result = result.filter((m) => m.registration_status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (m) =>
        m.full_name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.ndli_user_id.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createNdliMember(
  data: Omit<NdliMemberRegistration, "id" | "member_code" | "registered_at" | "last_synced_at">
): NdliMemberRegistration {
  const newMember: NdliMemberRegistration = {
    ...data,
    id: `mem-${Date.now()}`,
    member_code: generateNdliMemberCode(),
    registered_at: new Date().toISOString(),
    last_synced_at: new Date().toISOString(),
  };
  membersStore.unshift(newMember);
  return newMember;
}

export function getNdliResources(filters?: {
  discipline?: NdliDiscipline;
  resource_type?: NdliResourceType;
  query?: string;
}): NdliDigitalResource[] {
  let result = [...resourcesStore];
  if (filters?.discipline) {
    result = result.filter((r) => r.discipline === filters.discipline);
  }
  if (filters?.resource_type) {
    result = result.filter((r) => r.resource_type === filters.resource_type);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q) ||
        r.source_repository.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createNdliResource(
  data: Omit<NdliDigitalResource, "id" | "resource_code" | "created_at">
): NdliDigitalResource {
  const newResource: NdliDigitalResource = {
    ...data,
    id: `res-${Date.now()}`,
    resource_code: generateNdliResourceCode(),
    created_at: new Date().toISOString(),
  };
  resourcesStore.unshift(newResource);
  return newResource;
}

export function getNdliEvents(filters?: {
  category?: NdliEventCategory;
  status?: string;
}): NdliClubEvent[] {
  let result = [...eventsStore];
  if (filters?.category) {
    result = result.filter((e) => e.event_category === filters.category);
  }
  if (filters?.status) {
    result = result.filter((e) => e.status === filters.status);
  }
  return result;
}

export function createNdliEvent(
  data: Omit<NdliClubEvent, "id" | "event_code" | "created_at">
): NdliClubEvent {
  const newEvent: NdliClubEvent = {
    ...data,
    id: `evt-${Date.now()}`,
    event_code: generateNdliEventCode(),
    created_at: new Date().toISOString(),
  };
  eventsStore.unshift(newEvent);
  return newEvent;
}

export function getNdliCertificates(filters?: {
  ndli_user_id?: string;
  type?: NdliCertificateType;
}): NdliCertificateIssuance[] {
  let result = [...certificatesStore];
  if (filters?.ndli_user_id) {
    result = result.filter((c) => c.ndli_user_id === filters.ndli_user_id);
  }
  if (filters?.type) {
    result = result.filter((c) => c.certificate_type === filters.type);
  }
  return result;
}

export function createNdliCertificate(
  data: Omit<NdliCertificateIssuance, "id" | "certificate_code" | "verification_hash" | "qr_payload" | "issued_on">
): NdliCertificateIssuance {
  const certCode = generateNdliCertificateCode();
  const hexHash = "0x" + Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newCert: NdliCertificateIssuance = {
    ...data,
    id: `cert-${Date.now()}`,
    certificate_code: certCode,
    verification_hash: hexHash,
    qr_payload: `NDLI:VERIFY:CERT:${certCode}:HASH:${hexHash.slice(0, 18)}`,
    issued_on: new Date().toISOString(),
    is_revoked: false,
    created_at: new Date().toISOString(),
  };
  certificatesStore.unshift(newCert);
  return newCert;
}
