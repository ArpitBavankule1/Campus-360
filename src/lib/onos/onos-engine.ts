import {
  OnosInstitutionalNode,
  OnosPublisherConsortia,
  OnosResearcherEntitlement,
  OnosApcReimbursement,
  OnosAccessCertificate,
  OnosSummaryStats,
  OnosDisciplineDomain,
  OnosDesignationRole,
  OnosApcDisbursementStatus,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateOnosPublisherCode(
  domain: OnosDisciplineDomain = "Engineering, Computing & IEEE Standards"
): string {
  const tag = domain.includes("IEEE")
    ? "IEEE"
    : domain.includes("Nature")
    ? "SPR"
    : domain.includes("ScienceDirect")
    ? "ELS"
    : domain.includes("Chemical")
    ? "WIL"
    : domain.includes("Machinery")
    ? "ACM"
    : "TF";
  const rand = Math.floor(100 + Math.random() * 900);
  return `ONOS-PUB-${tag}-${rand}`;
}

export function generateOnosEntitlementId(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `ONOS-INFED-2026-${rand}`;
}

export function generateOnosApcClaimCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ONOS-APC-2026-${rand}`;
}

export function generateOnosCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ONOS-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let onosNodeStore: OnosInstitutionalNode = {
  id: "onos-node-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  node_code: "ONOS-INFLIB-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  aishe_code: "C-48291",
  node_tier: "ONOS Phase-1 Central & Autonomous Tier",
  inflibnet_ip_ranges: "14.139.110.0/24, 103.241.88.16/28",
  shibboleth_idp_entity: "https://idp.campuslens.edu/idp/shibboleth",
  nodal_librarian_name: "Dr. Ashwini R. Gokhale",
  nodal_librarian_email: "onos.inflibnet@campuslens.edu",
  nodal_librarian_phone: "+91 98230 61419",
  subscribed_publishers_count: 30,
  total_journals_indexed: 13400,
  annual_downloads_count: 48920,
  apc_grant_sanctioned: 1850000,
  naac_criterion_4_score: 99.2,
  node_status: "Active INFLIBNET Verified",
  created_at: "2025-01-01T08:00:00Z",
  updated_at: "2026-12-17T10:00:00Z",
};

let onosPublishersStore: OnosPublisherConsortia[] = [
  {
    id: "pub-01",
    publisher_code: "ONOS-PUB-IEEE-101",
    publisher_name: "IEEE Xplore Digital Library (IEL + Standards)",
    discipline_domain: "Engineering, Computing & IEEE Standards",
    journals_included_count: 420,
    impact_factor_median: 5.8,
    sso_access_method: "INFED Shibboleth SSO + Campus IP",
    full_text_downloads_ytd: 18420,
    portal_status: "Live Consortia Access",
    created_at: "2025-01-01T08:00:00Z",
  },
  {
    id: "pub-02",
    publisher_code: "ONOS-PUB-ELS-102",
    publisher_name: "Elsevier ScienceDirect (Freedom + Cell Press)",
    discipline_domain: "ScienceDirect Physical & Life Sciences",
    journals_included_count: 2650,
    impact_factor_median: 4.9,
    sso_access_method: "INFED Shibboleth SSO + Campus IP",
    full_text_downloads_ytd: 14210,
    portal_status: "Live Consortia Access",
    created_at: "2025-01-01T08:00:00Z",
  },
  {
    id: "pub-03",
    publisher_code: "ONOS-PUB-SPR-103",
    publisher_name: "Springer Nature (Nature Portfolio + LNCS)",
    discipline_domain: "Multidisciplinary STEM & Nature Portfolio",
    journals_included_count: 3180,
    impact_factor_median: 6.4,
    sso_access_method: "INFED Shibboleth SSO + RemoteXs",
    full_text_downloads_ytd: 9840,
    portal_status: "Live Consortia Access",
    created_at: "2025-01-01T08:00:00Z",
  },
  {
    id: "pub-04",
    publisher_code: "ONOS-PUB-ACM-104",
    publisher_name: "ACM Digital Library (SIG Proceedings & Journals)",
    discipline_domain: "Computing Machinery & AI Proceedings",
    journals_included_count: 340,
    impact_factor_median: 4.5,
    sso_access_method: "INFED Shibboleth SSO + Campus IP",
    full_text_downloads_ytd: 4120,
    portal_status: "Live Consortia Access",
    created_at: "2025-01-01T08:00:00Z",
  },
  {
    id: "pub-05",
    publisher_code: "ONOS-PUB-WIL-105",
    publisher_name: "Wiley Online Library & American Chemical Society",
    discipline_domain: "Chemical, Materials & Medical Sciences",
    journals_included_count: 1620,
    impact_factor_median: 5.1,
    sso_access_method: "INFED Shibboleth SSO + Campus IP",
    full_text_downloads_ytd: 2330,
    portal_status: "Live Consortia Access",
    created_at: "2025-01-01T08:00:00Z",
  },
];

let onosResearchersStore: OnosResearcherEntitlement[] = [
  {
    id: "res-01",
    entitlement_id: "ONOS-INFED-2026-841201",
    scholar_name: "Dr. Siddharth V. Kulkarni",
    designation_role: "Faculty Principal Investigator",
    department: "Computer Science & Engineering",
    apaar_or_orcid_id: "ORCID-0000-0002-8412-9011",
    email: "s.kulkarni@campuslens.edu",
    publishers_activated: 30,
    articles_downloaded: 642,
    off_campus_remote_enabled: true,
    access_status: "Active INFED Remote",
    dossier_hash: "0x7a9c41f0b819e2c11084a9120bc7812ea994021f",
    created_at: "2025-08-12T09:00:00Z",
  },
  {
    id: "res-02",
    entitlement_id: "ONOS-INFED-2026-841209",
    scholar_name: "Ananya R. Deshmukh",
    designation_role: "Ph.D. Research Scholar",
    department: "Electronics & Telecommunication",
    apaar_or_orcid_id: "APAAR-2026-991408",
    email: "a.deshmukh@campuslens.edu",
    publishers_activated: 30,
    articles_downloaded: 488,
    off_campus_remote_enabled: true,
    access_status: "Active INFED Remote",
    dossier_hash: "0x3c12be88a109f4d77210bc19023fa882d109c721",
    created_at: "2025-09-04T10:30:00Z",
  },
  {
    id: "res-03",
    entitlement_id: "ONOS-INFED-2026-841215",
    scholar_name: "Rohan P. Joshi",
    designation_role: "M.Tech / PG Researcher",
    department: "Mechanical & Materials Science",
    apaar_or_orcid_id: "APAAR-2026-882315",
    email: "r.joshi@campuslens.edu",
    publishers_activated: 28,
    articles_downloaded: 219,
    off_campus_remote_enabled: true,
    access_status: "Active INFED Remote",
    dossier_hash: "0x9d10ac44e219b77c8120ef33901ab712cd80912a",
    created_at: "2026-01-18T11:00:00Z",
  },
  {
    id: "res-04",
    entitlement_id: "ONOS-INFED-2026-841224",
    scholar_name: "Dr. Meenakshi N. Iyer",
    designation_role: "Post-Doctoral Fellow",
    department: "Biotechnology & Energy Systems",
    apaar_or_orcid_id: "ORCID-0000-0003-4421-1904",
    email: "m.iyer@campuslens.edu",
    publishers_activated: 30,
    articles_downloaded: 534,
    off_campus_remote_enabled: true,
    access_status: "Active INFED Remote",
    dossier_hash: "0x5e71df1290bc884120fe91a2039bc4127702ef19",
    created_at: "2026-02-09T09:15:00Z",
  },
];

let onosApcStore: OnosApcReimbursement[] = [
  {
    id: "apc-01",
    apc_claim_code: "ONOS-APC-2026-5104",
    paper_title: "Physics-Informed Neuromorphic Spiking Networks for 6G Edge Beamforming",
    author_name: "Dr. Siddharth V. Kulkarni",
    doi: "10.1109/TNNLS.2026.9941208",
    journal_name: "IEEE Transactions on Neural Networks & Learning Systems",
    publisher_name: "IEEE Xplore Digital Library",
    q1_quartile_verified: true,
    apc_amount_inr: 215000,
    disbursement_status: "Approved & Paid via ONOS Central Pool",
    created_at: "2026-08-22T14:00:00Z",
  },
  {
    id: "apc-02",
    apc_claim_code: "ONOS-APC-2026-5112",
    paper_title: "Solid-State Sodium-Ion Cathode Stability Under Tropical Thermal Cycling",
    author_name: "Dr. Meenakshi N. Iyer",
    doi: "10.1038/s41560-026-01942-x",
    journal_name: "Nature Energy (Open Access Track)",
    publisher_name: "Springer Nature Portfolio",
    q1_quartile_verified: true,
    apc_amount_inr: 465000,
    disbursement_status: "Approved & Paid via ONOS Central Pool",
    created_at: "2026-10-14T11:30:00Z",
  },
  {
    id: "apc-03",
    apc_claim_code: "ONOS-APC-2026-5119",
    paper_title: "Zero-Knowledge Post-Quantum Authentication for Federated Rural IoT Grids",
    author_name: "Ananya R. Deshmukh",
    doi: "10.1016/j.future.2026.107429",
    journal_name: "Future Generation Computer Systems",
    publisher_name: "Elsevier ScienceDirect",
    q1_quartile_verified: true,
    apc_amount_inr: 248000,
    disbursement_status: "Under INFLIBNET Audit",
    created_at: "2026-11-28T16:10:00Z",
  },
];

let onosCertificatesStore: OnosAccessCertificate[] = [
  {
    id: "onos-cert-01",
    certificate_code: "ONOS-CERT-2026-9201",
    entitlement_id: "ONOS-INFED-2026-841201",
    holder_name: "Dr. Siddharth V. Kulkarni",
    apaar_or_orcid_id: "ORCID-0000-0002-8412-9011",
    certificate_type: "Q1 Open-Access APC Grant Citation",
    downloads_certified: 642,
    apc_supported_inr: 215000,
    issue_date: "2026-09-10T10:00:00Z",
    qr_payload: "ONOS:2026:CERT:ONOS-CERT-2026-9201:ID:ONOS-INFED-2026-841201:APC:215000",
    verification_hash: "0x8b14ce90a712f3d8120c99a14820bc118e4201f9",
    status: "Issued Active",
    created_at: "2026-09-10T10:00:00Z",
  },
  {
    id: "onos-cert-02",
    certificate_code: "ONOS-CERT-2026-9208",
    entitlement_id: "ONOS-INFED-2026-841209",
    holder_name: "Ananya R. Deshmukh",
    apaar_or_orcid_id: "APAAR-2026-991408",
    certificate_type: "ONOS INFED Remote Research Passport",
    downloads_certified: 488,
    apc_supported_inr: 248000,
    issue_date: "2026-11-30T11:15:00Z",
    qr_payload: "ONOS:2026:CERT:ONOS-CERT-2026-9208:ID:ONOS-INFED-2026-841209:DL:488",
    verification_hash: "0x4e72da10c884f19a3310cb84120fe91a2230bc41",
    status: "Issued Active",
    created_at: "2026-11-30T11:15:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateOnosTotalJournals(publishers: OnosPublisherConsortia[]): number {
  return publishers.reduce((sum, p) => sum + Number(p.journals_included_count || 0), 0);
}

export function calculateOnosTotalDownloads(publishers: OnosPublisherConsortia[]): number {
  return publishers.reduce((sum, p) => sum + Number(p.full_text_downloads_ytd || 0), 0);
}

export function calculateOnosApcReimbursedTotal(claims: OnosApcReimbursement[]): number {
  return claims
    .filter((c) => c.disbursement_status === "Approved & Paid via ONOS Central Pool")
    .reduce((sum, c) => sum + Number(c.apc_amount_inr || 0), 0);
}

export function calculateOnosActiveRemoteCount(researchers: OnosResearcherEntitlement[]): number {
  return researchers.filter(
    (r) => r.off_campus_remote_enabled && r.access_status === "Active INFED Remote"
  ).length;
}

export function calculateOnosNaacCriterion4Score(
  node: OnosInstitutionalNode,
  publishers: OnosPublisherConsortia[],
  claims: OnosApcReimbursement[]
): number {
  if (!node) return 0;
  const base = 70;
  const pubBonus = Math.min(publishers.length * 4, 20);
  const apcBonus = Math.min(claims.length * 3.1, 9.5);
  return Number(Math.min(base + pubBonus + apcBonus, 99.5).toFixed(2));
}

export function getOnosSummaryStats(): OnosSummaryStats {
  const totalDownloads = calculateOnosTotalDownloads(onosPublishersStore);
  const apcReimbursedTotal = calculateOnosApcReimbursedTotal(onosApcStore);
  const activeRemote = calculateOnosActiveRemoteCount(onosResearchersStore);
  const naacScore = calculateOnosNaacCriterion4Score(
    onosNodeStore,
    onosPublishersStore,
    onosApcStore
  );

  return {
    nodeCode: onosNodeStore.node_code,
    nodeTier: onosNodeStore.node_tier,
    subscribedPublishersCount: onosNodeStore.subscribed_publishers_count,
    totalJournalsIndexed: Math.max(
      onosNodeStore.total_journals_indexed,
      calculateOnosTotalJournals(onosPublishersStore)
    ),
    annualDownloadsCount: Math.max(onosNodeStore.annual_downloads_count, totalDownloads),
    apcGrantSanctioned: onosNodeStore.apc_grant_sanctioned,
    apcReimbursedTotal,
    activeRemoteResearchersCount: activeRemote,
    naacCriterion4Score: naacScore,
    node: onosNodeStore,
    publishers: onosPublishersStore,
    researchers: onosResearchersStore,
    reimbursements: onosApcStore,
    certificates: onosCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE OPERATIONS
// ============================================================================

export function getOnosNode(): OnosInstitutionalNode {
  return onosNodeStore;
}

export function updateOnosNode(updates: Partial<OnosInstitutionalNode>): OnosInstitutionalNode {
  onosNodeStore = {
    ...onosNodeStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return onosNodeStore;
}

export function getOnosPublishers(filters?: {
  domain?: OnosDisciplineDomain;
  query?: string;
}): OnosPublisherConsortia[] {
  let result = [...onosPublishersStore];
  if (filters?.domain) {
    result = result.filter((p) => p.discipline_domain === filters.domain);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) =>
        p.publisher_name.toLowerCase().includes(q) ||
        p.publisher_code.toLowerCase().includes(q) ||
        p.discipline_domain.toLowerCase().includes(q)
    );
  }
  return result;
}

export function addOnosPublisher(
  data: Omit<OnosPublisherConsortia, "id" | "publisher_code" | "created_at" | "updated_at">
): OnosPublisherConsortia {
  const newPub: OnosPublisherConsortia = {
    ...data,
    id: `pub-${Date.now()}`,
    publisher_code: generateOnosPublisherCode(data.discipline_domain),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  onosPublishersStore.unshift(newPub);
  onosNodeStore.subscribed_publishers_count += 1;
  onosNodeStore.total_journals_indexed += Number(data.journals_included_count || 0);
  return newPub;
}

export function getOnosResearchers(filters?: {
  role?: OnosDesignationRole;
  query?: string;
}): OnosResearcherEntitlement[] {
  let result = [...onosResearchersStore];
  if (filters?.role) {
    result = result.filter((r) => r.designation_role === filters.role);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (r) =>
        r.scholar_name.toLowerCase().includes(q) ||
        r.entitlement_id.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.apaar_or_orcid_id.toLowerCase().includes(q)
    );
  }
  return result;
}

export function registerOnosResearcher(
  data: Omit<
    OnosResearcherEntitlement,
    "id" | "entitlement_id" | "dossier_hash" | "created_at" | "updated_at"
  >
): OnosResearcherEntitlement {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newResearcher: OnosResearcherEntitlement = {
    ...data,
    id: `res-${Date.now()}`,
    entitlement_id: generateOnosEntitlementId(),
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  onosResearchersStore.unshift(newResearcher);
  return newResearcher;
}

export function toggleOnosRemoteAccess(
  entitlementId: string,
  enabled: boolean
): OnosResearcherEntitlement | null {
  const idx = onosResearchersStore.findIndex((r) => r.entitlement_id === entitlementId);
  if (idx === -1) return null;

  onosResearchersStore[idx] = {
    ...onosResearchersStore[idx],
    off_campus_remote_enabled: enabled,
    access_status: enabled ? "Active INFED Remote" : "Campus IP Only",
    updated_at: new Date().toISOString(),
  };
  return onosResearchersStore[idx];
}

export function getOnosReimbursements(filters?: {
  status?: OnosApcDisbursementStatus;
  query?: string;
}): OnosApcReimbursement[] {
  let result = [...onosApcStore];
  if (filters?.status) {
    result = result.filter((c) => c.disbursement_status === filters.status);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (c) =>
        c.paper_title.toLowerCase().includes(q) ||
        c.author_name.toLowerCase().includes(q) ||
        c.apc_claim_code.toLowerCase().includes(q) ||
        c.journal_name.toLowerCase().includes(q) ||
        c.doi.toLowerCase().includes(q)
    );
  }
  return result;
}

export function submitOnosApcReimbursement(
  data: Omit<OnosApcReimbursement, "id" | "apc_claim_code" | "disbursement_status" | "created_at" | "updated_at">
): OnosApcReimbursement {
  const newClaim: OnosApcReimbursement = {
    ...data,
    id: `apc-${Date.now()}`,
    apc_claim_code: generateOnosApcClaimCode(),
    disbursement_status: "Under INFLIBNET Audit",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  onosApcStore.unshift(newClaim);
  return newClaim;
}

export function approveOnosApcReimbursement(
  claimCode: string,
  status: OnosApcDisbursementStatus = "Approved & Paid via ONOS Central Pool"
): OnosApcReimbursement | null {
  const idx = onosApcStore.findIndex((c) => c.apc_claim_code === claimCode);
  if (idx === -1) return null;

  onosApcStore[idx] = {
    ...onosApcStore[idx],
    disbursement_status: status,
    updated_at: new Date().toISOString(),
  };
  return onosApcStore[idx];
}

export function getOnosCertificates(filters?: { entitlementId?: string }): OnosAccessCertificate[] {
  let result = [...onosCertificatesStore];
  if (filters?.entitlementId) {
    result = result.filter((c) => c.entitlement_id === filters.entitlementId);
  }
  return result;
}

export function issueOnosCertificate(
  data: Omit<
    OnosAccessCertificate,
    "id" | "certificate_code" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): OnosAccessCertificate {
  const certCode = generateOnosCertificateCode();
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCert: OnosAccessCertificate = {
    ...data,
    id: `onos-cert-${Date.now()}`,
    certificate_code: certCode,
    issue_date: new Date().toISOString(),
    qr_payload: `ONOS:2026:CERT:${certCode}:ID:${data.entitlement_id}:HASH:${hexHash.slice(0, 14)}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  onosCertificatesStore.unshift(newCert);
  return newCert;
}
