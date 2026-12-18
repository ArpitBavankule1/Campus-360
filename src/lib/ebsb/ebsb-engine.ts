import {
  EbsbInstitutionalClub,
  EbsbPairStateEvent,
  EbsbYuvaSangamDelegate,
  EbsbBhashaTranslation,
  EbsbUnityCertificate,
  EbsbSummaryStats,
  EbsbPillarCategory,
  EbsbDelegateRole,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateEbsbEventCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `EBSB-EVT-2026-${rand}`;
}

export function generateEbsbDelegateCode(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `YS-DEL-2026-${rand}`;
}

export function generateEbsbBhashaCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `BHASHA-OD-2026-${rand}`;
}

export function generateEbsbCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `EBSB-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let ebsbClubStore: EbsbInstitutionalClub = {
  id: "ebsb-club-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  club_code: "EBSB-CLUB-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  home_state: "Maharashtra",
  paired_state: "Odisha",
  paired_nodal_institute: "NIT Rourkela & Utkal University (Odisha)",
  nodal_coordinator_name: "Dr. Pallavi S. Deshpande",
  nodal_coordinator_email: "ebsb.yuvasangam@campuslens.edu",
  nodal_coordinator_phone: "+91 98234 55109",
  club_tier: "MoE Yuva Sangam Nodal Partner",
  enrolled_delegates_count: 185,
  yuva_sangam_delegations_count: 6,
  total_cultural_events: 24,
  naac_extension_score: 99.1,
  club_status: "Active MoE-EBSB Accredited",
  created_at: "2024-08-01T09:00:00Z",
  updated_at: "2026-12-18T10:00:00Z",
};

let ebsbEventsStore: EbsbPairStateEvent[] = [
  {
    id: "ebsb-evt-01",
    event_code: "EBSB-EVT-2026-3101",
    title: "Utkal Divas & Konark Pattachitra Folk Art Immersion Workshop",
    pillar_category: "Parampara (Cultural Heritage & Arts)",
    paired_state_focus: "Odisha",
    event_date: "2026-11-12T10:00:00Z",
    venue: "Central Amphitheatre & Kala Kendra",
    participants_count: 420,
    language_phrases_taught: 35,
    event_status: "Completed",
    created_at: "2026-11-01T09:00:00Z",
  },
  {
    id: "ebsb-evt-02",
    event_code: "EBSB-EVT-2026-3108",
    title: "Bhasha Sangam: Conversational Odia & Marathi Linguistic Exchange",
    pillar_category: "Prodyogiki (Bhasha Sangam & Innovation)",
    paired_state_focus: "Odisha",
    event_date: "2026-11-26T14:30:00Z",
    venue: "Smart Digital Seminar Hall 2",
    participants_count: 295,
    language_phrases_taught: 100,
    event_status: "Completed",
    created_at: "2026-11-15T10:00:00Z",
  },
  {
    id: "ebsb-evt-03",
    event_code: "EBSB-EVT-2026-3115",
    title: "Yuva Sangam Phase-V: Bhubaneswar-Puri-Rourkela Cultural & Tech Tour",
    pillar_category: "Paryatan (Tourism & Historical Immersion)",
    paired_state_focus: "Odisha",
    event_date: "2026-12-22T06:00:00Z",
    venue: "NIT Rourkela & Konark Heritage Circuit",
    participants_count: 48,
    language_phrases_taught: 60,
    event_status: "Scheduled",
    created_at: "2026-12-01T09:00:00Z",
  },
  {
    id: "ebsb-evt-04",
    event_code: "EBSB-EVT-2026-3122",
    title: "Maharashtra–Odisha Millets Culinary & Handloom Sambalpuri Expo",
    pillar_category: "Paraspar Sampark (People-to-People Connect)",
    paired_state_focus: "Odisha",
    event_date: "2026-10-19T11:00:00Z",
    venue: "Campus Heritage Courtyard",
    participants_count: 580,
    language_phrases_taught: 25,
    event_status: "Completed",
    created_at: "2026-10-05T09:00:00Z",
  },
];

let ebsbDelegatesStore: EbsbYuvaSangamDelegate[] = [
  {
    id: "del-01",
    delegate_code: "YS-DEL-2026-710201",
    full_name: "Aarav Mahesh Kulkarni",
    delegate_role: "Student Youth Delegate",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year",
    apaar_id: "APAAR-2026-662101",
    host_institution: "NIT Rourkela (Odisha)",
    immersion_cohort: "Yuva Sangam Phase-IV (MH -> Odisha)",
    days_completed: 7,
    paryatan_sites_visited: 8,
    selection_status: "Immersion Completed",
    dossier_hash: "0x8c21af9012b44e8c9012d34a1980bc44e2198a10",
    created_at: "2026-08-10T09:00:00Z",
  },
  {
    id: "del-02",
    delegate_code: "YS-DEL-2026-710209",
    full_name: "Shruti RajeshPatil",
    delegate_role: "EBSB Cultural Ambassador",
    department: "Electronics & Telecommunication",
    academic_year: "2nd Year",
    apaar_id: "APAAR-2026-662109",
    host_institution: "Utkal University, Bhubaneswar",
    immersion_cohort: "Yuva Sangam Phase-V (MH -> Odisha)",
    days_completed: 7,
    paryatan_sites_visited: 7,
    selection_status: "Selected Final Cohort",
    dossier_hash: "0x4d90be7120c99a14820bc1120fe91a2230cd8144",
    created_at: "2026-09-12T10:00:00Z",
  },
  {
    id: "del-03",
    delegate_code: "YS-DEL-2026-710214",
    full_name: "Dr. Pallavi S. Deshpande",
    delegate_role: "Faculty Escort Officer",
    department: "Mechanical Engineering",
    academic_year: "Faculty / Staff",
    apaar_id: "ORCID-0000-0002-7102-4419",
    host_institution: "NIT Rourkela (Odisha)",
    immersion_cohort: "Yuva Sangam Phase-V (MH -> Odisha)",
    days_completed: 7,
    paryatan_sites_visited: 8,
    selection_status: "Immersion Completed",
    dossier_hash: "0x2f18cd4490a11b77c2091ef4480ac192de771029",
    created_at: "2026-08-05T08:00:00Z",
  },
  {
    id: "del-04",
    delegate_code: "YS-DEL-2026-710221",
    full_name: "Pratiksha Vinod Chavan",
    delegate_role: "Student Nodal Coordinator",
    department: "Artificial Intelligence & Data Science",
    academic_year: "4th Year",
    apaar_id: "APAAR-2026-662121",
    host_institution: "IIT Bhubaneswar & Cuttack",
    immersion_cohort: "Yuva Sangam Phase-V (MH -> Odisha)",
    days_completed: 5,
    paryatan_sites_visited: 6,
    selection_status: "Selected Final Cohort",
    dossier_hash: "0x6a91ef2201bc4481209cd1180fa2249bc1109a32",
    created_at: "2026-10-02T11:30:00Z",
  },
];

let ebsbBhashaStore: EbsbBhashaTranslation[] = [
  {
    id: "bhs-01",
    entry_code: "BHASHA-OD-2026-101",
    paired_language: "Odia",
    english_phrase: "Hello / Greetings!",
    home_state_script: "नमस्कार (Namaskar)",
    paired_state_script: "ନମସ୍କାର (Namaskāra)",
    phonetic_pronunciation: "Na-mas-kaa-ra",
    category_tag: "Greeting & Hospitality",
    verified_learners_count: 342,
    created_at: "2026-09-01T09:00:00Z",
  },
  {
    id: "bhs-02",
    entry_code: "BHASHA-OD-2026-102",
    paired_language: "Odia",
    english_phrase: "How are you doing?",
    home_state_script: "तुम्ही कसे आहात? (Tumhi kase aahat?)",
    paired_state_script: "ଆପଣ କେମିତି ଅଛନ୍ତି? (Āpaṇa kemiti achhanti?)",
    phonetic_pronunciation: "Aa-pa-na ke-mi-ti a-chhan-ti?",
    category_tag: "Daily Conversation",
    verified_learners_count: 289,
    created_at: "2026-09-05T09:00:00Z",
  },
  {
    id: "bhs-03",
    entry_code: "BHASHA-OD-2026-103",
    paired_language: "Odia",
    english_phrase: "Thank you very much",
    home_state_script: "खूप खूप धन्यवाद (Khoop khoop dhanyavaad)",
    paired_state_script: "ବହୁତ ବହୁତ ଧନ୍ୟବାଦ (Bahut bahut dhanyabāda)",
    phonetic_pronunciation: "Ba-hut ba-hut dhan-ya-baa-da",
    category_tag: "Courtesy & Gratitude",
    verified_learners_count: 318,
    created_at: "2026-09-10T09:00:00Z",
  },
  {
    id: "bhs-04",
    entry_code: "BHASHA-OD-2026-104",
    paired_language: "Odia",
    english_phrase: "India is united in diversity",
    home_state_script: "विविधतेत एकता (Vividhatet Ekta)",
    paired_state_script: "ବିବିଧତାରେ ଏକତା (Bibidhatāre Ekatā)",
    phonetic_pronunciation: "Bi-bi-dha-taa-re e-ka-taa",
    category_tag: "National Integration Motto",
    verified_learners_count: 410,
    created_at: "2026-09-18T09:00:00Z",
  },
];

let ebsbCertificatesStore: EbsbUnityCertificate[] = [
  {
    id: "ebsb-cert-01",
    certificate_code: "EBSB-CERT-2026-8801",
    delegate_code: "YS-DEL-2026-710201",
    recipient_name: "Aarav Mahesh Kulkarni",
    apaar_id: "APAAR-2026-662101",
    certificate_type: "Yuva Sangam National Immersion Citation",
    paired_state: "Odisha",
    immersion_hours: 72,
    issue_date: "2026-09-25T10:00:00Z",
    qr_payload: "EBSB:2026:CERT:EBSB-CERT-2026-8801:DEL:YS-DEL-2026-710201:STATE:ODISHA",
    verification_hash: "0x9a10bc7712fe884c1129a31b4410ef9a7720cd12",
    status: "Issued Active",
    created_at: "2026-09-25T10:00:00Z",
  },
  {
    id: "ebsb-cert-02",
    certificate_code: "EBSB-CERT-2026-8809",
    delegate_code: "YS-DEL-2026-710214",
    recipient_name: "Dr. Pallavi S. Deshpande",
    apaar_id: "ORCID-0000-0002-7102-4419",
    certificate_type: "NAAC 3.6 National Integration Seal",
    paired_state: "Odisha",
    immersion_hours: 84,
    issue_date: "2026-10-20T12:00:00Z",
    qr_payload: "EBSB:2026:CERT:EBSB-CERT-2026-8809:DEL:YS-DEL-2026-710214:STATE:ODISHA",
    verification_hash: "0x5f42de1088ac33b91042ce88a1290bc77312ef40",
    status: "Issued Active",
    created_at: "2026-10-20T12:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateEbsbTotalParticipants(events: EbsbPairStateEvent[]): number {
  return events.reduce((sum, e) => sum + Number(e.participants_count || 0), 0);
}

export function calculateEbsbImmersionCompletedCount(
  delegates: EbsbYuvaSangamDelegate[]
): number {
  return delegates.filter((d) => d.selection_status === "Immersion Completed").length;
}

export function calculateEbsbTotalPhrasesVerified(entries: EbsbBhashaTranslation[]): number {
  return entries.reduce((sum, b) => sum + Number(b.verified_learners_count || 0), 0);
}

export function calculateEbsbNaacExtensionScore(
  club: EbsbInstitutionalClub,
  events: EbsbPairStateEvent[],
  delegates: EbsbYuvaSangamDelegate[]
): number {
  if (!club) return 0;
  const base = 68;
  const eventBonus = Math.min(events.length * 4.5, 18);
  const delegateBonus = Math.min(delegates.length * 3.3, 13.5);
  return Number(Math.min(base + eventBonus + delegateBonus, 99.5).toFixed(2));
}

export function getEbsbSummaryStats(): EbsbSummaryStats {
  const totalParticipantsReached = calculateEbsbTotalParticipants(ebsbEventsStore);
  const immersionCompletedCount = calculateEbsbImmersionCompletedCount(ebsbDelegatesStore);
  const naacExtensionScore = calculateEbsbNaacExtensionScore(
    ebsbClubStore,
    ebsbEventsStore,
    ebsbDelegatesStore
  );

  return {
    clubCode: ebsbClubStore.club_code,
    homeState: ebsbClubStore.home_state,
    pairedState: ebsbClubStore.paired_state,
    enrolledDelegatesCount: ebsbClubStore.enrolled_delegates_count,
    yuvaSangamDelegationsCount: ebsbClubStore.yuva_sangam_delegations_count,
    totalCulturalEvents: Math.max(ebsbClubStore.total_cultural_events, ebsbEventsStore.length),
    totalParticipantsReached,
    bhashaEntriesCount: ebsbBhashaStore.length,
    immersionCompletedCount,
    naacExtensionScore,
    club: ebsbClubStore,
    events: ebsbEventsStore,
    delegates: ebsbDelegatesStore,
    bhashaBank: ebsbBhashaStore,
    certificates: ebsbCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE OPERATIONS
// ============================================================================

export function getEbsbClub(): EbsbInstitutionalClub {
  return ebsbClubStore;
}

export function updateEbsbClub(updates: Partial<EbsbInstitutionalClub>): EbsbInstitutionalClub {
  ebsbClubStore = {
    ...ebsbClubStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return ebsbClubStore;
}

export function getEbsbEvents(filters?: {
  pillar?: EbsbPillarCategory;
  query?: string;
}): EbsbPairStateEvent[] {
  let result = [...ebsbEventsStore];
  if (filters?.pillar) {
    result = result.filter((e) => e.pillar_category === filters.pillar);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.event_code.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.paired_state_focus.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createEbsbEvent(
  data: Omit<EbsbPairStateEvent, "id" | "event_code" | "created_at" | "updated_at">
): EbsbPairStateEvent {
  const newEvent: EbsbPairStateEvent = {
    ...data,
    id: `ebsb-evt-${Date.now()}`,
    event_code: generateEbsbEventCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  ebsbEventsStore.unshift(newEvent);
  ebsbClubStore.total_cultural_events += 1;
  return newEvent;
}

export function getEbsbDelegates(filters?: {
  role?: EbsbDelegateRole;
  query?: string;
}): EbsbYuvaSangamDelegate[] {
  let result = [...ebsbDelegatesStore];
  if (filters?.role) {
    result = result.filter((d) => d.delegate_role === filters.role);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (d) =>
        d.full_name.toLowerCase().includes(q) ||
        d.delegate_code.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q) ||
        d.host_institution.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollEbsbDelegate(
  data: Omit<EbsbYuvaSangamDelegate, "id" | "delegate_code" | "dossier_hash" | "created_at" | "updated_at">
): EbsbYuvaSangamDelegate {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  const newDel: EbsbYuvaSangamDelegate = {
    ...data,
    id: `del-${Date.now()}`,
    delegate_code: generateEbsbDelegateCode(),
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  ebsbDelegatesStore.unshift(newDel);
  ebsbClubStore.enrolled_delegates_count += 1;
  return newDel;
}

export function updateEbsbDelegateStatus(
  delegateCode: string,
  selectionStatus: EbsbYuvaSangamDelegate["selection_status"]
): EbsbYuvaSangamDelegate | null {
  const idx = ebsbDelegatesStore.findIndex((d) => d.delegate_code === delegateCode);
  if (idx === -1) return null;

  ebsbDelegatesStore[idx] = {
    ...ebsbDelegatesStore[idx],
    selection_status: selectionStatus,
    updated_at: new Date().toISOString(),
  };
  return ebsbDelegatesStore[idx];
}

export function getEbsbBhashaTranslations(filters?: {
  language?: string;
  query?: string;
}): EbsbBhashaTranslation[] {
  let result = [...ebsbBhashaStore];
  if (filters?.language) {
    result = result.filter((b) => b.paired_language === filters.language);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (b) =>
        b.english_phrase.toLowerCase().includes(q) ||
        b.home_state_script.toLowerCase().includes(q) ||
        b.paired_state_script.toLowerCase().includes(q) ||
        b.phonetic_pronunciation.toLowerCase().includes(q)
    );
  }
  return result;
}

export function addEbsbBhashaTranslation(
  data: Omit<EbsbBhashaTranslation, "id" | "entry_code" | "created_at" | "updated_at">
): EbsbBhashaTranslation {
  const newEntry: EbsbBhashaTranslation = {
    ...data,
    id: `bhs-${Date.now()}`,
    entry_code: generateEbsbBhashaCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  ebsbBhashaStore.unshift(newEntry);
  return newEntry;
}

export function getEbsbCertificates(filters?: { delegateCode?: string }): EbsbUnityCertificate[] {
  let result = [...ebsbCertificatesStore];
  if (filters?.delegateCode) {
    result = result.filter((c) => c.delegate_code === filters.delegateCode);
  }
  return result;
}

export function issueEbsbCertificate(
  data: Omit<
    EbsbUnityCertificate,
    "id" | "certificate_code" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): EbsbUnityCertificate {
  const certCode = generateEbsbCertificateCode();
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCert: EbsbUnityCertificate = {
    ...data,
    id: `ebsb-cert-${Date.now()}`,
    certificate_code: certCode,
    issue_date: new Date().toISOString(),
    qr_payload: `EBSB:2026:CERT:${certCode}:DEL:${data.delegate_code}:STATE:${data.paired_state.toUpperCase()}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  ebsbCertificatesStore.unshift(newCert);
  return newCert;
}
