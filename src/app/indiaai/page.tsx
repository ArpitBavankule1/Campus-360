"use client";

import React, { useState, useEffect } from "react";
import {
  IndiaAiSummaryStats,
  IndiaAiAcceleratorModel,
  IndiaAiQueueStatus,
  IndiaAiFellowshipTrack,
  IndiaAiFellowStatus,
  IndiaAiDatasetSector,
  IndiaAiCertificateType,
} from "@/types";
import {
  IndiaAiNodeBanner,
  IndiaAiGpuClusterCard,
  IndiaAiFellowsCard,
  IndiaAiAikoshDatasetsCard,
  IndiaAiCertificateVaultCard,
} from "@/components/indiaai";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Cpu,
  Server,
  GraduationCap,
  Database,
  Award,
  RefreshCw,
  Gauge,
  Sparkles,
} from "lucide-react";
import { getIndiaAiSummaryStats } from "@/lib/indiaai/indiaai-engine";

export default function IndiaAiPortalPage() {
  const [stats, setStats] = useState<IndiaAiSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "allocations" | "fellows" | "datasets" | "certificates"
  >("overview");

  const [showAllocModal, setShowAllocModal] = useState(false);
  const [showFellowModal, setShowFellowModal] = useState(false);
  const [showDatasetModal, setShowDatasetModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [allocForm, setAllocForm] = useState({
    cluster_partition_name: "param-siddhi-h100-node",
    accelerator_model: "NVIDIA H100 80GB SXM5" as IndiaAiAcceleratorModel,
    gpu_count: 8,
    vram_gb: 640,
    assigned_project: "",
    principal_investigator: "",
    hours_allocated: 12000,
  });

  const [fellowForm, setFellowForm] = useState({
    scholar_name: "",
    fellowship_track: "INDIAai B.Tech Undergraduate Fellow" as IndiaAiFellowshipTrack,
    department: "Artificial Intelligence & Data Science",
    apaar_id: "APAAR-2026-",
    research_problem_statement: "",
    monthly_fellowship_inr: 25000,
    benchmark_score: 91,
  });

  const [datasetForm, setDatasetForm] = useState({
    title: "",
    domain_sector: "Bhashini Indic NLP & Speech" as IndiaAiDatasetSector,
    indic_languages_supported: "Hindi, Marathi, Tamil",
    records_count: 65000,
    license_type: "India Open Government License (IODL)",
  });

  const [certForm, setCertForm] = useState({
    fellow_code: "INDIAAI-FEL-2026-101",
    recipient_name: "",
    apaar_id: "APAAR-2026-774120",
    certificate_type: "INDIAai National AI Fellowship Award" as IndiaAiCertificateType,
    gpu_hours_certified: 2400,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/indiaai/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getIndiaAiSummaryStats());
    } catch {
      setStats(getIndiaAiSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleCreateAllocation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/indiaai/allocations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(allocForm),
      });
      if (res.ok) {
        setShowAllocModal(false);
        setAllocForm((prev) => ({
          ...prev,
          assigned_project: "",
          principal_investigator: "",
        }));
        await fetchStats();
      }
    } catch {
      // handled cleanly via UI refresh
    }
  };

  const handleUpdateQueueStatus = async (
    allocation_code: string,
    queue_status: IndiaAiQueueStatus
  ) => {
    try {
      const res = await fetch("/api/indiaai/allocations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allocation_code, queue_status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore network error
    }
  };

  const handleEnrollFellow = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/indiaai/fellows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fellowForm),
      });
      if (res.ok) {
        setShowFellowModal(false);
        setFellowForm((prev) => ({
          ...prev,
          scholar_name: "",
          research_problem_statement: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleEvaluateFellow = async (
    fellow_code: string,
    status: IndiaAiFellowStatus
  ) => {
    try {
      const res = await fetch("/api/indiaai/fellows", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fellow_code, status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handlePublishDataset = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/indiaai/datasets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datasetForm),
      });
      if (res.ok) {
        setShowDatasetModal(false);
        setDatasetForm((prev) => ({ ...prev, title: "" }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/indiaai/certificates", {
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

  const currentStats = stats || getIndiaAiSummaryStats();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-500">
            <Cpu className="w-4 h-4" />
            Phase 74 · National AI &amp; Supercomputing Gateway
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            INDIAai &amp; PARAM Supercomputing (NSM / YUVAi) Hub
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            AIRAWAT / PARAM Slurm GPU quotas, APAAR-linked INDIAai fellowships, AIKosh sovereign datasets &amp; verified compute seals
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchStats} disabled={loading}>
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Sync NSM Telemetry
          </Button>
          <Button
            size="sm"
            className="bg-cyan-600 hover:bg-cyan-700 text-white"
            onClick={() => setShowAllocModal(true)}
          >
            <Server className="w-3.5 h-3.5 mr-1.5" />
            Allocate GPU Slice
          </Button>
        </div>
      </div>

      <IndiaAiNodeBanner
        node={currentStats.node}
        gpuUtilizationPct={currentStats.gpuUtilizationPct}
        totalVramTb={currentStats.totalVramTb}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-cyan-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Sanctioned GPU-Hours</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.totalGpuHoursSanctioned.toLocaleString()}
              </div>
              <div className="text-[11px] text-cyan-500">
                {currentStats.gpuHoursUtilized.toLocaleString()} hrs utilized ({currentStats.gpuUtilizationPct}%)
              </div>
            </div>
            <Gauge className="w-8 h-8 text-cyan-500/60" />
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">INDIAai Fellow Stipends</div>
              <div className="text-xl font-bold mt-1">
                ₹{currentStats.totalFellowshipOutlayMonthly.toLocaleString("en-IN")}/mo
              </div>
              <div className="text-[11px] text-amber-500">
                {currentStats.fellowsFundedCount} Active National Scholars
              </div>
            </div>
            <GraduationCap className="w-8 h-8 text-amber-500/60" />
          </CardContent>
        </Card>

        <Card className="border-emerald-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">AIKosh Datasets</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.aikoshDatasetsPublished} Published
              </div>
              <div className="text-[11px] text-emerald-500">
                {currentStats.datasets.length} Sovereign Corpora Tracked
              </div>
            </div>
            <Database className="w-8 h-8 text-emerald-500/60" />
          </CardContent>
        </Card>

        <Card className="border-indigo-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">NAAC AI Innovation</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.naacInnovationScore}/100
              </div>
              <div className="text-[11px] text-indigo-400">
                {currentStats.certificates.length} Compute Seals Issued
              </div>
            </div>
            <Sparkles className="w-8 h-8 text-indigo-400/60" />
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {(
          [
            { id: "overview", label: "Overview" },
            { id: "allocations", label: "GPU Allocations" },
            { id: "fellows", label: "INDIAai Fellows" },
            { id: "datasets", label: "AIKosh Datasets" },
            { id: "certificates", label: "Compute Seals" },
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

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <IndiaAiGpuClusterCard
            allocations={currentStats.allocations}
            onAllocateClick={() => setShowAllocModal(true)}
            onUpdateStatus={handleUpdateQueueStatus}
          />
          <IndiaAiFellowsCard
            fellows={currentStats.fellows}
            onEnrollClick={() => setShowFellowModal(true)}
            onEvaluateFellow={handleEvaluateFellow}
          />
          <IndiaAiAikoshDatasetsCard
            datasets={currentStats.datasets}
            onPublishClick={() => setShowDatasetModal(true)}
          />
          <IndiaAiCertificateVaultCard
            certificates={currentStats.certificates}
            onIssueClick={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "allocations" && (
        <IndiaAiGpuClusterCard
          allocations={currentStats.allocations}
          onAllocateClick={() => setShowAllocModal(true)}
          onUpdateStatus={handleUpdateQueueStatus}
        />
      )}

      {activeTab === "fellows" && (
        <IndiaAiFellowsCard
          fellows={currentStats.fellows}
          onEnrollClick={() => setShowFellowModal(true)}
          onEvaluateFellow={handleEvaluateFellow}
        />
      )}

      {activeTab === "datasets" && (
        <IndiaAiAikoshDatasetsCard
          datasets={currentStats.datasets}
          onPublishClick={() => setShowDatasetModal(true)}
        />
      )}

      {activeTab === "certificates" && (
        <IndiaAiCertificateVaultCard
          certificates={currentStats.certificates}
          onIssueClick={() => setShowCertModal(true)}
        />
      )}

      {/* Modal 1: Allocate GPU Slice */}
      {showAllocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-cyan-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-500" />
                Allocate PARAM / AIRAWAT GPU Partition
              </h3>
              <form onSubmit={handleCreateAllocation} className="space-y-3">
                <Input
                  placeholder="Research Project Title (e.g., Indic Speech ASR v2)"
                  value={allocForm.assigned_project}
                  onChange={(e) =>
                    setAllocForm({ ...allocForm, assigned_project: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Principal Investigator (e.g., Dr. S. Nair)"
                  value={allocForm.principal_investigator}
                  onChange={(e) =>
                    setAllocForm({ ...allocForm, principal_investigator: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={allocForm.accelerator_model}
                    onChange={(e) =>
                      setAllocForm({
                        ...allocForm,
                        accelerator_model: e.target.value as IndiaAiAcceleratorModel,
                      })
                    }
                  >
                    <option value="NVIDIA H100 80GB SXM5">NVIDIA H100 80GB SXM5</option>
                    <option value="NVIDIA A100 80GB NVLink">NVIDIA A100 80GB NVLink</option>
                    <option value="NVIDIA L40S Inference Node">NVIDIA L40S Inference Node</option>
                    <option value="C-DAC VEGA / Rudra AI Accelerator">
                      C-DAC VEGA / Rudra AI Accelerator
                    </option>
                  </select>
                  <Input
                    type="number"
                    placeholder="GPU-Hours"
                    value={allocForm.hours_allocated}
                    onChange={(e) =>
                      setAllocForm({ ...allocForm, hours_allocated: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowAllocModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white">
                    Create Allocation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 2: Enroll Fellow */}
      {showFellowModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-amber-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-amber-500" />
                Nominate INDIAai / YUVAi Fellow
              </h3>
              <form onSubmit={handleEnrollFellow} className="space-y-3">
                <Input
                  placeholder="Scholar Full Name"
                  value={fellowForm.scholar_name}
                  onChange={(e) =>
                    setFellowForm({ ...fellowForm, scholar_name: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Department"
                    value={fellowForm.department}
                    onChange={(e) =>
                      setFellowForm({ ...fellowForm, department: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="APAAR ID"
                    value={fellowForm.apaar_id}
                    onChange={(e) =>
                      setFellowForm({ ...fellowForm, apaar_id: e.target.value })
                    }
                    required
                  />
                </div>
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={fellowForm.fellowship_track}
                  onChange={(e) =>
                    setFellowForm({
                      ...fellowForm,
                      fellowship_track: e.target.value as IndiaAiFellowshipTrack,
                    })
                  }
                >
                  <option value="INDIAai B.Tech Undergraduate Fellow">
                    INDIAai B.Tech Undergraduate Fellow
                  </option>
                  <option value="INDIAai M.Tech Postgraduate Fellow">
                    INDIAai M.Tech Postgraduate Fellow
                  </option>
                  <option value="INDIAai Doctoral Ph.D. Fellow">
                    INDIAai Doctoral Ph.D. Fellow
                  </option>
                  <option value="YUVAi National Youth AI Innovator">
                    YUVAi National Youth AI Innovator
                  </option>
                </select>
                <Input
                  placeholder="Problem Statement / Model Deliverable"
                  value={fellowForm.research_problem_statement}
                  onChange={(e) =>
                    setFellowForm({
                      ...fellowForm,
                      research_problem_statement: e.target.value,
                    })
                  }
                  required
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowFellowModal(false)}>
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

      {/* Modal 3: Publish AIKosh Dataset */}
      {showDatasetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-emerald-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-500" />
                Publish Sovereign Dataset to AIKosh
              </h3>
              <form onSubmit={handlePublishDataset} className="space-y-3">
                <Input
                  placeholder="Dataset Title"
                  value={datasetForm.title}
                  onChange={(e) => setDatasetForm({ ...datasetForm, title: e.target.value })}
                  required
                />
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={datasetForm.domain_sector}
                  onChange={(e) =>
                    setDatasetForm({
                      ...datasetForm,
                      domain_sector: e.target.value as IndiaAiDatasetSector,
                    })
                  }
                >
                  <option value="Bhashini Indic NLP & Speech">Bhashini Indic NLP &amp; Speech</option>
                  <option value="Precision Agriculture & Crop Vision">
                    Precision Agriculture &amp; Crop Vision
                  </option>
                  <option value="Public Healthcare & Rural Radiology">
                    Public Healthcare &amp; Rural Radiology
                  </option>
                  <option value="Smart Governance & Legal AI">Smart Governance &amp; Legal AI</option>
                  <option value="Climate Modelling & Monsoon Forecasting">
                    Climate Modelling &amp; Monsoon Forecasting
                  </option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Indic Languages"
                    value={datasetForm.indic_languages_supported}
                    onChange={(e) =>
                      setDatasetForm({
                        ...datasetForm,
                        indic_languages_supported: e.target.value,
                      })
                    }
                    required
                  />
                  <Input
                    type="number"
                    placeholder="Records Count"
                    value={datasetForm.records_count}
                    onChange={(e) =>
                      setDatasetForm({
                        ...datasetForm,
                        records_count: Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowDatasetModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Publish Dataset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 4: Issue Compute Seal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-indigo-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" />
                Issue NSM Compute Seal / Fellowship Award
              </h3>
              <form onSubmit={handleIssueCertificate} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Fellow Code"
                    value={certForm.fellow_code}
                    onChange={(e) =>
                      setCertForm({ ...certForm, fellow_code: e.target.value })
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
                      certificate_type: e.target.value as IndiaAiCertificateType,
                    })
                  }
                >
                  <option value="INDIAai National AI Fellowship Award">
                    INDIAai National AI Fellowship Award
                  </option>
                  <option value="NSM PARAM Supercomputing Compute Seal">
                    NSM PARAM Supercomputing Compute Seal
                  </option>
                  <option value="AIKosh Sovereign Dataset Contributor">
                    AIKosh Sovereign Dataset Contributor
                  </option>
                  <option value="MeitY YUVAi Innovation Citation">
                    MeitY YUVAi Innovation Citation
                  </option>
                </select>
                <Input
                  type="number"
                  placeholder="Certified GPU Hours"
                  value={certForm.gpu_hours_certified}
                  onChange={(e) =>
                    setCertForm({
                      ...certForm,
                      gpu_hours_certified: Number(e.target.value),
                    })
                  }
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowCertModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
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
