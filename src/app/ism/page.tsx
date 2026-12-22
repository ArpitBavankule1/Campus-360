"use client";

import React, { useState, useEffect } from "react";
import {
  IsmSummaryStats,
  IsmEdaVendor,
  IsmLicensePoolStatus,
  IsmFoundryNode,
  IsmTapeoutStage,
  IsmScholarTrack,
  IsmScholarStatus,
  IsmCertificateType,
} from "@/types";
import {
  IsmLabBanner,
  IsmEdaPoolsCard,
  IsmTapeoutsCard,
  IsmScholarsCard,
  IsmCertificateVaultCard,
} from "@/components/ism";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Cpu,
  Server,
  Layers,
  GraduationCap,
  Award,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { getIsmSummaryStats } from "@/lib/ism/ism-engine";

export default function IsmPortalPage() {
  const [stats, setStats] = useState<IsmSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "eda-pools" | "tapeouts" | "scholars" | "certificates"
  >("overview");

  const [showPoolModal, setShowPoolModal] = useState(false);
  const [showTapeoutModal, setShowTapeoutModal] = useState(false);
  const [showScholarModal, setShowScholarModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [poolForm, setPoolForm] = useState({
    tool_suite_name: "",
    eda_vendor: "Synopsys Design & Verification Suite" as IsmEdaVendor,
    seats_licensed: 25,
    target_process_node: "SCL 180nm / 28nm CMOS PDK",
    license_server_uri: "27000@chipin-eda.cdac.in",
  });

  const [tapeoutForm, setTapeoutForm] = useState({
    chip_project_title: "",
    architecture_family: "",
    foundry_node: "SCL Mohali 180nm CMOS MPW" as IsmFoundryNode,
    die_area_mm2: 4.5,
    lead_architect: "Prof. (Dr.) A. V. Kulkarni",
  });

  const [scholarForm, setScholarForm] = useState({
    scholar_name: "",
    scholar_track: "C2S B.Tech VLSI Specialization Track" as IsmScholarTrack,
    department: "Electronics & VLSI Engineering",
    apaar_id: "APAAR-2026-",
    specialization_domain: "",
    monthly_stipend_inr: 18000,
  });

  const [certForm, setCertForm] = useState({
    scholar_code: "ISM-C2S-2026-201",
    recipient_name: "",
    apaar_id: "APAAR-2026-662104",
    certificate_type: "MeitY C2S Silicon Tape-Out Citation" as IsmCertificateType,
    foundry_node_certified: "SCL Mohali 180nm CMOS MPW",
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/ism/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getIsmSummaryStats());
    } catch {
      setStats(getIsmSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleProvisionPool = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ism/eda-pools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(poolForm),
      });
      if (res.ok) {
        setShowPoolModal(false);
        setPoolForm((prev) => ({ ...prev, tool_suite_name: "" }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleUpdatePoolStatus = async (
    pool_code: string,
    pool_status: IsmLicensePoolStatus
  ) => {
    try {
      const res = await fetch("/api/ism/eda-pools", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pool_code, pool_status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleSubmitTapeout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ism/tapeouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tapeoutForm),
      });
      if (res.ok) {
        setShowTapeoutModal(false);
        setTapeoutForm((prev) => ({
          ...prev,
          chip_project_title: "",
          architecture_family: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleAdvanceTapeoutStage = async (
    tapeout_code: string,
    tapeout_stage: IsmTapeoutStage
  ) => {
    try {
      const res = await fetch("/api/ism/tapeouts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tapeout_code, tapeout_stage }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleEnrollScholar = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ism/scholars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scholarForm),
      });
      if (res.ok) {
        setShowScholarModal(false);
        setScholarForm((prev) => ({
          ...prev,
          scholar_name: "",
          specialization_domain: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleEvaluateScholar = async (
    scholar_code: string,
    status: IsmScholarStatus
  ) => {
    try {
      const res = await fetch("/api/ism/scholars", {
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
      const res = await fetch("/api/ism/certificates", {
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

  const currentStats = stats || getIsmSummaryStats();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-500">
            <Cpu className="w-4 h-4" />
            Phase 75 · National Semiconductor &amp; VLSI Gateway
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            India Semiconductor Mission (ISM) &amp; Chips-to-Startup (C2S) Hub
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            ChipIN EDA floating license telemetry, SCL 180nm/28nm MPW shuttle tape-outs, APAAR-linked C2S fellows &amp; silicon citations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchStats} disabled={loading}>
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Sync ChipIN Telemetry
          </Button>
          <Button
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() => setShowTapeoutModal(true)}
          >
            <Layers className="w-3.5 h-3.5 mr-1.5" />
            Submit Tape-Out
          </Button>
        </div>
      </div>

      <IsmLabBanner
        lab={currentStats.lab}
        edaUtilizationPct={currentStats.edaUtilizationPct}
        totalSiliconDieAreaMm2={currentStats.totalSiliconDieAreaMm2}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-emerald-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">ChipIN EDA Seats</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.edaSeatsActive}/{currentStats.edaSeatsTotal}
              </div>
              <div className="text-[11px] text-emerald-500">
                {currentStats.edaUtilizationPct}% active floating utilization
              </div>
            </div>
            <Server className="w-8 h-8 text-emerald-500/60" />
          </CardContent>
        </Card>

        <Card className="border-cyan-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">MPW Silicon Tape-Outs</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.tapeouts.length} SoCs ({currentStats.totalSiliconDieAreaMm2} mm²)
              </div>
              <div className="text-[11px] text-cyan-500">
                {currentStats.tapeoutsReadyCount} Foundry GDSII / Validated
              </div>
            </div>
            <Layers className="w-8 h-8 text-cyan-500/60" />
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">C2S VLSI Stipends</div>
              <div className="text-xl font-bold mt-1">
                ₹{currentStats.totalFellowshipMonthlyInr.toLocaleString("en-IN")}/mo
              </div>
              <div className="text-[11px] text-amber-500">
                {currentStats.scholarsTrainedCount} Trained C2S Engineers
              </div>
            </div>
            <GraduationCap className="w-8 h-8 text-amber-500/60" />
          </CardContent>
        </Card>

        <Card className="border-indigo-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">NAAC VLSI Research</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.naacResearchScore}/100
              </div>
              <div className="text-[11px] text-indigo-400">
                {currentStats.certificates.length} Silicon Citations Issued
              </div>
            </div>
            <Sparkles className="w-8 h-8 text-indigo-400/60" />
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {(
          [
            { id: "overview", label: "Overview" },
            { id: "eda-pools", label: "ChipIN EDA Pools" },
            { id: "tapeouts", label: "ASIC Tape-Outs" },
            { id: "scholars", label: "C2S Scholars" },
            { id: "certificates", label: "Silicon Citations" },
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
          <IsmEdaPoolsCard
            pools={currentStats.edaPools}
            onProvisionClick={() => setShowPoolModal(true)}
            onUpdateStatus={handleUpdatePoolStatus}
          />
          <IsmTapeoutsCard
            tapeouts={currentStats.tapeouts}
            onSubmitClick={() => setShowTapeoutModal(true)}
            onAdvanceStage={handleAdvanceTapeoutStage}
          />
          <IsmScholarsCard
            scholars={currentStats.scholars}
            onEnrollClick={() => setShowScholarModal(true)}
            onEvaluateScholar={handleEvaluateScholar}
          />
          <IsmCertificateVaultCard
            certificates={currentStats.certificates}
            onIssueClick={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "eda-pools" && (
        <IsmEdaPoolsCard
          pools={currentStats.edaPools}
          onProvisionClick={() => setShowPoolModal(true)}
          onUpdateStatus={handleUpdatePoolStatus}
        />
      )}

      {activeTab === "tapeouts" && (
        <IsmTapeoutsCard
          tapeouts={currentStats.tapeouts}
          onSubmitClick={() => setShowTapeoutModal(true)}
          onAdvanceStage={handleAdvanceTapeoutStage}
        />
      )}

      {activeTab === "scholars" && (
        <IsmScholarsCard
          scholars={currentStats.scholars}
          onEnrollClick={() => setShowScholarModal(true)}
          onEvaluateScholar={handleEvaluateScholar}
        />
      )}

      {activeTab === "certificates" && (
        <IsmCertificateVaultCard
          certificates={currentStats.certificates}
          onIssueClick={() => setShowCertModal(true)}
        />
      )}

      {/* Modal 1: Provision EDA Pool */}
      {showPoolModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-emerald-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Server className="w-4 h-4 text-emerald-500" />
                Provision ChipIN EDA License Pool
              </h3>
              <form onSubmit={handleProvisionPool} className="space-y-3">
                <Input
                  placeholder="Tool Suite Name (e.g., Synopsys PrimeTime & Fusion)"
                  value={poolForm.tool_suite_name}
                  onChange={(e) => setPoolForm({ ...poolForm, tool_suite_name: e.target.value })}
                  required
                />
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={poolForm.eda_vendor}
                  onChange={(e) =>
                    setPoolForm({ ...poolForm, eda_vendor: e.target.value as IsmEdaVendor })
                  }
                >
                  <option value="Synopsys Design & Verification Suite">
                    Synopsys Design &amp; Verification Suite
                  </option>
                  <option value="Cadence Virtuoso & Innovus PDK">
                    Cadence Virtuoso &amp; Innovus PDK
                  </option>
                  <option value="Siemens EDA Calibre & Tessent">
                    Siemens EDA Calibre &amp; Tessent
                  </option>
                  <option value="OpenLane / SkyWater Open-Source Flow">
                    OpenLane / SkyWater Open-Source Flow
                  </option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Process Node (e.g., SCL 180nm)"
                    value={poolForm.target_process_node}
                    onChange={(e) =>
                      setPoolForm({ ...poolForm, target_process_node: e.target.value })
                    }
                    required
                  />
                  <Input
                    type="number"
                    placeholder="Seats"
                    value={poolForm.seats_licensed}
                    onChange={(e) =>
                      setPoolForm({ ...poolForm, seats_licensed: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowPoolModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Provision Pool
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 2: Submit MPW Tape-Out */}
      {showTapeoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-cyan-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-500" />
                Submit ASIC / SoC MPW Shuttle Tape-Out
              </h3>
              <form onSubmit={handleSubmitTapeout} className="space-y-3">
                <Input
                  placeholder="Chip Project Title (e.g., Shakti-Edge Motor Controller)"
                  value={tapeoutForm.chip_project_title}
                  onChange={(e) =>
                    setTapeoutForm({ ...tapeoutForm, chip_project_title: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Architecture Family (e.g., 32-bit RISC-V + PWM)"
                  value={tapeoutForm.architecture_family}
                  onChange={(e) =>
                    setTapeoutForm({ ...tapeoutForm, architecture_family: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={tapeoutForm.foundry_node}
                    onChange={(e) =>
                      setTapeoutForm({
                        ...tapeoutForm,
                        foundry_node: e.target.value as IsmFoundryNode,
                      })
                    }
                  >
                    <option value="SCL Mohali 180nm CMOS MPW">SCL Mohali 180nm CMOS MPW</option>
                    <option value="TSMC 65nm / 28nm via Europractice-ISM">
                      TSMC 65nm / 28nm via Europractice-ISM
                    </option>
                    <option value="IITB-SCL Mixed-Signal 180nm">IITB-SCL Mixed-Signal 180nm</option>
                    <option value="FPGA Prototyping & RISC-V Softcore">
                      FPGA Prototyping &amp; RISC-V Softcore
                    </option>
                  </select>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="Die Area (mm2)"
                    value={tapeoutForm.die_area_mm2}
                    onChange={(e) =>
                      setTapeoutForm({ ...tapeoutForm, die_area_mm2: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowTapeoutModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white">
                    Register Tape-Out
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 3: Enroll C2S Scholar */}
      {showScholarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-amber-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-amber-500" />
                Enroll C2S VLSI Fellow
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
                      scholar_track: e.target.value as IsmScholarTrack,
                    })
                  }
                >
                  <option value="C2S B.Tech VLSI Specialization Track">
                    C2S B.Tech VLSI Specialization Track
                  </option>
                  <option value="C2S M.Tech Microelectronics Fellow">
                    C2S M.Tech Microelectronics Fellow
                  </option>
                  <option value="C2S Ph.D. Semiconductor Research Scholar">
                    C2S Ph.D. Semiconductor Research Scholar
                  </option>
                  <option value="ISM ATMP Packaging & Testing Trainee">
                    ISM ATMP Packaging &amp; Testing Trainee
                  </option>
                </select>
                <Input
                  placeholder="VLSI Specialization Domain (e.g., Physical Design & STA)"
                  value={scholarForm.specialization_domain}
                  onChange={(e) =>
                    setScholarForm({ ...scholarForm, specialization_domain: e.target.value })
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

      {/* Modal 4: Issue Silicon Citation */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-indigo-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" />
                Issue C2S Silicon Tape-Out Citation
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
                      certificate_type: e.target.value as IsmCertificateType,
                    })
                  }
                >
                  <option value="MeitY C2S Silicon Tape-Out Citation">
                    MeitY C2S Silicon Tape-Out Citation
                  </option>
                  <option value="ChipIN EDA Full-Custom IC Design Seal">
                    ChipIN EDA Full-Custom IC Design Seal
                  </option>
                  <option value="RISC-V VEGA / SHAKTI SoC Integrator">
                    RISC-V VEGA / SHAKTI SoC Integrator
                  </option>
                  <option value="ISM Semiconductor ATMP Proficiency">
                    ISM Semiconductor ATMP Proficiency
                  </option>
                </select>
                <Input
                  placeholder="Foundry Node Certified"
                  value={certForm.foundry_node_certified}
                  onChange={(e) =>
                    setCertForm({ ...certForm, foundry_node_certified: e.target.value })
                  }
                  required
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowCertModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    Issue Citation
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
