"use client";

import React, { useState, useEffect } from "react";
import {
  SidhSummaryStats,
  SidhSectorCouncil,
  SidhSchemeType,
  SidhNsqfLevel,
  SidhAcademicYear,
} from "@/types";
import {
  SidhHubBanner,
  SidhNsqfCourseCard,
  SidhLearnerRegistryCard,
  SidhAssessmentBatchCard,
  SidhSkillPassportCard,
} from "@/components/sidh";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Cpu,
  Users,
  Layers,
  ClipboardCheck,
  Award,
  RefreshCw,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";
import { getSidhSummaryStats } from "@/lib/sidh/sidh-engine";

export default function SidhPortalPage() {
  const [stats, setStats] = useState<SidhSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "courses" | "learners" | "assessments" | "certificates"
  >("overview");

  // Modal visibility states
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  // Form states
  const [learnerForm, setLearnerForm] = useState({
    full_name: "",
    apaar_id: "",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year" as SidhAcademicYear,
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    nsqf_level: "Level 6.0" as SidhNsqfLevel,
    hours_completed: 240,
    hours_required: 280,
  });

  const [courseForm, setCourseForm] = useState({
    course_title: "",
    sector_council: "IT-ITeS Sector Skill Council NASSCOM" as SidhSectorCouncil,
    scheme_type: "PMKVY 4.0 (Skill Hub)" as SidhSchemeType,
    nsqf_level: "Level 5.5" as SidhNsqfLevel,
    theory_hours: 90,
    practical_ojt_hours: 150,
    abc_credits: 4 as 2 | 3 | 4 | 6,
    lead_trainer_name: "Prof. Siddharth Kulkarni",
  });

  const [assessmentForm, setAssessmentForm] = useState({
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    assessing_body: "Mettle-NASSCOM National Skill Assessment Agency",
    assessor_name: "Vikramjit Singhania (Certified SSC Assessor)",
    candidates_appeared: 45,
    candidates_passed: 43,
    avg_score_pct: 86.2,
  });

  const [certForm, setCertForm] = useState({
    sidh_learner_id: "SIDH-LRN-2026-401928",
    learner_name: "Aarav Vikramaditya Deshmukh",
    apaar_id: "APAAR-2026-901244",
    qp_code: "SSC/Q8104",
    course_title: "Applied Generative AI & MLOps Engineer",
    nsqf_level: "Level 6.0" as SidhNsqfLevel,
    abc_credits_banked: 6,
    theory_score: 46,
    practical_viva_score: 47,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/sidh/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getSidhSummaryStats());
    } catch {
      setStats(getSidhSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleEnrollLearner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/sidh/learners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(learnerForm),
      });
      if (res.ok) {
        setShowEnrollModal(false);
        setLearnerForm({
          full_name: "",
          apaar_id: "",
          department: "Computer Science & Engineering",
          academic_year: "3rd Year",
          qp_code: "SSC/Q8104",
          course_title: "Applied Generative AI & MLOps Engineer",
          nsqf_level: "Level 6.0",
          hours_completed: 240,
          hours_required: 280,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to enroll SIDH learner", err);
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/sidh/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(courseForm),
      });
      if (res.ok) {
        setShowCourseModal(false);
        setCourseForm({
          course_title: "",
          sector_council: "IT-ITeS Sector Skill Council NASSCOM",
          scheme_type: "PMKVY 4.0 (Skill Hub)",
          nsqf_level: "Level 5.5",
          theory_hours: 90,
          practical_ojt_hours: 150,
          abc_credits: 4,
          lead_trainer_name: "Prof. Siddharth Kulkarni",
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to create NSQF course", err);
    }
  };

  const handleScheduleAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/sidh/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(assessmentForm),
      });
      if (res.ok) {
        setShowAssessmentModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to schedule SSC assessment", err);
    }
  };

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/sidh/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to issue SIDH skill passport", err);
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

  const data = stats || getSidhSummaryStats();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Banner */}
      <SidhHubBanner
        hub={data.hub}
        onOpenEnrollLearner={() => setShowEnrollModal(true)}
        onOpenCreateCourse={() => setShowCourseModal(true)}
        onOpenScheduleAssessment={() => setShowAssessmentModal(true)}
      />

      {/* Top KPI Telemetry Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/60 bg-gradient-to-br from-indigo-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Active SIDH Learners</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.activeLearners} / {data.sanctionedIntake}
              </h3>
              <p className="text-[11px] text-indigo-400 mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> {data.activeCoursesCount} Active NSQF Packs
              </p>
            </div>
            <div className="p-3 rounded-xl bg-indigo-500/15 text-indigo-400">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-cyan-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">ABC Skill Credits Banked</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.totalAbcCreditsBanked} Credits
              </h3>
              <p className="text-[11px] text-cyan-400 mt-1 flex items-center gap-1">
                <Clock className="h-3 w-3" /> {data.totalTrainingHours.toLocaleString("en-IN")} Training Hrs
              </p>
            </div>
            <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400">
              <Layers className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-emerald-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">SSC Assessment Pass Rate</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.avgAssessmentPassRate}%
              </h3>
              <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {data.placementRatePct}% Placement Linked
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
              <ClipboardCheck className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-amber-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">NAAC Vocational Metric</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.naacVocationalScore}%
              </h3>
              <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1">
                <Award className="h-3 w-3" /> Phase 66 • NCVET Verified
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400">
              <Cpu className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "overview", label: "Skill Hub Overview", icon: Cpu },
            { id: "courses", label: "NSQF Courses", icon: Layers },
            { id: "learners", label: "SIDH Learners", icon: Users },
            { id: "assessments", label: "SSC Assessments", icon: ClipboardCheck },
            { id: "certificates", label: "Skill Passports", icon: Award },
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
                  active ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "border-border/60"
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
          Sync SIDH Registry
        </Button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SidhNsqfCourseCard courses={data.courses} />
          <SidhLearnerRegistryCard learners={data.learners} />
          <SidhAssessmentBatchCard assessments={data.assessments} />
          <SidhSkillPassportCard
            certificates={data.certificates}
            onOpenIssueCert={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "courses" && <SidhNsqfCourseCard courses={data.courses} />}
      {activeTab === "learners" && <SidhLearnerRegistryCard learners={data.learners} />}
      {activeTab === "assessments" && <SidhAssessmentBatchCard assessments={data.assessments} />}
      {activeTab === "certificates" && (
        <SidhSkillPassportCard
          certificates={data.certificates}
          onOpenIssueCert={() => setShowCertModal(true)}
        />
      )}

      {/* Modal: Enroll SIDH Learner */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Enroll Learner in SIDH Skill Hub</h3>
            <form onSubmit={handleEnrollLearner} className="space-y-3">
              <Input
                placeholder="Full Student Name"
                value={learnerForm.full_name}
                onChange={(e) => setLearnerForm({ ...learnerForm, full_name: e.target.value })}
                required
              />
              <Input
                placeholder="APAAR ID (e.g. APAAR-2026-901999)"
                value={learnerForm.apaar_id}
                onChange={(e) => setLearnerForm({ ...learnerForm, apaar_id: e.target.value })}
                required
              />
              <Input
                placeholder="Department"
                value={learnerForm.department}
                onChange={(e) => setLearnerForm({ ...learnerForm, department: e.target.value })}
                required
              />
              <Input
                placeholder="QP Code (e.g. SSC/Q8104)"
                value={learnerForm.qp_code}
                onChange={(e) => setLearnerForm({ ...learnerForm, qp_code: e.target.value })}
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowEnrollModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  Enroll Learner
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Launch NSQF Pack */}
      {showCourseModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Launch NSQF Qualification Pack</h3>
            <form onSubmit={handleCreateCourse} className="space-y-3">
              <Input
                placeholder="NSQF Course Title"
                value={courseForm.course_title}
                onChange={(e) => setCourseForm({ ...courseForm, course_title: e.target.value })}
                required
              />
              <Input
                placeholder="Lead Trainer Name"
                value={courseForm.lead_trainer_name}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, lead_trainer_name: e.target.value })
                }
                required
              />
              <select
                value={courseForm.nsqf_level}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, nsqf_level: e.target.value as SidhNsqfLevel })
                }
                className="w-full h-9 text-sm rounded-md border border-border bg-background px-3 text-foreground"
              >
                <option value="Level 5.0">NSQF Level 5.0</option>
                <option value="Level 5.5">NSQF Level 5.5</option>
                <option value="Level 6.0">NSQF Level 6.0</option>
                <option value="Level 6.5">NSQF Level 6.5</option>
              </select>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowCourseModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  Publish QP Cohort
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Schedule SSC Assessment */}
      {showAssessmentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Schedule SSC Proctored Assessment</h3>
            <form onSubmit={handleScheduleAssessment} className="space-y-3">
              <Input
                placeholder="Course Title"
                value={assessmentForm.course_title}
                onChange={(e) =>
                  setAssessmentForm({ ...assessmentForm, course_title: e.target.value })
                }
                required
              />
              <Input
                placeholder="Assessing Body"
                value={assessmentForm.assessing_body}
                onChange={(e) =>
                  setAssessmentForm({ ...assessmentForm, assessing_body: e.target.value })
                }
                required
              />
              <Input
                placeholder="Assessor Name"
                value={assessmentForm.assessor_name}
                onChange={(e) =>
                  setAssessmentForm({ ...assessmentForm, assessor_name: e.target.value })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAssessmentModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Schedule Batch
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Issue Skill Passport */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Issue Cryptographic NSQF Skill Passport</h3>
            <form onSubmit={handleIssueCert} className="space-y-3">
              <Input
                placeholder="SIDH Learner ID"
                value={certForm.sidh_learner_id}
                onChange={(e) => setCertForm({ ...certForm, sidh_learner_id: e.target.value })}
                required
              />
              <Input
                placeholder="Learner Name"
                value={certForm.learner_name}
                onChange={(e) => setCertForm({ ...certForm, learner_name: e.target.value })}
                required
              />
              <Input
                placeholder="APAAR ID"
                value={certForm.apaar_id}
                onChange={(e) => setCertForm({ ...certForm, apaar_id: e.target.value })}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder="Theory /50"
                  value={certForm.theory_score}
                  onChange={(e) =>
                    setCertForm({ ...certForm, theory_score: Number(e.target.value) })
                  }
                  required
                />
                <Input
                  type="number"
                  placeholder="Viva /50"
                  value={certForm.practical_viva_score}
                  onChange={(e) =>
                    setCertForm({ ...certForm, practical_viva_score: Number(e.target.value) })
                  }
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                  Issue Skill Passport
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
