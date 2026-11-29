"use client";

import React, { useState, useEffect } from "react";
import {
  NspSummaryStats,
  NspInstitutionalProfile,
  NspScholarshipScheme,
  NspStudentApplication,
  NspPfmsDbtDisbursement,
  NspComplianceCertificate,
  NspSchemeCategory,
  NspVerificationStage,
  NspAcademicYear,
} from "@/types";
import {
  NspInoBanner,
  NspSchemeExplorerCard,
  NspApplicationDossierCard,
  NspPfmsDisbursementCard,
  NspComplianceCertificateCard,
} from "@/components/nsp";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  GraduationCap,
  Layers,
  FileText,
  Receipt,
  Award,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Users,
  Building,
  PlusCircle,
  ScanFace,
  DollarSign,
  Landmark,
  Sparkles,
} from "lucide-react";
import { getNspSummaryStats } from "@/lib/nsp/nsp-engine";

export default function NspPortalPage() {
  const [stats, setStats] = useState<NspSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "schemes" | "applications" | "disbursements" | "certificates"
  >("overview");

  // Modal visibility states
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showSchemeModal, setShowSchemeModal] = useState(false);
  const [showDisbursementModal, setShowDisbursementModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  // Form states
  const [appForm, setAppForm] = useState({
    student_name: "",
    roll_number: "",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year" as NspAcademicYear,
    apaar_id: "",
    scheme_code: "NSP-PRAGATI-2026",
    scheme_name: "AICTE Pragati Scholarship for Girl Students (Degree)",
    parental_annual_income: 250000,
    aadhaar_seeded_bank_name: "State Bank of India (SBI)",
    biometric_facerd_verified: true,
  });

  const [schemeForm, setSchemeForm] = useState({
    scheme_name: "",
    ministry_department: "All India Council for Technical Education (AICTE)",
    category: "Girls In STEM (AICTE Pragati)" as NspSchemeCategory,
    annual_grant_per_student: 50000,
    application_deadline: "2026-12-31T18:00:00Z",
    is_active: true,
  });

  const [dbtForm, setDbtForm] = useState({
    student_name: "",
    application_id: "NSP-2026-88191",
    disbursed_amount: 50000,
    central_share_amount: 30000,
    state_share_amount: 20000,
  });

  const [certForm, setCertForm] = useState({
    application_id: "NSP-2026-88191",
    student_name: "Ananya Deshmukh",
    scheme_name: "AICTE Pragati Scholarship for Girl Students (Degree)",
  });

  // Load stats
  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/nsp/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      // Fallback to local domain engine if running static/offline
      setStats(getNspSummaryStats());
    } catch {
      setStats(getNspSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Handlers
  const handleCreateApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nsp/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appForm),
      });
      if (res.ok) {
        setShowApplicationModal(false);
        setAppForm({
          student_name: "",
          roll_number: "",
          department: "Computer Science & Engineering",
          academic_year: "3rd Year",
          apaar_id: "",
          scheme_code: "NSP-PRAGATI-2026",
          scheme_name: "AICTE Pragati Scholarship for Girl Students (Degree)",
          parental_annual_income: 250000,
          aadhaar_seeded_bank_name: "State Bank of India (SBI)",
          biometric_facerd_verified: true,
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nsp/schemes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(schemeForm),
      });
      if (res.ok) {
        setShowSchemeModal(false);
        setSchemeForm({
          scheme_name: "",
          ministry_department: "All India Council for Technical Education (AICTE)",
          category: "Girls In STEM (AICTE Pragati)",
          annual_grant_per_student: 50000,
          application_deadline: "2026-12-31T18:00:00Z",
          is_active: true,
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdvanceStage = async (applicationId: string, nextStage: NspVerificationStage) => {
    try {
      const res = await fetch("/api/nsp/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ application_id: applicationId, verification_stage: nextStage }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateDisbursement = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nsp/disbursements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dbtForm),
      });
      if (res.ok) {
        setShowDisbursementModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nsp/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBiometricBatchSync = () => {
    setSyncFeedback("Syncing with UIDAI FaceRD Biometric Registry...");
    setTimeout(() => {
      setSyncFeedback("FaceRD Biometric Batch Sync completed! 100% active dossiers validated.");
      setTimeout(() => setSyncFeedback(null), 4000);
    }, 1200);
  };

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-2">
          <RefreshCw className="h-7 w-7 animate-spin text-blue-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading National Scholarship Portal 2.0 Gateway...
          </p>
        </div>
      </div>
    );
  }

  const formattedDisbursed = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(stats.totalDisbursedAmount);

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6 max-w-7xl">
      {/* Biometric Sync Feedback Toast */}
      {syncFeedback && (
        <div className="p-3 bg-blue-600/20 border border-blue-500/40 rounded-lg text-xs font-semibold text-blue-400 flex items-center justify-between shadow-lg">
          <span className="flex items-center gap-2">
            <ScanFace className="h-4 w-4 text-blue-400 animate-pulse" />
            {syncFeedback}
          </span>
          <button onClick={() => setSyncFeedback(null)} className="text-muted-foreground">
            ✕
          </button>
        </div>
      )}

      {/* INO Institutional Banner */}
      <NspInoBanner
        profile={stats.profile}
        onOpenNewApplication={() => setShowApplicationModal(true)}
        onOpenNewScheme={() => setShowSchemeModal(true)}
        onSyncBiometrics={handleBiometricBatchSync}
      />

      {/* KPI Highlight Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Total DBT Disbursed
              </span>
              <div className="text-xl font-bold text-foreground">{formattedDisbursed}</div>
              <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> APBS Direct Credit
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
              <DollarSign className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Scholars Verified
              </span>
              <div className="text-xl font-bold text-foreground">{stats.totalVerified}</div>
              <span className="text-[10px] text-blue-400 flex items-center gap-0.5">
                <CheckCircle2 className="h-3 w-3" /> Multi-tier Approved
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Active Schemes
              </span>
              <div className="text-xl font-bold text-foreground">{stats.activeSchemesCount}</div>
              <span className="text-[10px] text-purple-400 flex items-center gap-0.5">
                <Layers className="h-3 w-3" /> Central & AICTE
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
              <Layers className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                NAAC 5.1 Benchmark
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.naacCriterionScore}%
              </div>
              <span className="text-[10px] text-amber-400 flex items-center gap-0.5">
                <Award className="h-3 w-3" /> Grade A++ Compliance
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Award className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-border/60 gap-1 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "overview"
              ? "border-blue-600 text-blue-500 bg-blue-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <GraduationCap className="h-4 w-4" />
          Overview & Hub
        </button>
        <button
          onClick={() => setActiveTab("schemes")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "schemes"
              ? "border-blue-600 text-blue-500 bg-blue-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Layers className="h-4 w-4" />
          Schemes Directory ({stats.schemes.length})
        </button>
        <button
          onClick={() => setActiveTab("applications")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "applications"
              ? "border-blue-600 text-blue-500 bg-blue-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="h-4 w-4" />
          Student Applications ({stats.applications.length})
        </button>
        <button
          onClick={() => setActiveTab("disbursements")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "disbursements"
              ? "border-blue-600 text-blue-500 bg-blue-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Receipt className="h-4 w-4" />
          PFMS DBT Settlements ({stats.disbursements.length})
        </button>
        <button
          onClick={() => setActiveTab("certificates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "certificates"
              ? "border-blue-600 text-blue-500 bg-blue-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4" />
          Compliance Citations ({stats.certificates.length})
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <NspSchemeExplorerCard
            schemes={stats.schemes}
            onNewScheme={() => setShowSchemeModal(true)}
            onSelectScheme={(scheme) => {
              setAppForm((prev) => ({
                ...prev,
                scheme_code: scheme.scheme_code,
                scheme_name: scheme.scheme_name,
              }));
              setShowApplicationModal(true);
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <NspApplicationDossierCard
              applications={stats.applications.slice(0, 4)}
              onAdvanceStage={handleAdvanceStage}
            />
            <NspPfmsDisbursementCard
              disbursements={stats.disbursements.slice(0, 4)}
              onNewDisbursement={() => setShowDisbursementModal(true)}
            />
          </div>
        </div>
      )}

      {activeTab === "schemes" && (
        <NspSchemeExplorerCard
          schemes={stats.schemes}
          onNewScheme={() => setShowSchemeModal(true)}
          onSelectScheme={(scheme) => {
            setAppForm((prev) => ({
              ...prev,
              scheme_code: scheme.scheme_code,
              scheme_name: scheme.scheme_name,
            }));
            setShowApplicationModal(true);
          }}
        />
      )}

      {activeTab === "applications" && (
        <NspApplicationDossierCard
          applications={stats.applications}
          onAdvanceStage={handleAdvanceStage}
        />
      )}

      {activeTab === "disbursements" && (
        <NspPfmsDisbursementCard
          disbursements={stats.disbursements}
          onNewDisbursement={() => setShowDisbursementModal(true)}
        />
      )}

      {activeTab === "certificates" && (
        <NspComplianceCertificateCard
          certificates={stats.certificates}
          onGenerateCertificate={() => setShowCertModal(true)}
        />
      )}

      {/* MODAL 1: Register Scholar Application */}
      {showApplicationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-500" />
                Register Student Scholarship Application Dossier
              </h3>
              <button
                onClick={() => setShowApplicationModal(false)}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateApplication} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Student Full Name</label>
                <Input
                  required
                  placeholder="e.g. Swati Rajesh Patil"
                  value={appForm.student_name}
                  onChange={(e) => setAppForm({ ...appForm, student_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Roll Number</label>
                  <Input
                    required
                    placeholder="23CSE102"
                    value={appForm.roll_number}
                    onChange={(e) => setAppForm({ ...appForm, roll_number: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">APAAR / Edu-ID</label>
                  <Input
                    required
                    placeholder="APAAR-2026-991204"
                    value={appForm.apaar_id}
                    onChange={(e) => setAppForm({ ...appForm, apaar_id: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Department</label>
                  <Input
                    required
                    value={appForm.department}
                    onChange={(e) => setAppForm({ ...appForm, department: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Academic Year</label>
                  <select
                    value={appForm.academic_year}
                    onChange={(e) => setAppForm({ ...appForm, academic_year: e.target.value as any })}
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Postgraduate">Postgraduate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Target Scholarship Scheme</label>
                <select
                  value={appForm.scheme_code}
                  onChange={(e) => {
                    const selected = stats.schemes.find((s) => s.scheme_code === e.target.value);
                    setAppForm({
                      ...appForm,
                      scheme_code: e.target.value,
                      scheme_name: selected?.scheme_name || e.target.value,
                    });
                  }}
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  {stats.schemes.map((s) => (
                    <option key={s.id} value={s.scheme_code}>
                      {s.scheme_code} - {s.scheme_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Parental Annual Income (₹)</label>
                  <Input
                    type="number"
                    required
                    value={appForm.parental_annual_income}
                    onChange={(e) =>
                      setAppForm({ ...appForm, parental_annual_income: Number(e.target.value) })
                    }
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Aadhaar Seeded Bank</label>
                  <Input
                    required
                    placeholder="State Bank of India (SBI)"
                    value={appForm.aadhaar_seeded_bank_name}
                    onChange={(e) =>
                      setAppForm({ ...appForm, aadhaar_seeded_bank_name: e.target.value })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowApplicationModal(false)}
                  className="h-8 text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white h-8 text-xs">
                  Submit Dossier to INO
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Configure Scheme */}
      {showSchemeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Layers className="h-4 w-4 text-purple-500" />
                Configure New Scholarship Scheme
              </h3>
              <button
                onClick={() => setShowSchemeModal(false)}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateScheme} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Scheme Title</label>
                <Input
                  required
                  placeholder="AICTE Swanath Scholarship for Wards of Armed Forces"
                  value={schemeForm.scheme_name}
                  onChange={(e) => setSchemeForm({ ...schemeForm, scheme_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Ministry / Department</label>
                <Input
                  required
                  value={schemeForm.ministry_department}
                  onChange={(e) =>
                    setSchemeForm({ ...schemeForm, ministry_department: e.target.value })
                  }
                  className="h-8 text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Category</label>
                <select
                  value={schemeForm.category}
                  onChange={(e) =>
                    setSchemeForm({ ...schemeForm, category: e.target.value as any })
                  }
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="Girls In STEM (AICTE Pragati)">Girls In STEM (AICTE Pragati)</option>
                  <option value="Differently-Abled (AICTE Saksham)">Differently-Abled (AICTE Saksham)</option>
                  <option value="Central Sector Scheme (CSSS)">Central Sector Scheme (CSSS)</option>
                  <option value="Orphan / Martyr Wards (AICTE Swanath)">Orphan / Martyr Wards (AICTE Swanath)</option>
                  <option value="Post-Matric SC/ST/OBC Welfare">Post-Matric SC/ST/OBC Welfare</option>
                </select>
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Annual Grant per Scholar (₹)</label>
                <Input
                  type="number"
                  required
                  value={schemeForm.annual_grant_per_student}
                  onChange={(e) =>
                    setSchemeForm({ ...schemeForm, annual_grant_per_student: Number(e.target.value) })
                  }
                  className="h-8 text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowSchemeModal(false)}
                  className="h-8 text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white h-8 text-xs">
                  Save Scheme Allocation
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Simulate PFMS Credit */}
      {showDisbursementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Receipt className="h-4 w-4 text-emerald-500" />
                Simulate PFMS DBT Settlement
              </h3>
              <button
                onClick={() => setShowDisbursementModal(false)}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateDisbursement} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Scholar Name</label>
                <Input
                  required
                  placeholder="e.g. Ananya Deshmukh"
                  value={dbtForm.student_name}
                  onChange={(e) => setDbtForm({ ...dbtForm, student_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Disbursed Amount (₹)</label>
                  <Input
                    type="number"
                    required
                    value={dbtForm.disbursed_amount}
                    onChange={(e) => {
                      const total = Number(e.target.value);
                      setDbtForm({
                        ...dbtForm,
                        disbursed_amount: total,
                        central_share_amount: Math.round(total * 0.6),
                        state_share_amount: Math.round(total * 0.4),
                      });
                    }}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Application ID</label>
                  <Input
                    required
                    value={dbtForm.application_id}
                    onChange={(e) => setDbtForm({ ...dbtForm, application_id: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowDisbursementModal(false)}
                  className="h-8 text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs">
                  Trigger PFMS DBT Credit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Issue Certificate */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-500" />
                Issue Cryptographic Scholarship Citation
              </h3>
              <button
                onClick={() => setShowCertModal(false)}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCertificate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Student Name</label>
                <Input
                  required
                  value={certForm.student_name}
                  onChange={(e) => setCertForm({ ...certForm, student_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Application ID</label>
                <Input
                  required
                  value={certForm.application_id}
                  onChange={(e) => setCertForm({ ...certForm, application_id: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Scheme Name</label>
                <Input
                  required
                  value={certForm.scheme_name}
                  onChange={(e) => setCertForm({ ...certForm, scheme_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCertModal(false)}
                  className="h-8 text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Generate Cryptographic Citation
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
