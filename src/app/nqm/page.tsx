"use client";

import React, { useState, useEffect } from "react";
import {
  NqmSummaryStats,
  NqmSimulatorBackend,
  NqmCircuitJobStatus,
  NqmQkdProtocol,
  NqmLinkStatus,
  NqmScholarTrack,
  NqmScholarStatus,
  NqmCertificateType,
} from "@/types";
import {
  NqmSpokeBanner,
  NqmQsimCircuitsCard,
  NqmQkdTestbedsCard,
  NqmScholarsCard,
  NqmCertificateVaultCard,
} from "@/components/nqm";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Atom,
  Cpu,
  Radio,
  GraduationCap,
  Award,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { getNqmSummaryStats } from "@/lib/nqm/nqm-engine";

export default function NqmPortalPage() {
  const [stats, setStats] = useState<NqmSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "circuits" | "qkd-links" | "scholars" | "certificates"
  >("overview");

  const [showCircuitModal, setShowCircuitModal] = useState(false);
  const [showQkdModal, setShowQkdModal] = useState(false);
  const [showScholarModal, setShowScholarModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [circuitForm, setCircuitForm] = useState({
    experiment_title: "",
    algorithm_family: "",
    simulator_backend: "C-DAC QSim MPI Statevector Cluster" as NqmSimulatorBackend,
    qubit_count: 20,
    circuit_depth: 120,
    lead_researcher: "Prof. (Dr.) N. Ramanathan",
  });

  const [qkdForm, setQkdForm] = useState({
    corridor_name: "",
    qkd_protocol: "BB84 Decoy-State Fiber QKD" as NqmQkdProtocol,
    optical_distance_km: 15,
    secret_key_rate_kbps: 21.4,
    qber_pct: 1.25,
  });

  const [scholarForm, setScholarForm] = useState({
    scholar_name: "",
    scholar_track: "NQM Ph.D. Quantum Architecture Scholar" as NqmScholarTrack,
    department: "Quantum Engineering & Physics",
    apaar_id: "APAAR-2026-",
    research_topic: "",
    monthly_stipend_inr: 37000,
  });

  const [certForm, setCertForm] = useState({
    scholar_code: "NQM-FEL-2026-301",
    recipient_name: "",
    apaar_id: "APAAR-2026-884120",
    certificate_type: "DST NQM Quantum Computing Citation" as NqmCertificateType,
    qubits_certified: 24,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/nqm/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getNqmSummaryStats());
    } catch {
      setStats(getNqmSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleSubmitCircuit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nqm/circuits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(circuitForm),
      });
      if (res.ok) {
        setShowCircuitModal(false);
        setCircuitForm((prev) => ({
          ...prev,
          experiment_title: "",
          algorithm_family: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleUpdateCircuitStatus = async (
    circuit_code: string,
    job_status: NqmCircuitJobStatus
  ) => {
    try {
      const res = await fetch("/api/nqm/circuits", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ circuit_code, job_status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleProvisionQkd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nqm/qkd-links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(qkdForm),
      });
      if (res.ok) {
        setShowQkdModal(false);
        setQkdForm((prev) => ({ ...prev, corridor_name: "" }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleUpdateQkdStatus = async (link_code: string, link_status: NqmLinkStatus) => {
    try {
      const res = await fetch("/api/nqm/qkd-links", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link_code, link_status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleEnrollScholar = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nqm/scholars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scholarForm),
      });
      if (res.ok) {
        setShowScholarModal(false);
        setScholarForm((prev) => ({
          ...prev,
          scholar_name: "",
          research_topic: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleEvaluateScholar = async (
    scholar_code: string,
    status: NqmScholarStatus
  ) => {
    try {
      const res = await fetch("/api/nqm/scholars", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scholar_code, status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nqm/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        setCertForm((prev) => ({ ...prev, recipient_name: "" }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const currentStats = stats || getNqmSummaryStats();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-500">
            <Atom className="w-4 h-4" />
            Phase 76 · National Quantum Computing &amp; QKD Gateway
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            National Quantum Mission (NQM) &amp; QSim Hub
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            C-DAC QSim MPI statevector clusters, BB84/E91 optical QKD testbeds, APAAR-linked NQM scholars &amp; quantum proficiency seals
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchStats} disabled={loading}>
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Sync QSim Telemetry
          </Button>
          <Button
            size="sm"
            className="bg-violet-600 hover:bg-violet-700 text-white"
            onClick={() => setShowCircuitModal(true)}
          >
            <Atom className="w-3.5 h-3.5 mr-1.5" />
            Submit QSim Job
          </Button>
        </div>
      </div>

      <NqmSpokeBanner
        spoke={currentStats.spoke}
        avgQkdKeyRateKbps={currentStats.avgQkdKeyRateKbps}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-violet-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Total Qubits Simulated</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.totalLogicalQubitsSimulated} Logical Qubits
              </div>
              <div className="text-[11px] text-violet-400">
                {currentStats.completedSimulationsCount} Statevector Runs Completed
              </div>
            </div>
            <Cpu className="w-8 h-8 text-violet-500/60" />
          </CardContent>
        </Card>

        <Card className="border-cyan-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">QKD Secret Key Rate</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.avgQkdKeyRateKbps} kbps
              </div>
              <div className="text-[11px] text-cyan-500">
                {currentStats.qkdLinks.length} Entangled Testbed Links
              </div>
            </div>
            <Radio className="w-8 h-8 text-cyan-500/60" />
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">NQM Fellow Stipends</div>
              <div className="text-xl font-bold mt-1">
                ₹{currentStats.totalStipendMonthlyInr.toLocaleString("en-IN")}/mo
              </div>
              <div className="text-[11px] text-amber-500">
                {currentStats.activeScholarsCount} Quantum Research Scholars
              </div>
            </div>
            <GraduationCap className="w-8 h-8 text-amber-500/60" />
          </CardContent>
        </Card>

        <Card className="border-fuchsia-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">NAAC Quantum Index</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.naacResearchScore}/100
              </div>
              <div className="text-[11px] text-fuchsia-400">
                {currentStats.certificates.length} Quantum Seals Issued
              </div>
            </div>
            <Sparkles className="w-8 h-8 text-fuchsia-400/60" />
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {(
          [
            { id: "overview", label: "Overview" },
            { id: "circuits", label: "QSim Circuits" },
            { id: "qkd-links", label: "QKD Testbeds" },
            { id: "scholars", label: "NQM Fellows" },
            { id: "certificates", label: "Quantum Seals" },
          ] as const
        ).map((tab) => (
          <Button
            key={tab.id}
            size="sm"
            variant={activeTab === tab.id ? "default" : "ghost"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-6">
          <NqmQsimCircuitsCard
            circuits={currentStats.circuits}
            onSubmitClick={() => setShowCircuitModal(true)}
            onUpdateStatus={handleUpdateCircuitStatus}
          />
          <NqmQkdTestbedsCard
            links={currentStats.qkdLinks}
            onProvisionClick={() => setShowQkdModal(true)}
            onUpdateStatus={handleUpdateQkdStatus}
          />
          <NqmScholarsCard
            scholars={currentStats.scholars}
            onEnrollClick={() => setShowScholarModal(true)}
            onEvaluateScholar={handleEvaluateScholar}
          />
          <NqmCertificateVaultCard
            certificates={currentStats.certificates}
            onIssueClick={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "circuits" && (
        <NqmQsimCircuitsCard
          circuits={currentStats.circuits}
          onSubmitClick={() => setShowCircuitModal(true)}
          onUpdateStatus={handleUpdateCircuitStatus}
        />
      )}

      {activeTab === "qkd-links" && (
        <NqmQkdTestbedsCard
          links={currentStats.qkdLinks}
          onProvisionClick={() => setShowQkdModal(true)}
          onUpdateStatus={handleUpdateQkdStatus}
        />
      )}

      {activeTab === "scholars" && (
        <NqmScholarsCard
          scholars={currentStats.scholars}
          onEnrollClick={() => setShowScholarModal(true)}
          onEvaluateScholar={handleEvaluateScholar}
        />
      )}

      {activeTab === "certificates" && (
        <NqmCertificateVaultCard
          certificates={currentStats.certificates}
          onIssueClick={() => setShowCertModal(true)}
        />
      )}

      {/* Modal 1: Submit QSim Job */}
      {showCircuitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-violet-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Atom className="w-4 h-4 text-violet-500" />
                Submit QSim / NISQ Circuit Experiment
              </h3>
              <form onSubmit={handleSubmitCircuit} className="space-y-3">
                <Input
                  placeholder="Experiment Title (e.g., Shor Modular Exponentiation Benchmark)"
                  value={circuitForm.experiment_title}
                  onChange={(e) =>
                    setCircuitForm({ ...circuitForm, experiment_title: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Algorithm Family (e.g., VQE / QAOA / Grover)"
                  value={circuitForm.algorithm_family}
                  onChange={(e) =>
                    setCircuitForm({ ...circuitForm, algorithm_family: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={circuitForm.simulator_backend}
                    onChange={(e) =>
                      setCircuitForm({
                        ...circuitForm,
                        simulator_backend: e.target.value as NqmSimulatorBackend,
                      })
                    }
                  >
                    <option value="C-DAC QSim MPI Statevector Cluster">
                      C-DAC QSim MPI Statevector Cluster
                    </option>
                    <option value="IISc-TIFR Superconducting Transmon 8Q">
                      IISc-TIFR Superconducting Transmon 8Q
                    </option>
                    <option value="Qiskit Aer GPU Tensor-Network Node">
                      Qiskit Aer GPU Tensor-Network Node
                    </option>
                    <option value="Photonic Boson-Sampling Simulator">
                      Photonic Boson-Sampling Simulator
                    </option>
                  </select>
                  <Input
                    type="number"
                    placeholder="Qubit Count"
                    value={circuitForm.qubit_count}
                    onChange={(e) =>
                      setCircuitForm({ ...circuitForm, qubit_count: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowCircuitModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white">
                    Launch Job
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 2: Provision QKD Link */}
      {showQkdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-cyan-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyan-500" />
                Provision QKD Optical Testbed Link
              </h3>
              <form onSubmit={handleProvisionQkd} className="space-y-3">
                <Input
                  placeholder="Optical Corridor Name"
                  value={qkdForm.corridor_name}
                  onChange={(e) => setQkdForm({ ...qkdForm, corridor_name: e.target.value })}
                  required
                />
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={qkdForm.qkd_protocol}
                  onChange={(e) =>
                    setQkdForm({ ...qkdForm, qkd_protocol: e.target.value as NqmQkdProtocol })
                  }
                >
                  <option value="BB84 Decoy-State Fiber QKD">BB84 Decoy-State Fiber QKD</option>
                  <option value="E91 Entanglement-Based QKD">E91 Entanglement-Based QKD</option>
                  <option value="CV-QKD Gaussian Modulated Link">
                    CV-QKD Gaussian Modulated Link
                  </option>
                  <option value="ISRO-NQM Free-Space Satellite Downlink">
                    ISRO-NQM Free-Space Satellite Downlink
                  </option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="Distance (km)"
                    value={qkdForm.optical_distance_km}
                    onChange={(e) =>
                      setQkdForm({ ...qkdForm, optical_distance_km: Number(e.target.value) })
                    }
                  />
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="Secret Key Rate (kbps)"
                    value={qkdForm.secret_key_rate_kbps}
                    onChange={(e) =>
                      setQkdForm({ ...qkdForm, secret_key_rate_kbps: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowQkdModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white">
                    Provision Link
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 3: Enroll NQM Fellow */}
      {showScholarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-amber-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-amber-500" />
                Nominate NQM Quantum Fellow
              </h3>
              <form onSubmit={handleEnrollScholar} className="space-y-3">
                <Input
                  placeholder="Scholar Full Name"
                  value={scholarForm.scholar_name}
                  onChange={(e) =>
                    setScholarForm({ ...scholarForm, scholar_name: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Department"
                    value={scholarForm.department}
                    onChange={(e) =>
                      setScholarForm({ ...scholarForm, department: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="APAAR ID"
                    value={scholarForm.apaar_id}
                    onChange={(e) =>
                      setScholarForm({ ...scholarForm, apaar_id: e.target.value })
                    }
                    required
                  />
                </div>
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={scholarForm.scholar_track}
                  onChange={(e) =>
                    setScholarForm({
                      ...scholarForm,
                      scholar_track: e.target.value as NqmScholarTrack,
                    })
                  }
                >
                  <option value="NQM Post-Doctoral Quantum Fellow">
                    NQM Post-Doctoral Quantum Fellow
                  </option>
                  <option value="NQM Ph.D. Quantum Architecture Scholar">
                    NQM Ph.D. Quantum Architecture Scholar
                  </option>
                  <option value="DST Quantum-Enabled M.Tech Fellow">
                    DST Quantum-Enabled M.Tech Fellow
                  </option>
                  <option value="UG Quantum Information Research Intern">
                    UG Quantum Information Research Intern
                  </option>
                </select>
                <Input
                  placeholder="Quantum Research Topic"
                  value={scholarForm.research_topic}
                  onChange={(e) =>
                    setScholarForm({ ...scholarForm, research_topic: e.target.value })
                  }
                  required
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowScholarModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Enroll Scholar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 4: Issue Quantum Seal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-fuchsia-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Award className="w-4 h-4 text-fuchsia-400" />
                Issue NQM Quantum Proficiency Seal
              </h3>
              <form onSubmit={handleIssueCertificate} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Scholar Code"
                    value={certForm.scholar_code}
                    onChange={(e) =>
                      setCertForm({ ...certForm, scholar_code: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="APAAR ID"
                    value={certForm.apaar_id}
                    onChange={(e) => setCertForm({ ...certForm, apaar_id: e.target.value })}
                    required
                  />
                </div>
                <Input
                  placeholder="Recipient Full Name"
                  value={certForm.recipient_name}
                  onChange={(e) =>
                    setCertForm({ ...certForm, recipient_name: e.target.value })
                  }
                  required
                />
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={certForm.certificate_type}
                  onChange={(e) =>
                    setCertForm({
                      ...certForm,
                      certificate_type: e.target.value as NqmCertificateType,
                    })
                  }
                >
                  <option value="DST NQM Quantum Computing Citation">
                    DST NQM Quantum Computing Citation
                  </option>
                  <option value="C-DAC QSim Algorithmic Fidelity Seal">
                    C-DAC QSim Algorithmic Fidelity Seal
                  </option>
                  <option value="QKD Optical Security Testbed Credential">
                    QKD Optical Security Testbed Credential
                  </option>
                  <option value="NISQ Error-Mitigation Research Award">
                    NISQ Error-Mitigation Research Award
                  </option>
                </select>
                <Input
                  type="number"
                  placeholder="Qubits Certified"
                  value={certForm.qubits_certified}
                  onChange={(e) =>
                    setCertForm({ ...certForm, qubits_certified: Number(e.target.value) })
                  }
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowCertModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white">
                    Issue Seal
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
