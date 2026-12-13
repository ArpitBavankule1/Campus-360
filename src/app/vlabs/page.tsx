"use client";

import React, { useState, useEffect } from "react";
import {
  VlabsSummaryStats,
  VlabsDiscipline,
  VlabsSimulationEngine,
  VlabsAcademicYear,
} from "@/types";
import {
  VlabsNodalBanner,
  VlabsExperimentCatalogCard,
  VlabsSessionDossierCard,
  VlabsWorkshopOutreachCard,
  VlabsCertificateVaultCard,
} from "@/components/vlabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FlaskConical,
  Terminal,
  Calendar,
  Award,
  RefreshCw,
  CheckCircle2,
  Activity,
  TrendingUp,
  Cpu,
} from "lucide-react";
import { getVlabsSummaryStats } from "@/lib/vlabs/vlabs-engine";

export default function VlabsPortalPage() {
  const [stats, setStats] = useState<VlabsSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "experiments" | "sessions" | "workshops" | "certificates"
  >("overview");

  const [showSessionModal, setShowSessionModal] = useState(false);
  const [showExperimentModal, setShowExperimentModal] = useState(false);
  const [showWorkshopModal, setShowWorkshopModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [sessionForm, setSessionForm] = useState({
    student_name: "",
    apaar_id: "",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year" as VlabsAcademicYear,
    experiment_code: "CSE-VL-402",
    experiment_title: "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
    pre_lab_score: 90,
    simulation_progress_pct: 100,
    post_lab_viva_score: 94,
    duration_minutes: 40,
  });

  const [experimentForm, setExperimentForm] = useState({
    title: "",
    discipline: "Computer Science & Engineering" as VlabsDiscipline,
    developing_institute: "IIT Bombay",
    simulation_engine: "WebGL 3D Interactive Lab" as VlabsSimulationEngine,
    estimated_minutes: 45,
  });

  const [workshopForm, setWorkshopForm] = useState({
    workshop_title: "",
    discipline: "Computer Science & Engineering",
    mentor_iit_team: "IIT Bombay Virtual Labs Core Outreach Team",
    venue_mode: "Hybrid Nodal Lab",
    participants_count: 120,
    experiments_covered: 8,
  });

  const [certForm, setCertForm] = useState({
    session_token: "VLABS-SES-2026-881204",
    student_name: "Tanmayee Girish Deshpande",
    apaar_id: "APAAR-2026-510421",
    experiment_code: "CSE-VL-402",
    experiment_title: "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
    developing_institute: "IIIT Hyderabad",
    composite_score: 94,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/vlabs/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getVlabsSummaryStats());
    } catch {
      setStats(getVlabsSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleLogSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/vlabs/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sessionForm),
      });
      if (res.ok) {
        setShowSessionModal(false);
        setSessionForm({
          student_name: "",
          apaar_id: "",
          department: "Computer Science & Engineering",
          academic_year: "3rd Year",
          experiment_code: "CSE-VL-402",
          experiment_title: "Dynamic Red-Black Tree & Dijkstra Pathfinding Visualizer",
          pre_lab_score: 90,
          simulation_progress_pct: 100,
          post_lab_viva_score: 94,
          duration_minutes: 40,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to log Virtual Labs session", err);
    }
  };

  const handleCreateExperiment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/vlabs/experiments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(experimentForm),
      });
      if (res.ok) {
        setShowExperimentModal(false);
        setExperimentForm({
          title: "",
          discipline: "Computer Science & Engineering",
          developing_institute: "IIT Bombay",
          simulation_engine: "WebGL 3D Interactive Lab",
          estimated_minutes: 45,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to create Virtual Labs experiment", err);
    }
  };

  const handlePlanWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/vlabs/workshops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(workshopForm),
      });
      if (res.ok) {
        setShowWorkshopModal(false);
        setWorkshopForm({
          workshop_title: "",
          discipline: "Computer Science & Engineering",
          mentor_iit_team: "IIT Bombay Virtual Labs Core Outreach Team",
          venue_mode: "Hybrid Nodal Lab",
          participants_count: 120,
          experiments_covered: 8,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to schedule Virtual Labs workshop", err);
    }
  };

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/vlabs/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to issue Virtual Labs certificate", err);
    }
  };

  if (loading && !stats) {
    return (
      <div className="p-8 max-w-7xl mx-auto space-y-6">
        <div className="h-44 bg-muted animate-pulse rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const data = stats || getVlabsSummaryStats();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <VlabsNodalBanner
        center={data.center}
        onOpenLogSession={() => setShowSessionModal(true)}
        onOpenAddExperiment={() => setShowExperimentModal(true)}
        onOpenPlanWorkshop={() => setShowWorkshopModal(true)}
      />

      {/* Top KPI Telemetry Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/60 bg-gradient-to-br from-violet-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Hosted Virtual Labs</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.activeLabsCount} Labs
              </h3>
              <p className="text-[11px] text-violet-400 mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> {data.totalExperimentsHosted} Experiments Live
              </p>
            </div>
            <div className="p-3 rounded-xl bg-violet-500/15 text-violet-400">
              <FlaskConical className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-sky-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Remote Simulation Runs</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.totalSimulationRuns.toLocaleString("en-IN")}
              </h3>
              <p className="text-[11px] text-sky-400 mt-1 flex items-center gap-1">
                <Activity className="h-3 w-3" /> {data.avgLabCompletionRate}% Avg Completion
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-500/15 text-sky-400">
              <Cpu className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-emerald-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Post-Lab Viva Score</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.avgVivaScore}%
              </h3>
              <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {data.verifiedSessionsCount} Verified Dossiers
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
              <Terminal className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-amber-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">NAAC ICT Lab Score</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.naacIctScore}%
              </h3>
              <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1">
                <Award className="h-3 w-3" /> Phase 67 • NMEICT Nodal
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400">
              <Award className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "overview", label: "Nodal Overview", icon: FlaskConical },
            { id: "experiments", label: "Experiments Catalog", icon: Cpu },
            { id: "sessions", label: "Simulation Dossiers", icon: Terminal },
            { id: "workshops", label: "IIT Bootcamps", icon: Calendar },
            { id: "certificates", label: "Lab Certificates", icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                variant={active ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`h-8 text-xs font-semibold flex items-center gap-1.5 ${
                  active ? "bg-violet-600 hover:bg-violet-700 text-white" : "border-border/60"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </Button>
            );
          })}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={fetchStats}
          className="h-8 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Sync NMEICT Nodal
        </Button>
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <VlabsExperimentCatalogCard experiments={data.experiments} />
          <VlabsSessionDossierCard sessions={data.sessions} />
          <VlabsWorkshopOutreachCard workshops={data.workshops} />
          <VlabsCertificateVaultCard
            certificates={data.certificates}
            onOpenIssueCert={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "experiments" && <VlabsExperimentCatalogCard experiments={data.experiments} />}
      {activeTab === "sessions" && <VlabsSessionDossierCard sessions={data.sessions} />}
      {activeTab === "workshops" && <VlabsWorkshopOutreachCard workshops={data.workshops} />}
      {activeTab === "certificates" && (
        <VlabsCertificateVaultCard
          certificates={data.certificates}
          onOpenIssueCert={() => setShowCertModal(true)}
        />
      )}

      {/* Modal: Log Simulation Session */}
      {showSessionModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Log Remote Simulation Session</h3>
            <form onSubmit={handleLogSession} className="space-y-3">
              <Input
                placeholder="Student Name"
                value={sessionForm.student_name}
                onChange={(e) => setSessionForm({ ...sessionForm, student_name: e.target.value })}
                required
              />
              <Input
                placeholder="APAAR ID (e.g. APAAR-2026-510900)"
                value={sessionForm.apaar_id}
                onChange={(e) => setSessionForm({ ...sessionForm, apaar_id: e.target.value })}
                required
              />
              <Input
                placeholder="Department"
                value={sessionForm.department}
                onChange={(e) => setSessionForm({ ...sessionForm, department: e.target.value })}
                required
              />
              <Input
                placeholder="Experiment Code (e.g. CSE-VL-402)"
                value={sessionForm.experiment_code}
                onChange={(e) =>
                  setSessionForm({ ...sessionForm, experiment_code: e.target.value })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowSessionModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white">
                  Submit Dossier
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Register Experiment */}
      {showExperimentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Register Virtual Labs Experiment</h3>
            <form onSubmit={handleCreateExperiment} className="space-y-3">
              <Input
                placeholder="Experiment Title"
                value={experimentForm.title}
                onChange={(e) => setExperimentForm({ ...experimentForm, title: e.target.value })}
                required
              />
              <Input
                placeholder="Developing Institute (e.g. IIT Bombay)"
                value={experimentForm.developing_institute}
                onChange={(e) =>
                  setExperimentForm({ ...experimentForm, developing_institute: e.target.value })
                }
                required
              />
              <select
                value={experimentForm.simulation_engine}
                onChange={(e) =>
                  setExperimentForm({
                    ...experimentForm,
                    simulation_engine: e.target.value as VlabsSimulationEngine,
                  })
                }
                className="w-full h-9 text-sm rounded-md border border-border bg-background px-3 text-foreground"
              >
                <option value="WebGL 3D Interactive Lab">WebGL 3D Interactive Lab</option>
                <option value="SPICE Circuit Simulator">SPICE Circuit Simulator</option>
                <option value="Python & Cloud Sandbox">Python & Cloud Sandbox</option>
                <option value="Remote Hardware Trigger (RT)">Remote Hardware Trigger (RT)</option>
                <option value="Finite Element Solver">Finite Element Solver</option>
              </select>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowExperimentModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white">
                  Add to Catalog
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Schedule Workshop */}
      {showWorkshopModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Schedule IIT Nodal Bootcamp</h3>
            <form onSubmit={handlePlanWorkshop} className="space-y-3">
              <Input
                placeholder="Bootcamp Title"
                value={workshopForm.workshop_title}
                onChange={(e) =>
                  setWorkshopForm({ ...workshopForm, workshop_title: e.target.value })
                }
                required
              />
              <Input
                placeholder="Mentor IIT Team"
                value={workshopForm.mentor_iit_team}
                onChange={(e) =>
                  setWorkshopForm({ ...workshopForm, mentor_iit_team: e.target.value })
                }
                required
              />
              <Input
                placeholder="Venue Mode"
                value={workshopForm.venue_mode}
                onChange={(e) => setWorkshopForm({ ...workshopForm, venue_mode: e.target.value })}
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowWorkshopModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Schedule Bootcamp
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Issue Lab Certificate */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Issue Virtual Labs Mastery Certificate</h3>
            <form onSubmit={handleIssueCert} className="space-y-3">
              <Input
                placeholder="Session Token"
                value={certForm.session_token}
                onChange={(e) => setCertForm({ ...certForm, session_token: e.target.value })}
                required
              />
              <Input
                placeholder="Student Name"
                value={certForm.student_name}
                onChange={(e) => setCertForm({ ...certForm, student_name: e.target.value })}
                required
              />
              <Input
                placeholder="APAAR ID"
                value={certForm.apaar_id}
                onChange={(e) => setCertForm({ ...certForm, apaar_id: e.target.value })}
                required
              />
              <Input
                type="number"
                placeholder="Composite Score (%)"
                value={certForm.composite_score}
                onChange={(e) =>
                  setCertForm({ ...certForm, composite_score: Number(e.target.value) })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                  Issue Certificate
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
