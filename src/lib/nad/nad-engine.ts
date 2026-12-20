import {
  NadInstitutionalIssuer,
  NadAwardTemplate,
  NadPushedCredential,
  NadEmployerVerification,
  NadMerkleAnchor,
  NadSummaryStats,
  NadDocTypeCategory,
  NadCredentialSyncStatus,
  NadVerificationChannel,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateNadUri(docType: string = "DEGREE"): string {
  const shortType = docType.includes("MARK")
    ? "MKST"
    : docType.includes("PROV")
    ? "PROV"
    : docType.includes("DIPL")
    ? "DIPL"
    : docType.includes("MIGR")
    ? "MIGR"
    : "DGR";
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `in.ac.mitar-2026-${shortType}-${rand}`;
}

export function generateNadAuditCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NAD-VERIF-2026-${rand}`;
}

export function generateNadAnchorCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NAD-ANCHOR-2026-${rand}`;
}

export function generateNadSchemaCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `NAD-SCH-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let nadIssuerStore: NadInstitutionalIssuer = {
  id: "nad-iss-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  issuer_id: "in.ac.mitar.mah.419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  aishe_code: "C-48291",
  issuer_tier: "MeitY NeGD Verified NAD Academic Issuer",
  nad_nodal_officer_name: "Dr. R. K. Deshmukh (Controller of Examinations)",
  nad_nodal_officer_email: "coe.nad@campuslens.edu",
  nad_nodal_officer_phone: "+91 98230 91419",
  total_awards_pushed: 18420,
  apaar_linked_students_count: 4280,
  merkle_batches_anchored: 64,
  verifier_api_uptime_pct: 99.95,
  issuer_status: "Active DigiLocker Production Sync",
  created_at: "2024-05-01T08:00:00Z",
  updated_at: "2026-12-20T10:00:00Z",
};

let nadTemplatesStore: NadAwardTemplate[] = [
  {
    id: "ntpl-01",
    schema_code: "NAD-SCH-2026-101",
    award_title: "B.Tech Honours Degree Certificate (NEP 2020 4-Year)",
    doc_type_category: "Degree Certificate (DEGREE)",
    xml_schema_version: "NAD-XML-v4.2",
    total_issued_count: 4820,
    digilocker_fetch_enabled: true,
    template_status: "Production Approved",
    created_at: "2025-07-01T09:00:00Z",
  },
  {
    id: "ntpl-02",
    schema_code: "NAD-SCH-2026-102",
    award_title: "Consolidated Grade Card & Academic Credit Transcript",
    doc_type_category: "Consolidated Marksheet (MARKSHEET)",
    xml_schema_version: "NAD-XML-v4.2",
    total_issued_count: 9640,
    digilocker_fetch_enabled: true,
    template_status: "Production Approved",
    created_at: "2025-07-01T09:00:00Z",
  },
  {
    id: "ntpl-03",
    schema_code: "NAD-SCH-2026-103",
    award_title: "Provisional Passing Certificate (Convocation Pending)",
    doc_type_category: "Provisional Passing Certificate (PROVISIONAL)",
    xml_schema_version: "NAD-XML-v4.2",
    total_issued_count: 2410,
    digilocker_fetch_enabled: true,
    template_status: "Production Approved",
    created_at: "2025-07-15T09:00:00Z",
  },
  {
    id: "ntpl-04",
    schema_code: "NAD-SCH-2026-104",
    award_title: "NEP Multiple-Exit UG Diploma / Certificate",
    doc_type_category: "Diploma / Exit Credential (DIPLOMA)",
    xml_schema_version: "NAD-XML-v4.2",
    total_issued_count: 1550,
    digilocker_fetch_enabled: true,
    template_status: "Production Approved",
    created_at: "2026-01-10T09:00:00Z",
  },
];

let nadCredentialsStore: NadPushedCredential[] = [
  {
    id: "ncrd-01",
    nad_uri: "in.ac.mitar-2026-DGR-810421",
    student_name: "Ananya R. Deshmukh",
    roll_number: "22CSE014",
    apaar_id: "APAAR-2026-991408",
    program_name: "B.Tech Computer Science & Engineering (Honours)",
    graduation_year: "2026",
    cgpa_or_grade: "9.48 CGPA (Distinction)",
    doc_type: "Degree Certificate (DEGREE)",
    merkle_batch_id: "BATCH-2026-Q4-064",
    sha256_digest: "0x9f12ae40c88412b7710de9a31b4410ef9a7720cd91",
    sync_status: "Synced to DigiLocker Vault",
    created_at: "2026-11-18T10:00:00Z",
  },
  {
    id: "ncrd-02",
    nad_uri: "in.ac.mitar-2026-MKST-810429",
    student_name: "Rohan V. Kulkarni",
    roll_number: "22ECE042",
    apaar_id: "APAAR-2026-884219",
    program_name: "B.Tech Electronics & Telecommunication",
    graduation_year: "2026",
    cgpa_or_grade: "9.12 CGPA (First Class)",
    doc_type: "Consolidated Marksheet (MARKSHEET)",
    merkle_batch_id: "BATCH-2026-Q4-064",
    sha256_digest: "0x4b77cf10e91288a4120fe88410bc29a11092ef77",
    sync_status: "Synced to DigiLocker Vault",
    created_at: "2026-11-22T14:30:00Z",
  },
  {
    id: "ncrd-03",
    nad_uri: "in.ac.mitar-2026-PROV-810435",
    student_name: "Meera S. Joshi",
    roll_number: "23AIDS008",
    apaar_id: "APAAR-2026-773108",
    program_name: "M.Tech Artificial Intelligence & Machine Learning",
    graduation_year: "2026",
    cgpa_or_grade: "9.64 CGPA (First Rank)",
    doc_type: "Provisional Passing Certificate (PROVISIONAL)",
    merkle_batch_id: "BATCH-2026-Q4-065",
    sha256_digest: "0x2e88bd1209ac4412ef881092a31c4409ef218812",
    sync_status: "Queued for Batch Push",
    created_at: "2026-12-10T11:00:00Z",
  },
];

let nadVerificationsStore: NadEmployerVerification[] = [
  {
    id: "nver-01",
    audit_code: "NAD-VERIF-2026-4102",
    verifier_organization: "Tata Consultancy Services (TCS Digital Hiring)",
    nad_uri: "in.ac.mitar-2026-DGR-810421",
    student_name: "Ananya R. Deshmukh",
    verification_channel: "API Setu / DigiLocker Pull API",
    verified_at: "2026-12-08T10:15:00Z",
    verification_result: "Authentic Signature Match",
    created_at: "2026-12-08T10:15:00Z",
  },
  {
    id: "nver-02",
    audit_code: "NAD-VERIF-2026-4109",
    verifier_organization: "World Education Services (WES New York Evaluation)",
    nad_uri: "in.ac.mitar-2026-MKST-810429",
    student_name: "Rohan V. Kulkarni",
    verification_channel: "Foreign University WES / ECE Portal",
    verified_at: "2026-12-14T16:45:00Z",
    verification_result: "Authentic Signature Match",
    created_at: "2026-12-14T16:45:00Z",
  },
  {
    id: "nver-03",
    audit_code: "NAD-VERIF-2026-4115",
    verifier_organization: "Union Public Service Commission (UPSC ESE Scrutiny)",
    nad_uri: "in.ac.mitar-2026-DGR-810421",
    student_name: "Ananya R. Deshmukh",
    verification_channel: "UPSC / SSC Statutory Verification",
    verified_at: "2026-12-18T11:20:00Z",
    verification_result: "Authentic Signature Match",
    created_at: "2026-12-18T11:20:00Z",
  },
];

let nadAnchorsStore: NadMerkleAnchor[] = [
  {
    id: "nanc-01",
    anchor_code: "NAD-ANCHOR-2026-9601",
    merkle_batch_id: "BATCH-2026-Q4-064",
    records_count: 840,
    merkle_root_hash: "0x8e42fc9102ab774c1129a31b4410ef9a7720cd88",
    anchor_network: "NIC National Blockchain (Vishwasya)",
    sealed_by_officer: "Dr. R. K. Deshmukh (CoE)",
    sealed_at: "2026-11-30T17:00:00Z",
    qr_payload: "NAD:2026:ANCHOR:NAD-ANCHOR-2026-9601:BATCH:BATCH-2026-Q4-064:COUNT:840",
    status: "Anchored Immutable",
    created_at: "2026-11-30T17:00:00Z",
  },
  {
    id: "nanc-02",
    anchor_code: "NAD-ANCHOR-2026-9608",
    merkle_batch_id: "BATCH-2026-Q3-063",
    records_count: 1120,
    merkle_root_hash: "0x3c91ab7702fe8812da19ef44028bc1194fd88044",
    anchor_network: "NIC National Blockchain (Vishwasya)",
    sealed_by_officer: "Dr. R. K. Deshmukh (CoE)",
    sealed_at: "2026-09-30T18:00:00Z",
    qr_payload: "NAD:2026:ANCHOR:NAD-ANCHOR-2026-9608:BATCH:BATCH-2026-Q3-063:COUNT:1120",
    status: "Anchored Immutable",
    created_at: "2026-09-30T18:00:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateNadSyncedCredentialsCount(creds: NadPushedCredential[]): number {
  return creds.filter((c) => c.sync_status === "Synced to DigiLocker Vault").length;
}

export function calculateNadAuthenticVerificationsCount(
  verifs: NadEmployerVerification[]
): number {
  return verifs.filter((v) => v.verification_result === "Authentic Signature Match").length;
}

export function calculateNadTotalTemplatesIssued(templates: NadAwardTemplate[]): number {
  return templates.reduce((sum, t) => sum + Number(t.total_issued_count || 0), 0);
}

export function calculateNadTotalAnchoredRecords(anchors: NadMerkleAnchor[]): number {
  return anchors.reduce((sum, a) => sum + Number(a.records_count || 0), 0);
}

export function getNadSummaryStats(): NadSummaryStats {
  const syncedCredentialsCount = calculateNadSyncedCredentialsCount(nadCredentialsStore);
  const authenticVerificationsCount =
    calculateNadAuthenticVerificationsCount(nadVerificationsStore);

  return {
    issuerId: nadIssuerStore.issuer_id,
    issuerTier: nadIssuerStore.issuer_tier,
    totalAwardsPushed: Math.max(
      nadIssuerStore.total_awards_pushed,
      calculateNadTotalTemplatesIssued(nadTemplatesStore)
    ),
    apaarLinkedStudentsCount: nadIssuerStore.apaar_linked_students_count,
    merkleBatchesAnchored: nadIssuerStore.merkle_batches_anchored,
    verifierApiUptimePct: nadIssuerStore.verifier_api_uptime_pct,
    syncedCredentialsCount,
    authenticVerificationsCount,
    templatesCount: nadTemplatesStore.length,
    issuer: nadIssuerStore,
    templates: nadTemplatesStore,
    credentials: nadCredentialsStore,
    verifications: nadVerificationsStore,
    anchors: nadAnchorsStore,
  };
}

// ============================================================================
// CRUD STORE OPERATIONS
// ============================================================================

export function getNadIssuer(): NadInstitutionalIssuer {
  return nadIssuerStore;
}

export function updateNadIssuer(
  updates: Partial<NadInstitutionalIssuer>
): NadInstitutionalIssuer {
  nadIssuerStore = {
    ...nadIssuerStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return nadIssuerStore;
}

export function getNadTemplates(filters?: {
  docType?: NadDocTypeCategory;
}): NadAwardTemplate[] {
  let result = [...nadTemplatesStore];
  if (filters?.docType) {
    result = result.filter((t) => t.doc_type_category === filters.docType);
  }
  return result;
}

export function createNadTemplate(
  data: Omit<NadAwardTemplate, "id" | "schema_code" | "created_at" | "updated_at">
): NadAwardTemplate {
  const newTpl: NadAwardTemplate = {
    ...data,
    id: `ntpl-${Date.now()}`,
    schema_code: generateNadSchemaCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nadTemplatesStore.unshift(newTpl);
  return newTpl;
}

export function getNadCredentials(filters?: {
  syncStatus?: NadCredentialSyncStatus;
  query?: string;
}): NadPushedCredential[] {
  let result = [...nadCredentialsStore];
  if (filters?.syncStatus) {
    result = result.filter((c) => c.sync_status === filters.syncStatus);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (c) =>
        c.student_name.toLowerCase().includes(q) ||
        c.nad_uri.toLowerCase().includes(q) ||
        c.roll_number.toLowerCase().includes(q) ||
        c.apaar_id.toLowerCase().includes(q) ||
        c.program_name.toLowerCase().includes(q)
    );
  }
  return result;
}

export function pushNadCredential(
  data: Omit<
    NadPushedCredential,
    "id" | "nad_uri" | "sha256_digest" | "merkle_batch_id" | "created_at" | "updated_at"
  >
): NadPushedCredential {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCred: NadPushedCredential = {
    ...data,
    id: `ncrd-${Date.now()}`,
    nad_uri: generateNadUri(data.doc_type),
    merkle_batch_id: `BATCH-2026-Q4-0${nadIssuerStore.merkle_batches_anchored + 1}`,
    sha256_digest: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nadCredentialsStore.unshift(newCred);
  nadIssuerStore.total_awards_pushed += 1;
  return newCred;
}

export function syncNadCredentialStatus(
  nadUri: string,
  syncStatus: NadCredentialSyncStatus = "Synced to DigiLocker Vault"
): NadPushedCredential | null {
  const idx = nadCredentialsStore.findIndex((c) => c.nad_uri === nadUri);
  if (idx === -1) return null;

  nadCredentialsStore[idx] = {
    ...nadCredentialsStore[idx],
    sync_status: syncStatus,
    updated_at: new Date().toISOString(),
  };
  return nadCredentialsStore[idx];
}

export function getNadVerifications(filters?: {
  channel?: NadVerificationChannel;
  query?: string;
}): NadEmployerVerification[] {
  let result = [...nadVerificationsStore];
  if (filters?.channel) {
    result = result.filter((v) => v.verification_channel === filters.channel);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (v) =>
        v.verifier_organization.toLowerCase().includes(q) ||
        v.student_name.toLowerCase().includes(q) ||
        v.nad_uri.toLowerCase().includes(q) ||
        v.audit_code.toLowerCase().includes(q)
    );
  }
  return result;
}

export function recordNadVerification(
  data: Omit<
    NadEmployerVerification,
    "id" | "audit_code" | "verified_at" | "verification_result" | "created_at" | "updated_at"
  >
): NadEmployerVerification {
  const newVerif: NadEmployerVerification = {
    ...data,
    id: `nver-${Date.now()}`,
    audit_code: generateNadAuditCode(),
    verified_at: new Date().toISOString(),
    verification_result: "Authentic Signature Match",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nadVerificationsStore.unshift(newVerif);
  return newVerif;
}

export function getNadAnchors(): NadMerkleAnchor[] {
  return [...nadAnchorsStore];
}

export function createNadMerkleAnchor(
  data: Omit<
    NadMerkleAnchor,
    "id" | "anchor_code" | "merkle_root_hash" | "sealed_at" | "qr_payload" | "status" | "created_at" | "updated_at"
  >
): NadMerkleAnchor {
  const anchorCode = generateNadAnchorCode();
  const rootHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newAnchor: NadMerkleAnchor = {
    ...data,
    id: `nanc-${Date.now()}`,
    anchor_code: anchorCode,
    merkle_root_hash: rootHash,
    sealed_at: new Date().toISOString(),
    qr_payload: `NAD:2026:ANCHOR:${anchorCode}:BATCH:${data.merkle_batch_id}:COUNT:${data.records_count}`,
    status: "Anchored Immutable",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  nadAnchorsStore.unshift(newAnchor);
  nadIssuerStore.merkle_batches_anchored += 1;
  return newAnchor;
}
