"use client";

import React, { useState, useEffect } from "react";
import {
  IksSummaryStats,
  IksDomain,
  IksCreditCategory,
} from "@/types";
import {
  IksCellBanner,
  IksNepCoursesCard,
  IksResearchInternsCard,
  IksManuscriptArchiveCard,
  IksCertificateVaultCard,
} from "@/components/iks";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ScrollText,
  BookOpen,
  Users,
  Library,
  Award,
  RefreshCw,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { getIksSummaryStats } from "@/lib/iks/iks-engine";

export default function IksPortalPage() {
  const [stats, setStats] = useState<IksSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "courses" | "internships" | "archives" | "certificates"
  >("overview");

  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showInternModal, setShowInternModal] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [courseForm, setCourseForm] = useState({
    course_title: "",
    iks_domain: "Computational Linguistics & Panini Grammar" as IksDomain,
    nep_credit_category: "IKS Mandatory (AEC/VAC)" as IksCreditCategory,
    credits: 2 as 2 | 3 | 4,
    faculty_lead: "Dr. Madhura A. Chitale",
  });

  const [internForm, setInternForm] = useState({
    scholar_name: "",
    apaar_id: "",
    department: "Computer Science & Engineering",
    research_theme: "",
    mentor_name: "Dr. Madhura A. Chitale",
    stipend_monthly: 12000,
  });

  const [archiveForm, setArchiveForm] = useState({
    manuscript_title: "",
    script_language: "Sanskrit (Devanagari)",
    era_century: "16th Century CE",
    subject_discipline: "Mathematics & Astronomy",
    folio_count: 140,
  });

  const [certForm, setCertForm] = useState({
    scholar_code: "IKS-INT-2026-501204",
    recipient_name: "Gauri Vishwanath Gokhale",
    apaar_id: "APAAR-2026-441019",
    course_or_project: "Sanskrit Sutra Dependency Parsing via Transformer Tokenizers",
    credits_awarded: 4,
    score_pct: 96,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/iks/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getIksSummaryStats());
    } catch {
      setStats(getIksSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/iks/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(courseForm),
      });
      if (res.ok) {
        setShowCourseModal(false);
        setCourseForm({
          course_title: "",
          iks_domain: "Computational Linguistics & Panini Grammar",
          nep_credit_category: "IKS Mandatory (AEC/VAC)",
          credits: 2,
          faculty_lead: "Dr. Madhura A. Chitale",
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to create IKS course", err);
    }
  };

  const handleEnrollIntern = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/iks/internships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(internForm),
      });
      if (res.ok) {
        setShowInternModal(false);
        setInternForm({
          scholar_name: "",
          apaar_id: "",
          department: "Computer Science & Engineering",
          research_theme: "",
          mentor_name: "Dr. Madhura A. Chitale",
          stipend_monthly: 12000,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to enroll IKS intern", err);
    }
  };

  const handleCreateArchive = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/iks/archives", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(archiveForm),
      });
      if (res.ok) {
        setShowArchiveModal(false);
        setArchiveForm({
          manuscript_title: "",
          script_language: "Sanskrit (Devanagari)",
          era_century: "16th Century CE",
          subject_discipline: "Mathematics & Astronomy",
          folio_count: 140,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to catalog manuscript", err);
    }
  };

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/iks/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to issue IKS certificate", err);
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

  const data = stats || getIksSummaryStats();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <IksCellBanner
        cell={data.cell}
        onOpenAddCourse={() => setShowCourseModal(true)}
        onOpenEnrollIntern={() => setShowInternModal(true)}
        onOpenAddArchive={() => setShowArchiveModal(true)}
      />

      {/* Top KPI Telemetry Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/60 bg-gradient-to-br from-orange-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">NEP IKS Courses</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.coursesOffered} Courses
              </h3>
              <p className="text-[11px] text-orange-400 mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> {data.totalNepCreditsOffered} Catalog Credits
              </p>
            </div>
            <div className="p-3 rounded-xl bg-orange-500/15 text-orange-400">
              <BookOpen className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-amber-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Enrolled IKS Scholars</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.enrolledScholarsCount}
              </h3>
              <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1">
                <Users className="h-3 w-3" /> {data.certifiedFellowsCount} Certified Fellows
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-emerald-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Digitized Manuscripts</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.manuscriptsDigitizedCount}
              </h3>
              <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {data.avgOcrTranscribedPct}% OCR Transcribed
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
              <Library className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-sky-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">NAAC Heritage Score</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.naacIksScore}%
              </h3>
              <p className="text-[11px] text-sky-400 mt-1 flex items-center gap-1">
                <Award className="h-3 w-3" /> Phase 69 • MoE-IKS Cell
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-500/15 text-sky-400">
              <ScrollText className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "overview", label: "IKS Overview", icon: ScrollText },
            { id: "courses", label: "NEP IKS Courses", icon: BookOpen },
            { id: "internships", label: "Research Interns", icon: Users },
            { id: "archives", label: "Manuscript Archives", icon: Library },
            { id: "certificates", label: "IKS Certificates", icon: Award },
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
                  active ? "bg-orange-600 hover:bg-orange-700 text-white" : "border-border/60"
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
          Sync MoE-IKS Division
        </Button>
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IksNepCoursesCard courses={data.courses} />
          <IksResearchInternsCard internships={data.internships} />
          <IksManuscriptArchiveCard archives={data.archives} />
          <IksCertificateVaultCard
            certificates={data.certificates}
            onOpenIssueCert={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "courses" && <IksNepCoursesCard courses={data.courses} />}
      {activeTab === "internships" && <IksResearchInternsCard internships={data.internships} />}
      {activeTab === "archives" && <IksManuscriptArchiveCard archives={data.archives} />}
      {activeTab === "certificates" && (
        <IksCertificateVaultCard
          certificates={data.certificates}
          onOpenIssueCert={() => setShowCertModal(true)}
        />
      )}

      {/* Modal: Launch IKS Course */}
      {showCourseModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Launch NEP 2020 IKS Credit Course</h3>
            <form onSubmit={handleCreateCourse} className="space-y-3">
              <Input
                placeholder="Course Title"
                value={courseForm.course_title}
                onChange={(e) => setCourseForm({ ...courseForm, course_title: e.target.value })}
                required
              />
              <Input
                placeholder="Faculty Lead"
                value={courseForm.faculty_lead}
                onChange={(e) => setCourseForm({ ...courseForm, faculty_lead: e.target.value })}
                required
              />
              <select
                value={courseForm.iks_domain}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, iks_domain: e.target.value as IksDomain })
                }
                className="w-full h-9 text-sm rounded-md border border-border bg-background px-3 text-foreground"
              >
                <option value="Computational Linguistics & Panini Grammar">Panini Grammar</option>
                <option value="Vedic Mathematics & Astronomy">Vedic Math & Astronomy</option>
                <option value="Ancient Metallurgy & Material Science">Metallurgy & Materials</option>
                <option value="Bharatiya Architecture & Vastu Shilpa">Vastu Shilpa Architecture</option>
              </select>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowCourseModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white">
                  Publish Course
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Enroll IKS Intern */}
      {showInternModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Enroll MoE-AICTE IKS Research Intern</h3>
            <form onSubmit={handleEnrollIntern} className="space-y-3">
              <Input
                placeholder="Scholar Name"
                value={internForm.scholar_name}
                onChange={(e) => setInternForm({ ...internForm, scholar_name: e.target.value })}
                required
              />
              <Input
                placeholder="APAAR ID (e.g. APAAR-2026-441999)"
                value={internForm.apaar_id}
                onChange={(e) => setInternForm({ ...internForm, apaar_id: e.target.value })}
                required
              />
              <Input
                placeholder="Research Theme"
                value={internForm.research_theme}
                onChange={(e) => setInternForm({ ...internForm, research_theme: e.target.value })}
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowInternModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                  Enroll Intern
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Catalog Manuscript */}
      {showArchiveModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Catalog Digitized Rare Manuscript</h3>
            <form onSubmit={handleCreateArchive} className="space-y-3">
              <Input
                placeholder="Manuscript Title"
                value={archiveForm.manuscript_title}
                onChange={(e) =>
                  setArchiveForm({ ...archiveForm, manuscript_title: e.target.value })
                }
                required
              />
              <Input
                placeholder="Script & Language"
                value={archiveForm.script_language}
                onChange={(e) =>
                  setArchiveForm({ ...archiveForm, script_language: e.target.value })
                }
                required
              />
              <Input
                placeholder="Subject Discipline"
                value={archiveForm.subject_discipline}
                onChange={(e) =>
                  setArchiveForm({ ...archiveForm, subject_discipline: e.target.value })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowArchiveModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Catalog Codex
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Issue IKS Certificate */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Issue Cryptographic IKS Certificate</h3>
            <form onSubmit={handleIssueCert} className="space-y-3">
              <Input
                placeholder="Scholar / Course Code"
                value={certForm.scholar_code}
                onChange={(e) => setCertForm({ ...certForm, scholar_code: e.target.value })}
                required
              />
              <Input
                placeholder="Recipient Name"
                value={certForm.recipient_name}
                onChange={(e) => setCertForm({ ...certForm, recipient_name: e.target.value })}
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
                placeholder="Score (%)"
                value={certForm.score_pct}
                onChange={(e) => setCertForm({ ...certForm, score_pct: Number(e.target.value) })}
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
