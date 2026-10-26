"use client";

import React, { useState, useEffect } from "react";
import { NdliSummaryStats, NdliClubEvent, NdliMemberRole, NdliResourceType, NdliDiscipline, NdliEventCategory, NdliCertificateType } from "@/types";
import {
  NdliClubBanner,
  MemberDirectoryCard,
  DigitalRepositoryCard,
  ClubEventCard,
  NdliCertificateCard,
} from "@/components/ndli";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Users,
  Trophy,
  Award,
  Clock,
  Sparkles,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Building,
  KeyRound,
  FileCheck,
  PlusCircle,
} from "lucide-react";
import { getNdliSummaryStats } from "@/lib/ndli/ndli-engine";

export default function NdliPortalPage() {
  const [stats, setStats] = useState<NdliSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "repository" | "members" | "events" | "certificates"
  >("overview");

  // Modals state
  const [showRegisterMemberModal, setShowRegisterMemberModal] = useState(false);
  const [showAddResourceModal, setShowAddResourceModal] = useState(false);
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const [showIssueCertModal, setShowIssueCertModal] = useState(false);

  // Form states
  const [memberForm, setMemberForm] = useState({
    full_name: "",
    email: "",
    member_role: "Student" as NdliMemberRole,
    department: "Computer Science & Engineering",
    ndli_user_id: "",
  });

  const [resourceForm, setResourceForm] = useState({
    title: "",
    author: "",
    resource_type: "Textbook" as NdliResourceType,
    discipline: "Computer Science & Engineering" as NdliDiscipline,
    access_url: "",
    source_repository: "NDLI Central IIT-Kharagpur",
  });

  const [eventForm, setEventForm] = useState({
    title: "",
    event_category: "Reading Challenge" as NdliEventCategory,
    description: "",
    event_date: "2026-11-20T10:00:00Z",
    venue: "Hybrid / Central Library Auditorium",
    max_capacity: 500,
  });

  const [certForm, setCertForm] = useState({
    recipient_name: "",
    ndli_user_id: "",
    certificate_type: "National Reading Champion" as NdliCertificateType,
    event_title: "National Digital Reading Month Challenge 2026",
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/ndli/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getNdliSummaryStats());
    } catch {
      setStats(getNdliSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberForm.full_name || !memberForm.email || !memberForm.ndli_user_id) return;
    try {
      await fetch("/api/ndli/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(memberForm),
      });
      setShowRegisterMemberModal(false);
      setMemberForm({
        full_name: "",
        email: "",
        member_role: "Student",
        department: "Computer Science & Engineering",
        ndli_user_id: "",
      });
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resourceForm.title || !resourceForm.author || !resourceForm.access_url) return;
    try {
      await fetch("/api/ndli/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resourceForm),
      });
      setShowAddResourceModal(false);
      setResourceForm({
        title: "",
        author: "",
        resource_type: "Textbook",
        discipline: "Computer Science & Engineering",
        access_url: "",
        source_repository: "NDLI Central IIT-Kharagpur",
      });
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.description) return;
    try {
      await fetch("/api/ndli/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm),
      });
      setShowCreateEventModal(false);
      setEventForm({
        title: "",
        event_category: "Reading Challenge",
        description: "",
        event_date: "2026-11-20T10:00:00Z",
        venue: "Hybrid / Central Library Auditorium",
        max_capacity: 500,
      });
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certForm.recipient_name || !certForm.ndli_user_id) return;
    try {
      await fetch("/api/ndli/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      setShowIssueCertModal(false);
      setCertForm({
        recipient_name: "",
        ndli_user_id: "",
        certificate_type: "National Reading Champion",
        event_title: "National Digital Reading Month Challenge 2026",
      });
      fetchStats();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="h-8 w-8 animate-spin text-emerald-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading National Digital Library of India (NDLI) Gateway...
          </p>
        </div>
      </div>
    );
  }

  const currentStats = stats || getNdliSummaryStats();

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header & Badges */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border/40 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-bold">
              Phase 61: MoE National Digital Library of India Gateway
            </Badge>
            <Badge variant="outline" className="text-xs text-muted-foreground font-mono">
              NDLI Club • IIT Kharagpur NMEICT Central Repository
            </Badge>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground mt-1.5">
            National Digital Library of India (NDLI) & Institutional Club
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Institutional digital knowledge repository, reading marathon challenges, patron member passports, and verified credentials
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchStats}
            className="border-border text-foreground hover:bg-muted/40"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Sync NDLI API
          </Button>
          <a
            href="https://ndl.iitkgp.ac.in"
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5"
            )}
          >
            <span>Central Portal</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Main Banner */}
      <NdliClubBanner
        club={currentStats.club}
        onOpenRegisterMember={() => setShowRegisterMemberModal(true)}
        onOpenCreateEvent={() => setShowCreateEventModal(true)}
        onOpenAddResource={() => setShowAddResourceModal(true)}
      />

      {/* Interactive Tabs */}
      <div className="flex items-center gap-2 border-b border-border/60 overflow-x-auto pb-2">
        <Button
          variant={activeTab === "overview" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("overview")}
          className={activeTab === "overview" ? "bg-emerald-600 text-white" : "text-muted-foreground"}
        >
          <Sparkles className="h-4 w-4 mr-1.5" />
          Overview & Governance
        </Button>
        <Button
          variant={activeTab === "repository" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("repository")}
          className={activeTab === "repository" ? "bg-emerald-600 text-white" : "text-muted-foreground"}
        >
          <BookOpen className="h-4 w-4 mr-1.5" />
          National Repository ({currentStats.resources.length})
        </Button>
        <Button
          variant={activeTab === "members" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("members")}
          className={activeTab === "members" ? "bg-emerald-600 text-white" : "text-muted-foreground"}
        >
          <Users className="h-4 w-4 mr-1.5" />
          Patron Directory ({currentStats.members.length})
        </Button>
        <Button
          variant={activeTab === "events" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("events")}
          className={activeTab === "events" ? "bg-emerald-600 text-white" : "text-muted-foreground"}
        >
          <Trophy className="h-4 w-4 mr-1.5" />
          Activities & Challenges ({currentStats.events.length})
        </Button>
        <Button
          variant={activeTab === "certificates" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("certificates")}
          className={activeTab === "certificates" ? "bg-emerald-600 text-white" : "text-muted-foreground"}
        >
          <Award className="h-4 w-4 mr-1.5" />
          Verifiable Credentials ({currentStats.certificates.length})
        </Button>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-border/60 bg-card/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <BookOpen className="h-4 w-4" />
                <span>NDLI National Commons Integration</span>
              </div>
              <h4 className="text-base font-bold text-foreground">100M+ Digital Learning Assets</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Direct single-sign-on access to IIT-Kharagpur curated textbooks, IEEE conference proceedings, Shodhganga theses, and NPTEL courseware.
              </p>
            </Card>

            <Card className="border-border/60 bg-card/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Award className="h-4 w-4" />
                <span>NAAC Criterion 4.2 Score</span>
              </div>
              <h4 className="text-base font-bold text-foreground">{currentStats.naacComplianceScore}% Benchmarked</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Full compliance with National Assessment and Accreditation Council Library Learning Resources and student e-resource utilization metrics.
              </p>
            </Card>

            <Card className="border-border/60 bg-card/60 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
                <Trophy className="h-4 w-4" />
                <span>National Reading Challenges</span>
              </div>
              <h4 className="text-base font-bold text-foreground">All-India Rank #4 Institutional Club</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Campus-wide participation in National Reading Month, algorithmic trivia quizzes, and peer book review distinction hackathons.
              </p>
            </Card>
          </div>

          <DigitalRepositoryCard
            resources={currentStats.resources.slice(0, 4)}
            onCurateNew={() => setShowAddResourceModal(true)}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ClubEventCard
              events={currentStats.events}
              onHostNew={() => setShowCreateEventModal(true)}
            />
            <NdliCertificateCard
              certificates={currentStats.certificates}
              onIssueNew={() => setShowIssueCertModal(true)}
            />
          </div>
        </div>
      )}

      {/* Tab 2: Repository */}
      {activeTab === "repository" && (
        <DigitalRepositoryCard
          resources={currentStats.resources}
          onCurateNew={() => setShowAddResourceModal(true)}
        />
      )}

      {/* Tab 3: Members */}
      {activeTab === "members" && (
        <MemberDirectoryCard
          members={currentStats.members}
          onEnrollNew={() => setShowRegisterMemberModal(true)}
        />
      )}

      {/* Tab 4: Events */}
      {activeTab === "events" && (
        <ClubEventCard
          events={currentStats.events}
          onHostNew={() => setShowCreateEventModal(true)}
        />
      )}

      {/* Tab 5: Certificates */}
      {activeTab === "certificates" && (
        <NdliCertificateCard
          certificates={currentStats.certificates}
          onIssueNew={() => setShowIssueCertModal(true)}
        />
      )}

      {/* MODAL: Register New Patron */}
      {showRegisterMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-emerald-400" />
                <span>Enroll NDLI Institutional Patron</span>
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowRegisterMemberModal(false)}
                className="h-7 w-7 p-0"
              >
                ✕
              </Button>
            </div>

            <form onSubmit={handleCreateMember} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-foreground">Full Name</label>
                <Input
                  required
                  placeholder="e.g., Ishaan Sharma"
                  value={memberForm.full_name}
                  onChange={(e) => setMemberForm({ ...memberForm, full_name: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Institutional Email</label>
                <Input
                  required
                  type="email"
                  placeholder="e.g., ishaan.sharma@campuslens.edu"
                  value={memberForm.email}
                  onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Member Role</label>
                  <select
                    value={memberForm.member_role}
                    onChange={(e) => setMemberForm({ ...memberForm, member_role: e.target.value as NdliMemberRole })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Student">Student</option>
                    <option value="Faculty">Faculty</option>
                    <option value="Research Scholar">Research Scholar</option>
                    <option value="Alumni">Alumni</option>
                    <option value="Executive Member">Executive Member</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Department</label>
                  <Input
                    required
                    placeholder="e.g., Computer Science & Eng"
                    value={memberForm.department}
                    onChange={(e) => setMemberForm({ ...memberForm, department: e.target.value })}
                    className="mt-1 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">NDLI National User ID</label>
                <Input
                  required
                  placeholder="e.g., NDLI-IN-2026-992011"
                  value={memberForm.ndli_user_id}
                  onChange={(e) => setMemberForm({ ...memberForm, ndli_user_id: e.target.value })}
                  className="mt-1 text-xs font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowRegisterMemberModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Confirm Enrollment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Curate Asset */}
      {showAddResourceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-emerald-400" />
                <span>Curate National Digital Asset</span>
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddResourceModal(false)}
                className="h-7 w-7 p-0"
              >
                ✕
              </Button>
            </div>

            <form onSubmit={handleCreateResource} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-foreground">Resource Title</label>
                <Input
                  required
                  placeholder="e.g., Quantum Computing: Algorithms & Architectures"
                  value={resourceForm.title}
                  onChange={(e) => setResourceForm({ ...resourceForm, title: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Author(s) / Curator</label>
                <Input
                  required
                  placeholder="e.g., Prof. Rajiv V. Sharma"
                  value={resourceForm.author}
                  onChange={(e) => setResourceForm({ ...resourceForm, author: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Resource Type</label>
                  <select
                    value={resourceForm.resource_type}
                    onChange={(e) => setResourceForm({ ...resourceForm, resource_type: e.target.value as NdliResourceType })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Textbook">Textbook</option>
                    <option value="Research Article">Research Article</option>
                    <option value="Thesis & Dissertation">Thesis & Dissertation</option>
                    <option value="Audio/Video Lecture">Audio/Video Lecture</option>
                    <option value="Simulated Experiment">Simulated Experiment</option>
                    <option value="Historical Manuscript">Historical Manuscript</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Discipline</label>
                  <select
                    value={resourceForm.discipline}
                    onChange={(e) => setResourceForm({ ...resourceForm, discipline: e.target.value as NdliDiscipline })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                    <option value="Electrical & Electronics">Electrical & Electronics</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Biotechnology & Health">Biotechnology & Health</option>
                    <option value="Physical Sciences">Physical Sciences</option>
                    <option value="Humanities & Social Sciences">Humanities & Social Sciences</option>
                    <option value="Management & Commerce">Management & Commerce</option>
                    <option value="Law & Public Policy">Law & Public Policy</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">NDLI Access URL</label>
                <Input
                  required
                  placeholder="https://ndl.iitkgp.ac.in/document/..."
                  value={resourceForm.access_url}
                  onChange={(e) => setResourceForm({ ...resourceForm, access_url: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddResourceModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Curate Asset
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Host Activity */}
      {showCreateEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span>Host NDLI Club Activity</span>
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreateEventModal(false)}
                className="h-7 w-7 p-0"
              >
                ✕
              </Button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-foreground">Activity Title</label>
                <Input
                  required
                  placeholder="e.g., National Storytelling & Scientific Writing Contest"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Category</label>
                  <select
                    value={eventForm.event_category}
                    onChange={(e) => setEventForm({ ...eventForm, event_category: e.target.value as NdliEventCategory })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="Reading Challenge">Reading Challenge</option>
                    <option value="National Quiz">National Quiz</option>
                    <option value="Book Review Hackathon">Book Review Hackathon</option>
                    <option value="Author Interactive Webinar">Author Interactive Webinar</option>
                    <option value="Digital Storytelling">Digital Storytelling</option>
                    <option value="Research Methodology Workshop">Research Methodology Workshop</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Max Capacity</label>
                  <Input
                    type="number"
                    value={eventForm.max_capacity}
                    onChange={(e) => setEventForm({ ...eventForm, max_capacity: Number(e.target.value) })}
                    className="mt-1 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">Description & Objectives</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Outline the event timeline, scoring criteria, and reading materials..."
                  value={eventForm.description}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  className="mt-1 w-full rounded-md border border-input bg-background p-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCreateEventModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Publish Activity
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Issue Credential */}
      {showIssueCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-400" />
                <span>Issue Cryptographic NDLI Credential</span>
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowIssueCertModal(false)}
                className="h-7 w-7 p-0"
              >
                ✕
              </Button>
            </div>

            <form onSubmit={handleIssueCert} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-foreground">Recipient Scholar Name</label>
                <Input
                  required
                  placeholder="e.g., Aarav Sharma"
                  value={certForm.recipient_name}
                  onChange={(e) => setCertForm({ ...certForm, recipient_name: e.target.value })}
                  className="mt-1 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground">NDLI National User ID</label>
                <Input
                  required
                  placeholder="e.g., NDLI-IN-2026-881920"
                  value={certForm.ndli_user_id}
                  onChange={(e) => setCertForm({ ...certForm, ndli_user_id: e.target.value })}
                  className="mt-1 text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground">Credential Type</label>
                  <select
                    value={certForm.certificate_type}
                    onChange={(e) => setCertForm({ ...certForm, certificate_type: e.target.value as NdliCertificateType })}
                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  >
                    <option value="National Reading Champion">National Reading Champion</option>
                    <option value="Knowledge Master Quiz">Knowledge Master Quiz</option>
                    <option value="NDLI Club Executive Citation">NDLI Club Executive Citation</option>
                    <option value="Book Review Distinction">Book Review Distinction</option>
                    <option value="Webinar Participation">Webinar Participation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground">Associated Event / Citation</label>
                  <Input
                    required
                    value={certForm.event_title}
                    onChange={(e) => setCertForm({ ...certForm, event_title: e.target.value })}
                    className="mt-1 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border/60">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowIssueCertModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Generate & Sign Credential
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
