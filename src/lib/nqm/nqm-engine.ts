import {
  NqmThematicSpoke,
  NqmQsimCircuitJob,
  NqmQkdTestbedLink,
  NqmQuantumScholar,
  NqmQuantumCertificate,
  NqmSummaryStats,
  NqmSimulatorBackend,
  NqmCircuitJobStatus,
  NqmQkdProtocol,
  NqmLinkStatus,
  NqmScholarTrack,
  NqmScholarStatus,
  NqmCertificateType,
} from "@/types";
import crypto from "crypto";

// Token Generators
export function generateNqmCircuitCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `NQM-QSIM-2026-${num}`;
}

export function generateNqmQkdCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `NQM-QKD-2026-${num}`;
}

export function generateNqmScholarCode(seq?: number): string {
  const num = seq ?? Math.floor(100 + Math.random() * 900);
  return `NQM-FEL-2026-${num}`;
}

export function generateNqmCertificateCode(seq?: number): string {
  const num = seq ?? Math.floor(1000 + Math.random() * 9000);
  return `NQM-CERT-2026-${num}`;
}

function generateHash(seed: string): string {
  return crypto.createHash("sha256").update(seed).digest("hex").slice(0, 24);
}

// Seed Data Stores
let nqmSpoke: NqmThematicSpoke = {
  id: "nqm-spoke-001",
  spoke_code: "NQM-THUB-KA-2026-019",
  college_name: "CampusLens Institute of Quantum Engineering & Photonics",
  aishe_code: "C-41289",
  thematic_hub: "T-Hub Quantum Computing & NISQ Simulation",
  nodal_mentor_hub: "IISc Bengaluru / C-DAC QSim National Consortium",
  sanctioned_nqm_grant_lakh: 240.0,
  principal_coordinator_name: "Prof. (Dr.) N. Ramanathan",
  principal_coordinator_email: "nqm-quantum-hub@campuslens.edu.in",
  principal_coordinator_phone: "+91-98451-77210",
  max_simulated_qubits: 32,
  qkd_fiber_span_km: 42.5,
  active_quantum_scholars: 18,
  naac_research_score: 99.7,
  spoke_status: "Active QSim & QKD Synchronized",
};

const nqmCircuits: NqmQsimCircuitJob[] = [
  {
    id: "qsim-001",
    circuit_code: "NQM-QSIM-2026-7104",
    experiment_title: "VQE Molecular Ground-State Hamiltonian for Li-Air Battery Cathodes",
    algorithm_family: "Variational Quantum Eigensolver (UCCSD Ansatz)",
    simulator_backend: "C-DAC QSim MPI Statevector Cluster",
    qubit_count: 24,
    circuit_depth: 196,
    fidelity_pct: 98.9,
    lead_researcher: "Prof. (Dr.) N. Ramanathan",
    job_status: "Completed Statevector Run",
  },
  {
    id: "qsim-002",
    circuit_code: "NQM-QSIM-2026-7118",
    experiment_title: "QAOA Smart Grid Micro-Dispatch Combinatorial Optimization",
    algorithm_family: "Quantum Approximate Optimization Algorithm (p=4)",
    simulator_backend: "Qiskit Aer GPU Tensor-Network Node",
    qubit_count: 28,
    circuit_depth: 142,
    fidelity_pct: 97.6,
    lead_researcher: "Dr. S. K. Chatterjee",
    job_status: "Running Entanglement Sweep",
  },
  {
    id: "qsim-003",
    circuit_code: "NQM-QSIM-2026-7129",
    experiment_title: "Surface Code [[17,1,3]] Stabilizer Parity Syndrome Benchmark",
    algorithm_family: "Quantum Error Correction & Readout Mitigation",
    simulator_backend: "IISc-TIFR Superconducting Transmon 8Q",
    qubit_count: 17,
    circuit_depth: 88,
    fidelity_pct: 96.4,
    lead_researcher: "Dr. Anjali Rao",
    job_status: "Completed Statevector Run",
  },
];

