import {
  IndiaAiComputeNode,
  IndiaAiGpuAllocation,
  IndiaAiFellowScholar,
  IndiaAiAikoshDataset,
  IndiaAiComputeCertificate,
  IndiaAiSummaryStats,
  IndiaAiAcceleratorModel,
  IndiaAiFellowshipTrack,
  IndiaAiDatasetSector,
  IndiaAiQueueStatus,
} from "@/types";

// ============================================================================
// TOKEN & IDENTIFIER GENERATORS
// ============================================================================

export function generateIndiaAiAllocationCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `NSM-GPU-2026-${rand}`;
}

export function generateIndiaAiFellowCode(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `INDIAAI-FEL-2026-${rand}`;
}

export function generateIndiaAiDatasetCode(): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `AIKOSH-DS-2026-${rand}`;
}

export function generateIndiaAiCertificateCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `INDIAAI-CERT-2026-${rand}`;
}

// ============================================================================
// SEED STORE (IN-MEMORY PERSISTENCE LAYER)
// ============================================================================

let indiaAiNodeStore: IndiaAiComputeNode = {
  id: "indiaai-node-001",
  college_id: "c1111111-1111-4111-8111-111111111111",
  node_code: "INDIAAI-NSM-MH-2026-419",
  college_name: "Metropolitan Institute of Technology & Autonomous Research",
  aishe_code: "C-48291",
  node_tier: "MeitY INDIAai DataLab & NSM PARAM Spoke",
  linked_supercomputer: "PARAM Siddhi-AI / AIRAWAT (C-DAC Pune)",
  nodal_pi_name: "Dr. Siddharth V. Kulkarni",
  nodal_pi_email: "indiaai.datalab@campuslens.edu",
  nodal_pi_phone: "+91 98230 78419",
  total_gpu_hours_sanctioned: 120000,
  gpu_hours_utilized: 74850,
  aikosh_datasets_published: 16,
  fellows_funded_count: 24,
  naac_innovation_score: 99.4,
  node_status: "Active NSM Slurm Connected",
  created_at: "2025-03-01T08:00:00Z",
  updated_at: "2026-12-21T10:00:00Z",
};

let indiaAiAllocationsStore: IndiaAiGpuAllocation[] = [
  {
    id: "gpu-01",
    allocation_code: "NSM-GPU-2026-101",
    cluster_partition_name: "param-siddhi-h100-p1",
    accelerator_model: "NVIDIA H100 80GB SXM5",
    gpu_count: 16,
    vram_gb: 1280,
    assigned_project: "Bhashini Low-Resource Marathi-Konkani Speech Foundation Model",
    principal_investigator: "Dr. Siddharth V. Kulkarni",
    hours_allocated: 48000,
    hours_used: 31420,
    queue_status: "Running Training Job",
    created_at: "2026-08-15T09:00:00Z",
  },
  {
    id: "gpu-02",
    allocation_code: "NSM-GPU-2026-104",
    cluster_partition_name: "airawat-a100-vision-p2",
    accelerator_model: "NVIDIA A100 80GB NVLink",
    gpu_count: 8,
    vram_gb: 640,
    assigned_project: "Precision Cotton & Soybean Blight Multispectral Segmentation",
    principal_investigator: "Dr. Meenakshi N. Iyer",
    hours_allocated: 36000,
    hours_used: 22910,
    queue_status: "Running Training Job",
    created_at: "2026-09-01T10:00:00Z",
  },
  {
    id: "gpu-03",
    allocation_code: "NSM-GPU-2026-109",
    cluster_partition_name: "datalab-l40s-med-infer",
    accelerator_model: "NVIDIA L40S Inference Node",
    gpu_count: 8,
    vram_gb: 384,
    assigned_project: "Rural PHC Chest X-Ray TB Triage Federated Model",
    principal_investigator: "Prof. Nikhil S. Deshmukh",
    hours_allocated: 36000,
    hours_used: 20520,
    queue_status: "Quota Active Ready",
    created_at: "2026-10-05T11:00:00Z",
  },
];

