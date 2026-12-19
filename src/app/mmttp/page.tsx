"use client";

import React, { useState, useEffect } from "react";
import {
  MmttpSummaryStats,
  MmttpTrackCategory,
  MmttpCertificateType,
} from "@/types";
import {
  MmttpCenterBanner,
  MmttpProgramsCatalogCard,
  MmttpFacultyTraineesCard,
  MmttpPedagogyProjectsCard,
  MmttpCasCertificateCard,
} from "@/components/mmttp";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  UserCheck,
  BookOpen,
  Users,
  Lightbulb,
  Award,
  RefreshCw,
  Clock,
  TrendingUp,
} from "lucide-react";
import { getMmttpSummaryStats } from "@/lib/mmttp/mmttp-engine";

export default function MmttpPortalPage() {
  const [stats, setStats] = useState<MmttpSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "programs" | "trainees" | "projects" | "certificates"
  >("overview");

  const [showTraineeModal, setShowTraineeModal] = useState(false);
  const [showProgramModal, setShowProgramModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [traineeForm, setTraineeForm] = useState({
    faculty_name: "",
    designation: "Assistant Professor",
    department: "Computer Science & Engineering",
    orcid_or_vidwan_id: "",
    program_code: "MMTTP-NEP-2026-401",
    program_title: "NEP 2020 Orientation & Sensitization: Holistic Education, ABC & IKS Integration",
  });

  const [programForm, setProgramForm] = useState({
    title: "",
    track_category: "NEP 2020 Orientation & Sensitization" as MmttpTrackCategory,
    theme_pillar: "Holistic & Multidisciplinary Education",
    duration_days: 8,
    cas_credits: 2,
    max_seats: 60,
  });

  const [projectForm, setProjectForm] = useState({
    project_title: "",
    faculty_name: "",
    department: "Computer Science & Engineering",
    pedagogy_tool: "OBE Rubric + Flipped Classroom",
  });

  const [certForm, setCertForm] = useState({
    trainee_code: "MMTTP-FAC-2026-501201",
    faculty_name: "Dr. Ashwini R. Gokhale",
    vidwan_id: "VIDWAN-188421",
    program_title: "NEP 2020 Orientation & Sensitization: Holistic Education, ABC & IKS Integration",
    certificate_type: "UGC-MMTTP NEP Orientation Certificate" as MmttpCertificateType,
    cas_hours_certified: 48,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/mmttp/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getMmttpSummaryStats());
    } catch {
      setStats(getMmttpSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleEnrollTrainee = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/mmttp/trainees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(traineeForm),
      });
      if (res.ok) {
        setShowTraineeModal(false);
        setTraineeForm({
          faculty_name: "",
          designation: "Assistant Professor",
          department: "Computer Science & Engineering",
          orcid_or_vidwan_id: "",
          program_code: "MMTTP-NEP-2026-401",
          program_title: "NEP 2020 Orientation & Sensitization: Holistic Education, ABC & IKS Integration",
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCertifyTrainee = async (traineeCode: string) => {
    try {
      const res = await fetch("/api/mmttp/trainees", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trainee_code: traineeCode, completion_status: "CAS Certified" }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/mmttp/programs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(programForm),
      });
      if (res.ok) {
        setShowProgramModal(false);
        setProgramForm({
          title: "",
          track_category: "NEP 2020 Orientation & Sensitization",
          theme_pillar: "Holistic & Multidisciplinary Education",
          duration_days: 8,
          cas_credits: 2,
          max_seats: 60,
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/mmttp/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectForm),
      });
      if (res.ok) {
        setShowProjectModal(false);
        setProjectForm({
          project_title: "",
          faculty_name: "",
          department: "Computer Science & Engineering",
          pedagogy_tool: "OBE Rubric + Flipped Classroom",
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/mmttp/certificates", {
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

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-2">
          <RefreshCw className="h-7 w-7 animate-spin text-indigo-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading Malaviya Mission Teacher Training (MMTTP) Gateway...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6 max-w-7xl">
      {/* Phase 72 Institutional MMTTC Banner */}
      <MmttpCenterBanner
        center={stats.center}
        onOpenEnrollTrainee={() => setShowTraineeModal(true)}
        onOpenCreateProgram={() => setShowProgramModal(true)}
        onOpenSubmitProject={() => setShowProjectModal(true)}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Faculty Trained
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.totalFacultyTrained}+
              </div>
              <span className="text-[10px] text-indigo-400">
                {stats.totalProgramsConducted} UGC Cohorts ({stats.casCreditComplianceRate}% CAS)
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                MCQ Avg Score
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.avgAssessmentScore}%
              </div>
              <span className="text-[10px] text-teal-400 flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> {stats.certifiedFacultyCount} CAS Certified
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-teal-500/10 text-teal-400">
              <UserCheck className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                CAS Hours Certified
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.totalCasHoursCertified} hrs
              </div>
              <span className="text-[10px] text-emerald-400">
                {stats.projects.length} NEP Capstones Deployed
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Clock className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                NAAC 6.3 Score
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.naacCriterion6Score}%
              </div>
              <span className="text-[10px] text-amber-400 flex items-center gap-0.5">
                <Award className="h-3 w-3" /> Phase 72 Accredited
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
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <UserCheck className="h-4 w-4" />
          MMTTC Overview
        </button>
        <button
          onClick={() => setActiveTab("programs")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "programs"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          FDP &amp; FIP ({stats.programs.length})
        </button>
        <button
          onClick={() => setActiveTab("trainees")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "trainees"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Users className="h-4 w-4" />
          Faculty Registry ({stats.trainees.length})
        </button>
        <button
          onClick={() => setActiveTab("projects")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "projects"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Lightbulb className="h-4 w-4" />
          Pedagogy Capstones ({stats.projects.length})
        </button>
        <button
          onClick={() => setActiveTab("certificates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "certificates"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4" />
          CAS Seals ({stats.certificates.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <MmttpProgramsCatalogCard
            programs={stats.programs}
            onCreateProgram={() => setShowProgramModal(true)}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MmttpFacultyTraineesCard
              trainees={stats.trainees.slice(0, 4)}
              onEnrollTrainee={() => setShowTraineeModal(true)}
              onCertifyTrainee={handleCertifyTrainee}
            />
            <MmttpPedagogyProjectsCard
              projects={stats.projects}
              onSubmitProject={() => setShowProjectModal(true)}
            />
          </div>
        </div>
      )}

      {activeTab === "programs" && (
        <MmttpProgramsCatalogCard
          programs={stats.programs}
          onCreateProgram={() => setShowProgramModal(true)}
        />
      )}

      {activeTab === "trainees" && (
        <MmttpFacultyTraineesCard
          trainees={stats.trainees}
          onEnrollTrainee={() => setShowTraineeModal(true)}
          onCertifyTrainee={handleCertifyTrainee}
        />
      )}

      {activeTab === "projects" && (
        <MmttpPedagogyProjectsCard
          projects={stats.projects}
          onSubmitProject={() => setShowProjectModal(true)}
        />
      )}

      {activeTab === "certificates" && (
        <MmttpCasCertificateCard
          certificates={stats.certificates}
          onIssueCertificate={() => setShowCertModal(true)}
        />
      )}

      {/* MODAL 1: Enroll Faculty Trainee */}
      {showTraineeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Enroll Faculty Trainee</h3>
              <button onClick={() => setShowTraineeModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleEnrollTrainee} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Faculty Name</label>
                <Input
                  required
                  value={traineeForm.faculty_name}
                  onChange={(e) => setTraineeForm({ ...traineeForm, faculty_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Designation</label>
                  <Input
                    required
                    value={traineeForm.designation}
                    onChange={(e) => setTraineeForm({ ...traineeForm, designation: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">VIDWAN / ORCID ID</label>
                  <Input
                    required
                    placeholder="VIDWAN-..."
                    value={traineeForm.orcid_or_vidwan_id}
                    onChange={(e) =>
                      setTraineeForm({ ...traineeForm, orcid_or_vidwan_id: e.target.value })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Department</label>
                <Input
                  required
                  value={traineeForm.department}
                  onChange={(e) => setTraineeForm({ ...traineeForm, department: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowTraineeModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 text-xs">
                  Confirm Enrollment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Launch FDP Program */}
      {showProgramModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Launch UGC-MMTTP Cohort</h3>
              <button onClick={() => setShowProgramModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleCreateProgram} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Programme Title</label>
                <Input
                  required
                  value={programForm.title}
                  onChange={(e) => setProgramForm({ ...programForm, title: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Track Category</label>
                <select
                  value={programForm.track_category}
                  onChange={(e) =>
                    setProgramForm({
                      ...programForm,
                      track_category: e.target.value as MmttpTrackCategory,
                    })
                  }
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="NEP 2020 Orientation & Sensitization">NEP 2020 Orientation &amp; Sensitization</option>
                  <option value="Guru-Dakshta Faculty Induction (FIP)">Guru-Dakshta Faculty Induction (FIP)</option>
                  <option value="Subject Refresher Course (2-Week)">Subject Refresher Course (2-Week)</option>
                  <option value="Short Term Programme (STP / CALEM)">Short Term Programme (STP / CALEM)</option>
                  <option value="Nurturing Future Leadership Program">Nurturing Future Leadership Program</option>
                </select>
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">NEP Theme Pillar</label>
                <Input
                  required
                  value={programForm.theme_pillar}
                  onChange={(e) => setProgramForm({ ...programForm, theme_pillar: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowProgramModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 text-xs">
                  Publish Batch
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Submit Pedagogy Project */}
      {showProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Submit NEP Pedagogy Capstone</h3>
              <button onClick={() => setShowProjectModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmitProject} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Project Title</label>
                <Input
                  required
                  value={projectForm.project_title}
                  onChange={(e) => setProjectForm({ ...projectForm, project_title: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Faculty Author</label>
                <Input
                  required
                  value={projectForm.faculty_name}
                  onChange={(e) => setProjectForm({ ...projectForm, faculty_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Pedagogy Methodology</label>
                <Input
                  required
                  value={projectForm.pedagogy_tool}
                  onChange={(e) => setProjectForm({ ...projectForm, pedagogy_tool: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowProjectModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Submit Capstone
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Issue CAS Certificate */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Issue UGC-MMTTP CAS Seal</h3>
              <button onClick={() => setShowCertModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleIssueCertificate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Faculty Name</label>
                <Input
                  required
                  value={certForm.faculty_name}
                  onChange={(e) => setCertForm({ ...certForm, faculty_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Trainee Code</label>
                  <Input
                    required
                    value={certForm.trainee_code}
                    onChange={(e) => setCertForm({ ...certForm, trainee_code: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Seal Type</label>
                  <select
                    value={certForm.certificate_type}
                    onChange={(e) =>
                      setCertForm({
                        ...certForm,
                        certificate_type: e.target.value as MmttpCertificateType,
                      })
                    }
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="UGC-MMTTP NEP Orientation Certificate">NEP Orientation</option>
                    <option value="Guru-Dakshta FIP CAS Promotion Seal">Guru-Dakshta FIP</option>
                    <option value="2-Week Refresher Course Grade-A Citation">Refresher Course</option>
                    <option value="NAAC 6.3 Faculty Empowerment Audit">NAAC 6.3 Audit</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Generate CAS Seal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