const nqmQkdLinks: NqmQkdTestbedLink[] = [
  {
    id: "qkd-001",
    link_code: "NQM-QKD-2026-3101",
    corridor_name: "Campus Core Data Center <-> Photonics Block Dark Fiber",
    qkd_protocol: "BB84 Decoy-State Fiber QKD",
    optical_distance_km: 18.4,
    secret_key_rate_kbps: 24.8,
    qber_pct: 1.18,
    link_status: "Entangled Link Locked",
  },
  {
    id: "qkd-002",
    link_code: "NQM-QKD-2026-3115",
    corridor_name: "Academic Senate <-> C-DAC Metro POP Entangled Relay",
    qkd_protocol: "E91 Entanglement-Based QKD",
    optical_distance_km: 24.1,
    secret_key_rate_kbps: 15.6,
    qber_pct: 1.62,
    link_status: "Entangled Link Locked",
  },
];

const nqmScholars: NqmQuantumScholar[] = [
  {
    id: "qsch-001",
    scholar_code: "NQM-FEL-2026-301",
    scholar_name: "Siddharth V. Iyengar",
    scholar_track: "NQM Ph.D. Quantum Architecture Scholar",
    department: "Quantum Engineering & Physics",
    apaar_id: "APAAR-2026-884120",
    research_topic: "Fault-Tolerant LDPC Quantum Memory & Statevector MPI Parallelism",
    monthly_stipend_inr: 37000,
    benchmark_fidelity_score: 98.4,
    status: "Circuit Fidelity Verified",
  },
  {
    id: "qsch-002",
    scholar_code: "NQM-FEL-2026-302",
    scholar_name: "Meghna K. Verma",
    scholar_track: "NQM Post-Doctoral Quantum Fellow",
    department: "Applied Photonics & Cryptography",
    apaar_id: "APAAR-2026-884209",
    research_topic: "Decoy-State BB84 Key Distillation & Post-Quantum Hybrid TLS",
    monthly_stipend_inr: 58000,
    benchmark_fidelity_score: 99.1,
    status: "Circuit Fidelity Verified",
  },
  {
    id: "qsch-003",
    scholar_code: "NQM-FEL-2026-303",
    scholar_name: "Pranav D. Joshi",
    scholar_track: "DST Quantum-Enabled M.Tech Fellow",
    department: "Computer Science & Quantum ML",
    apaar_id: "APAAR-2026-884315",
    research_topic: "Quantum Kernel Support Vector Classifiers on C-DAC QSim",
    monthly_stipend_inr: 18500,
    benchmark_fidelity_score: 93.8,
    status: "Active NQM Fellow",
  },
];

const nqmCertificates: NqmQuantumCertificate[] = [
  {
    id: "qcert-001",
    certificate_code: "NQM-CERT-2026-6001",
    scholar_code: "NQM-FEL-2026-301",
    recipient_name: "Siddharth V. Iyengar",
    apaar_id: "APAAR-2026-884120",
    certificate_type: "C-DAC QSim Algorithmic Fidelity Seal",
    qubits_certified: 24,
    issue_date: "2026-11-21",
    qr_payload: "https://dst-nqm.gov.in/verify/NQM-CERT-2026-6001",
    verification_hash: generateHash("NQM-CERT-2026-6001|Siddharth|24Q"),
    status: "Issued Active",
  },
  {
    id: "qcert-002",
    certificate_code: "NQM-CERT-2026-6014",
    scholar_code: "NQM-FEL-2026-302",
    recipient_name: "Meghna K. Verma",
    apaar_id: "APAAR-2026-884209",
    certificate_type: "QKD Optical Security Testbed Credential",
    qubits_certified: 32,
    issue_date: "2026-12-08",
    qr_payload: "https://dst-nqm.gov.in/verify/NQM-CERT-2026-6014",
    verification_hash: generateHash("NQM-CERT-2026-6014|Meghna|QKD32"),
    status: "Issued Active",
  },
];