let indiaAiFellowsStore: IndiaAiFellowScholar[] = [
  {
    id: "fel-01",
    fellow_code: "INDIAAI-FEL-2026-904101",
    scholar_name: "Ananya R. Deshmukh",
    fellowship_track: "INDIAai Doctoral Ph.D. Fellow",
    department: "Computer Science & Engineering",
    apaar_id: "APAAR-2026-991408",
    research_problem_statement: "Sparse Mixture-of-Experts LLM for 22 Scheduled Indic Languages",
    monthly_fellowship_inr: 60000,
    benchmark_score: 96.4,
    status: "Active Fellowship",
    dossier_hash: "0x7c19ef40a819e2c11084a9120bc7812ea994024f",
    created_at: "2026-07-15T09:00:00Z",
  },
  {
    id: "fel-02",
    fellow_code: "INDIAAI-FEL-2026-904109",
    scholar_name: "Rohan V. Kulkarni",
    fellowship_track: "INDIAai M.Tech Postgraduate Fellow",
    department: "Artificial Intelligence & Data Science",
    apaar_id: "APAAR-2026-884219",
    research_problem_statement: "Physics-Informed Neural Networks for Monsoon Flood Nowcasting",
    monthly_fellowship_inr: 25000,
    benchmark_score: 93.8,
    status: "Model Evaluated",
    dossier_hash: "0x3a90cd8810bc7724fa2290a1198cd4021ab88488",
    created_at: "2026-08-10T10:00:00Z",
  },
  {
    id: "fel-03",
    fellow_code: "INDIAAI-FEL-2026-904114",
    scholar_name: "Tanvi S. Joshi",
    fellowship_track: "INDIAai B.Tech Undergraduate Fellow",
    department: "Electronics & Telecommunication",
    apaar_id: "APAAR-2026-772109",
    research_problem_statement: "Edge Quantized Vision Transformer for Railway Track Anomaly Alerts",
    monthly_fellowship_inr: 15000,
    benchmark_score: 91.5,
    status: "Active Fellowship",
    dossier_hash: "0x9f12ae40c88412b7710de9a31b4410ef9a7720cc",
    created_at: "2026-09-01T09:30:00Z",
  },
];

let indiaAiDatasetsStore: IndiaAiAikoshDataset[] = [
  {
    id: "aik-01",
    dataset_code: "AIKOSH-DS-2026-201",
    title: "Bhashini-MITAR Marathi Dialect & Agritech Voice Corpus (1,400 hrs)",
    domain_sector: "Bhashini Indic NLP & Speech",
    indic_languages_supported: "Marathi, Konkani, Varhadi",
    records_count: 420000,
    license_type: "India Open Government License (IODL)",
    downloads_count: 6840,
    registry_status: "Published on AIKosh",
    created_at: "2026-08-20T10:00:00Z",
  },
  {
    id: "aik-02",
    dataset_code: "AIKOSH-DS-2026-204",
    title: "Vidarbha Kharif Crop Pest & Multispectral Drone Imagery Dataset",
    domain_sector: "Precision Agriculture & Crop Vision",
    indic_languages_supported: "Marathi, Hindi, English Metadata",
    records_count: 185000,
    license_type: "India Open Government License (IODL)",
    downloads_count: 4120,
    registry_status: "Published on AIKosh",
    created_at: "2026-10-05T11:30:00Z",
  },
  {
    id: "aik-03",
    dataset_code: "AIKOSH-DS-2026-209",
    title: "District Hospital De-Identified Pulmonary Screening Radiographs",
    domain_sector: "Public Healthcare & Rural Radiology",
    indic_languages_supported: "English, Marathi SNOMED-CT",
    records_count: 96000,
    license_type: "MeitY Controlled Research Access",
    downloads_count: 2390,
    registry_status: "Published on AIKosh",
    created_at: "2026-11-12T14:00:00Z",
  },
];

let indiaAiCertificatesStore: IndiaAiComputeCertificate[] = [
  {
    id: "iac-01",
    certificate_code: "INDIAAI-CERT-2026-7301",
    fellow_code: "INDIAAI-FEL-2026-904101",
    recipient_name: "Ananya R. Deshmukh",
    apaar_id: "APAAR-2026-991408",
    certificate_type: "INDIAai National AI Fellowship Award",
    gpu_hours_certified: 8400,
    issue_date: "2026-11-25T10:00:00Z",
    qr_payload: "INDIAAI:2026:CERT:INDIAAI-CERT-2026-7301:FEL:INDIAAI-FEL-2026-904101:GPU:8400",
    verification_hash: "0x8b19cf4412fe884c1129a31b4410ef9a7720aa41",
    status: "Issued Active",
    created_at: "2026-11-25T10:00:00Z",
  },
  {
    id: "iac-02",
    certificate_code: "INDIAAI-CERT-2026-7308",
    fellow_code: "INDIAAI-FEL-2026-904109",
    recipient_name: "Rohan V. Kulkarni",
    apaar_id: "APAAR-2026-884219",
    certificate_type: "NSM PARAM Supercomputing Compute Seal",
    gpu_hours_certified: 4200,
    issue_date: "2026-12-10T11:30:00Z",
    qr_payload: "INDIAAI:2026:CERT:INDIAAI-CERT-2026-7308:FEL:INDIAAI-FEL-2026-904109:GPU:4200",
    verification_hash: "0x3c41de9088ac33b91042ce88a1290bc77312ff12",
    status: "Issued Active",
    created_at: "2026-12-10T11:30:00Z",
  },
];