// Calculations
export function calculateNqmTotalLogicalQubits(circuits: NqmQsimCircuitJob[]): number {
  return circuits.reduce((acc, c) => acc + c.qubit_count, 0);
}

export function calculateNqmAvgQkdKeyRateKbps(links: NqmQkdTestbedLink[]): number {
  if (links.length === 0) return 0;
  const total = links.reduce((acc, l) => acc + l.secret_key_rate_kbps, 0);
  return Number((total / links.length).toFixed(1));
}

export function calculateNqmTotalStipendMonthly(scholars: NqmQuantumScholar[]): number {
  return scholars.reduce((acc, s) => acc + s.monthly_stipend_inr, 0);
}

export function calculateNqmCompletedSimulationsCount(circuits: NqmQsimCircuitJob[]): number {
  return circuits.filter((c) => c.job_status === "Completed Statevector Run").length;
}

export function getNqmSummaryStats(): NqmSummaryStats {
  return {
    spokeCode: nqmSpoke.spoke_code,
    thematicHub: nqmSpoke.thematic_hub,
    maxSimulatedQubits: nqmSpoke.max_simulated_qubits,
    totalLogicalQubitsSimulated: calculateNqmTotalLogicalQubits(nqmCircuits),
    avgQkdKeyRateKbps: calculateNqmAvgQkdKeyRateKbps(nqmQkdLinks),
    totalStipendMonthlyInr: calculateNqmTotalStipendMonthly(nqmScholars),
    completedSimulationsCount: calculateNqmCompletedSimulationsCount(nqmCircuits),
    activeScholarsCount: Math.max(nqmSpoke.active_quantum_scholars, nqmScholars.length),
    naacResearchScore: nqmSpoke.naac_research_score,
    spoke: { ...nqmSpoke },
    circuits: [...nqmCircuits],
    qkdLinks: [...nqmQkdLinks],
    scholars: [...nqmScholars],
    certificates: [...nqmCertificates],
  };
}

// CRUD Operations
export function getNqmSpoke(): NqmThematicSpoke {
  return { ...nqmSpoke };
}

export function updateNqmSpoke(updates: Partial<NqmThematicSpoke>): NqmThematicSpoke {
  nqmSpoke = {
    ...nqmSpoke,
    ...updates,
    updated_at: new Date().toISOString(),
  };
  return { ...nqmSpoke };
}

export function getNqmCircuits(filters?: {
  backend?: NqmSimulatorBackend;
  query?: string;
}): NqmQsimCircuitJob[] {
  return nqmCircuits.filter((job) => {
    if (filters?.backend && job.simulator_backend !== filters.backend) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        job.experiment_title.toLowerCase().includes(q) ||
        job.circuit_code.toLowerCase().includes(q) ||
        job.algorithm_family.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function submitNqmCircuitJob(
  input: Omit<NqmQsimCircuitJob, "id" | "circuit_code" | "created_at" | "updated_at">
): NqmQsimCircuitJob {
  const created: NqmQsimCircuitJob = {
    ...input,
    id: `qsim-${Date.now()}`,
    circuit_code: generateNqmCircuitCode(7200 + nqmCircuits.length),
    created_at: new Date().toISOString(),
  };
  nqmCircuits.unshift(created);
  if (created.qubit_count > nqmSpoke.max_simulated_qubits) {
    nqmSpoke.max_simulated_qubits = created.qubit_count;
  }
  return created;
}

export function updateNqmCircuitStatus(
  circuitCode: string,
  jobStatus: NqmCircuitJobStatus
): NqmQsimCircuitJob | null {
  const idx = nqmCircuits.findIndex((c) => c.circuit_code === circuitCode);
  if (idx === -1) return null;
  nqmCircuits[idx] = {
    ...nqmCircuits[idx],
    job_status: jobStatus,
    updated_at: new Date().toISOString(),
  };
  return nqmCircuits[idx];
}

export function getNqmQkdLinks(filters?: {
  protocol?: NqmQkdProtocol;
  query?: string;
}): NqmQkdTestbedLink[] {
  return nqmQkdLinks.filter((link) => {
    if (filters?.protocol && link.qkd_protocol !== filters.protocol) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        link.corridor_name.toLowerCase().includes(q) ||
        link.link_code.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function provisionNqmQkdLink(
  input: Omit<NqmQkdTestbedLink, "id" | "link_code" | "created_at" | "updated_at">
): NqmQkdTestbedLink {
  const created: NqmQkdTestbedLink = {
    ...input,
    id: `qkd-${Date.now()}`,
    link_code: generateNqmQkdCode(3200 + nqmQkdLinks.length),
    created_at: new Date().toISOString(),
  };
  nqmQkdLinks.unshift(created);
  nqmSpoke.qkd_fiber_span_km = Number(
    (nqmSpoke.qkd_fiber_span_km + created.optical_distance_km).toFixed(2)
  );
  return created;
}

export function updateNqmQkdLinkStatus(
  linkCode: string,
  linkStatus: NqmLinkStatus
): NqmQkdTestbedLink | null {
  const idx = nqmQkdLinks.findIndex((l) => l.link_code === linkCode);
  if (idx === -1) return null;
  nqmQkdLinks[idx] = {
    ...nqmQkdLinks[idx],
    link_status: linkStatus,
    updated_at: new Date().toISOString(),
  };
  return nqmQkdLinks[idx];
}

export function getNqmScholars(filters?: {
  track?: NqmScholarTrack;
  query?: string;
}): NqmQuantumScholar[] {
  return nqmScholars.filter((sch) => {
    if (filters?.track && sch.scholar_track !== filters.track) return false;
    if (filters?.query) {
      const q = filters.query.toLowerCase();
      return (
        sch.scholar_name.toLowerCase().includes(q) ||
        sch.scholar_code.toLowerCase().includes(q) ||
        sch.research_topic.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export function enrollNqmScholar(
  input: Omit<NqmQuantumScholar, "id" | "scholar_code" | "created_at" | "updated_at">
): NqmQuantumScholar {
  const created: NqmQuantumScholar = {
    ...input,
    id: `qsch-${Date.now()}`,
    scholar_code: generateNqmScholarCode(310 + nqmScholars.length),
    created_at: new Date().toISOString(),
  };
  nqmScholars.unshift(created);
  nqmSpoke.active_quantum_scholars += 1;
  return created;
}

export function evaluateNqmScholar(
  scholarCode: string,
  status: NqmScholarStatus
): NqmQuantumScholar | null {
  const idx = nqmScholars.findIndex((s) => s.scholar_code === scholarCode);
  if (idx === -1) return null;
  nqmScholars[idx] = {
    ...nqmScholars[idx],
    status,
    updated_at: new Date().toISOString(),
  };
  return nqmScholars[idx];
}

export function getNqmCertificates(filters?: { scholarCode?: string }): NqmQuantumCertificate[] {
  if (filters?.scholarCode) {
    return nqmCertificates.filter((c) => c.scholar_code === filters.scholarCode);
  }
  return [...nqmCertificates];
}

export function issueNqmCertificate(input: {
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: NqmCertificateType;
  qubits_certified: number;
}): NqmQuantumCertificate {
  const code = generateNqmCertificateCode(6020 + nqmCertificates.length);
  const created: NqmQuantumCertificate = {
    id: `qcert-${Date.now()}`,
    certificate_code: code,
    scholar_code: input.scholar_code,
    recipient_name: input.recipient_name,
    apaar_id: input.apaar_id,
    certificate_type: input.certificate_type,
    qubits_certified: input.qubits_certified,
    issue_date: new Date().toISOString().slice(0, 10),
    qr_payload: `https://dst-nqm.gov.in/verify/${code}`,
    verification_hash: generateHash(`${code}|${input.recipient_name}|${input.apaar_id}`),
    status: "Issued Active",
    created_at: new Date().toISOString(),
  };
  nqmCertificates.unshift(created);
  return created;
}