// ============================================================================
// DOMAIN ANALYTICS & CALCULATORS
// ============================================================================

export function calculateIndiaAiGpuUtilizationPct(
  sanctioned: number,
  utilized: number
): number {
  if (!sanctioned || sanctioned <= 0) return 0;
  return Number(Math.min((utilized / sanctioned) * 100, 100).toFixed(2));
}

export function calculateIndiaAiTotalVramTb(allocations: IndiaAiGpuAllocation[]): number {
  const totalGb = allocations.reduce((sum, a) => sum + Number(a.vram_gb || 0), 0);
  return Number((totalGb / 1024).toFixed(2));
}

export function calculateIndiaAiTotalFellowshipOutlay(
  fellows: IndiaAiFellowScholar[]
): number {
  return fellows.reduce((sum, f) => sum + Number(f.monthly_fellowship_inr || 0), 0);
}

export function calculateIndiaAiActiveModelsCount(
  allocations: IndiaAiGpuAllocation[]
): number {
  return allocations.filter((a) => a.queue_status === "Running Training Job").length;
}

export function getIndiaAiSummaryStats(): IndiaAiSummaryStats {
  const utilization = calculateIndiaAiGpuUtilizationPct(
    indiaAiNodeStore.total_gpu_hours_sanctioned,
    indiaAiNodeStore.gpu_hours_utilized
  );
  const totalVramTb = calculateIndiaAiTotalVramTb(indiaAiAllocationsStore);
  const totalFellowshipOutlayMonthly =
    calculateIndiaAiTotalFellowshipOutlay(indiaAiFellowsStore);

  return {
    nodeCode: indiaAiNodeStore.node_code,
    nodeTier: indiaAiNodeStore.node_tier,
    totalGpuHoursSanctioned: indiaAiNodeStore.total_gpu_hours_sanctioned,
    gpuHoursUtilized: indiaAiNodeStore.gpu_hours_utilized,
    gpuUtilizationPct: utilization,
    totalVramTb,
    totalFellowshipOutlayMonthly,
    aikoshDatasetsPublished: Math.max(
      indiaAiNodeStore.aikosh_datasets_published,
      indiaAiDatasetsStore.length
    ),
    fellowsFundedCount: indiaAiNodeStore.fellows_funded_count,
    naacInnovationScore: indiaAiNodeStore.naac_innovation_score,
    node: indiaAiNodeStore,
    allocations: indiaAiAllocationsStore,
    fellows: indiaAiFellowsStore,
    datasets: indiaAiDatasetsStore,
    certificates: indiaAiCertificatesStore,
  };
}

// ============================================================================
// CRUD STORE OPERATIONS
// ============================================================================

export function getIndiaAiNode(): IndiaAiComputeNode {
  return indiaAiNodeStore;
}

export function updateIndiaAiNode(
  updates: Partial<IndiaAiComputeNode>
): IndiaAiComputeNode {
  indiaAiNodeStore = {
    ...indiaAiNodeStore,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return indiaAiNodeStore;
}

export function getIndiaAiAllocations(filters?: {
  model?: IndiaAiAcceleratorModel;
  query?: string;
}): IndiaAiGpuAllocation[] {
  let result = [...indiaAiAllocationsStore];
  if (filters?.model) {
    result = result.filter((a) => a.accelerator_model === filters.model);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (a) =>
        a.assigned_project.toLowerCase().includes(q) ||
        a.allocation_code.toLowerCase().includes(q) ||
        a.cluster_partition_name.toLowerCase().includes(q) ||
        a.principal_investigator.toLowerCase().includes(q)
    );
  }
  return result;
}

export function createIndiaAiAllocation(
  data: Omit<IndiaAiGpuAllocation, "id" | "allocation_code" | "created_at" | "updated_at">
): IndiaAiGpuAllocation {
  const newAlloc: IndiaAiGpuAllocation = {
    ...data,
    id: `gpu-${Date.now()}`,
    allocation_code: generateIndiaAiAllocationCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  indiaAiAllocationsStore.unshift(newAlloc);
  indiaAiNodeStore.total_gpu_hours_sanctioned += Number(data.hours_allocated || 0);
  return newAlloc;
}

export function updateIndiaAiQueueStatus(
  allocationCode: string,
  queueStatus: IndiaAiQueueStatus
): IndiaAiGpuAllocation | null {
  const idx = indiaAiAllocationsStore.findIndex((a) => a.allocation_code === allocationCode);
  if (idx === -1) return null;

  indiaAiAllocationsStore[idx] = {
    ...indiaAiAllocationsStore[idx],
    queue_status: queueStatus,
    updated_at: new Date().toISOString(),
  };
  return indiaAiAllocationsStore[idx];
}

export function getIndiaAiFellows(filters?: {
  track?: IndiaAiFellowshipTrack;
  query?: string;
}): IndiaAiFellowScholar[] {
  let result = [...indiaAiFellowsStore];
  if (filters?.track) {
    result = result.filter((f) => f.fellowship_track === filters.track);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (f) =>
        f.scholar_name.toLowerCase().includes(q) ||
        f.fellow_code.toLowerCase().includes(q) ||
        f.department.toLowerCase().includes(q) ||
        f.research_problem_statement.toLowerCase().includes(q)
    );
  }
  return result;
}

export function enrollIndiaAiFellow(
  data: Omit<
    IndiaAiFellowScholar,
    "id" | "fellow_code" | "dossier_hash" | "created_at" | "updated_at"
  >
): IndiaAiFellowScholar {
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newFel: IndiaAiFellowScholar = {
    ...data,
    id: `fel-${Date.now()}`,
    fellow_code: generateIndiaAiFellowCode(),
    dossier_hash: hexHash,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  indiaAiFellowsStore.unshift(newFel);
  indiaAiNodeStore.fellows_funded_count += 1;
  return newFel;
}

export function evaluateIndiaAiFellow(
  fellowCode: string,
  status: IndiaAiFellowScholar["status"] = "Model Evaluated"
): IndiaAiFellowScholar | null {
  const idx = indiaAiFellowsStore.findIndex((f) => f.fellow_code === fellowCode);
  if (idx === -1) return null;

  indiaAiFellowsStore[idx] = {
    ...indiaAiFellowsStore[idx],
    status,
    updated_at: new Date().toISOString(),
  };
  return indiaAiFellowsStore[idx];
}

export function getIndiaAiDatasets(filters?: {
  sector?: IndiaAiDatasetSector;
  query?: string;
}): IndiaAiAikoshDataset[] {
  let result = [...indiaAiDatasetsStore];
  if (filters?.sector) {
    result = result.filter((d) => d.domain_sector === filters.sector);
  }
  if (filters?.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.dataset_code.toLowerCase().includes(q) ||
        d.indic_languages_supported.toLowerCase().includes(q)
    );
  }
  return result;
}

export function publishIndiaAiDataset(
  data: Omit<IndiaAiAikoshDataset, "id" | "dataset_code" | "created_at" | "updated_at">
): IndiaAiAikoshDataset {
  const newDs: IndiaAiAikoshDataset = {
    ...data,
    id: `aik-${Date.now()}`,
    dataset_code: generateIndiaAiDatasetCode(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  indiaAiDatasetsStore.unshift(newDs);
  indiaAiNodeStore.aikosh_datasets_published += 1;
  return newDs;
}

export function getIndiaAiCertificates(filters?: {
  fellowCode?: string;
}): IndiaAiComputeCertificate[] {
  let result = [...indiaAiCertificatesStore];
  if (filters?.fellowCode) {
    result = result.filter((c) => c.fellow_code === filters.fellowCode);
  }
  return result;
}

export function issueIndiaAiCertificate(
  data: Omit<
    IndiaAiComputeCertificate,
    "id" | "certificate_code" | "issue_date" | "qr_payload" | "verification_hash" | "status" | "created_at" | "updated_at"
  >
): IndiaAiComputeCertificate {
  const certCode = generateIndiaAiCertificateCode();
  const hexHash =
    "0x" + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newCert: IndiaAiComputeCertificate = {
    ...data,
    id: `iac-${Date.now()}`,
    certificate_code: certCode,
    issue_date: new Date().toISOString(),
    qr_payload: `INDIAAI:2026:CERT:${certCode}:FEL:${data.fellow_code}:GPU:${data.gpu_hours_certified}`,
    verification_hash: hexHash,
    status: "Issued Active",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  indiaAiCertificatesStore.unshift(newCert);
  return newCert;
}
