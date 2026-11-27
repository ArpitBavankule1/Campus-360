"use client";

import React, { useState, useEffect } from "react";
import {
  SihSummaryStats,
  SihProblemStatement,
  SihTeamNomination,
  SihInternalEvaluation,
  SihGrandFinaleDossier,
  SihCategory,
  SihTheme,
  SihDifficulty,
  SihAcademicYear,
  SihJuryRecommendation,
} from "@/types";
import {
  SihSpocBanner,
  SihProblemStatementCard,
  SihTeamNominationCard,
  SihEvaluationCard,
  SihGrandFinaleCard,
} from "@/components/sih";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Trophy,
  Award,
  Users,
  Code2,
  Cpu,
  Sparkles,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  PlusCircle,
  FileCheck,
  DollarSign,
  TrendingUp,
  HeartHandshake,
} from "lucide-react";
import { getSihSummaryStats } from "@/lib/sih/sih-engine";

export default function SihPortalPage() {
  const [stats, setStats] = useState<SihSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "statements" | "teams" | "evaluations" | "finale"
  >("overview");

  // Modals state
  const [showRegisterTeamModal, setShowRegisterTeamModal] = useState(false);
  const [showAddPsModal, setShowAddPsModal] = useState(false);
  const [showAddEvaluationModal, setShowAddEvaluationModal] = useState(false);
  const [qrModalDossier, setQrModalDossier] = useState<SihGrandFinaleDossier | null>(null);

  // Form states
  const [teamForm, setTeamForm] = useState({
    team_name: "",
    team_leader_name: "",
    team_leader_email: "",
    team_leader_apaar_id: "",
    department: "Computer Science & Engineering",
    academic_year: "3rd Year" as SihAcademicYear,
    female_members_count: 2,
    total_members_count: 6,
    internal_mentor_name: "Dr. Arvind Deshmukh",
    external_industry_mentor_name: "Industry Fellow",
    ps_code: "SIH1689",
    ps_title: "AI-Powered Real-Time Track Intrusion & Wildlife Crossing Detection System",
    category: "Software" as SihCategory,
  });

  const [psForm, setPsForm] = useState({
    title: "",
    description: "",
    category: "Software" as SihCategory,
    theme: "Smart Automation" as SihTheme,
    organization: "Ministry of Electronics and Information Technology (MeitY)",
    difficulty: "Advanced" as SihDifficulty,
    is_active: true,
    submission_deadline: "2026-11-30T18:00:00Z",
  });

  const [evalForm, setEvalForm] = useState({
    team_code: "SIH-TEAM-2026-1011",
    team_name: "NeuralTrackers",
    ps_code: "SIH1689",
    jury_chair_name: "Dr. K. S. Ramanathan",
    jury_panel: "Academic & Industry Joint Jury",
    novelty_score: 24,
    technical_feasibility_score: 24,
    impact_score: 24,
    presentation_prototype_score: 24,
    jury_recommendation: "Nominated for National SIH Portal" as SihJuryRecommendation,
    remarks: "Innovative solution, high market feasibility and rock-solid demo.",
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/sih/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getSihSummaryStats());
    } catch {
      setStats(getSihSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleRegisterTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamForm.team_name || !teamForm.team_leader_name || !teamForm.team_leader_email) return;
    try {
      await fetch("/api/sih/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teamForm),
      });
      setShowRegisterTeamModal(false);
      setTeamForm({
        team_name: "",
        team_leader_name: "",
        team_leader_email: "",
        team_leader_apaar_id: "",
        department: "Computer Science & Engineering",
        academic_year: "3rd Year",
        female_members_count: 2,
        total_members_count: 6,
        internal_mentor_name: "Dr. Arvind Deshmukh",
        external_industry_mentor_name: "Industry Fellow",
        ps_code: "SIH1689",
        ps_title: "AI-Powered Real-Time Track Intrusion & Wildlife Crossing Detection System",
        category: "Software",
      });
      fetchStats();
    } catch {
      fetchStats();
      setShowRegisterTeamModal(false);
    }
  };

  const handleAddPs = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!psForm.title || !psForm.organization) return;
    try {
      await fetch("/api/sih/problem-statements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(psForm),
      });
      setShowAddPsModal(false);
      setPsForm({
        title: "",
        description: "",
        category: "Software",
        theme: "Smart Automation",
        organization: "Ministry of Electronics and Information Technology (MeitY)",
        difficulty: "Advanced",
        is_active: true,
        submission_deadline: "2026-11-30T18:00:00Z",
      });
      fetchStats();
    } catch {
      fetchStats();
      setShowAddPsModal(false);
    }
  };

  const handleAddEvaluation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/sih/evaluations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(evalForm),
      });
      setShowAddEvaluationModal(false);
      fetchStats();
    } catch {
      fetchStats();
      setShowAddEvaluationModal(false);
    }
  };

  const handleNominateToNational = async (team: SihTeamNomination) => {
    try {
      await fetch("/api/sih/teams", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          team_code: team.team_code,
          status: "Nominated to National Portal",
        }),
      });
      fetchStats();
    } catch {
      fetchStats();
    }
  };

  const currentStats = stats || getSihSummaryStats();

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      {currentStats.spoc && (
        <SihSpocBanner
          spoc={currentStats.spoc}
          onOpenRegisterTeam={() => setShowRegisterTeamModal(true)}
          onOpenAddPs={() => setShowAddPsModal(true)}
          onOpenAddEvaluation={() => setShowAddEvaluationModal(true)}
        />
      )}

      {/* KPI Highlight Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-amber-500">
              <Trophy className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-amber-500/10 text-amber-600 border-amber-500/30">
                Phase 62
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.nationalTrophiesWon}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                National Trophies
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-blue-500">
              <Users className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-blue-500/10 text-blue-600 border-blue-500/30">
                Internal
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.totalInternalTeams}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Internal Hackathon Teams
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-purple-500">
              <ShieldCheck className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-purple-500/10 text-purple-600 border-purple-500/30">
                Nominated
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.nominatedNationalTeams}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                National Portal Nominees
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-rose-500/10 to-rose-600/5 border-rose-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-rose-500">
              <Award className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-rose-500/10 text-rose-600 border-rose-500/30">
                Finalists
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.grandFinaleTeams}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Grand Finale Teams
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border-emerald-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-emerald-500">
              <DollarSign className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                Prize Money
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                ₹{(currentStats.totalPrizeWon / 100000).toFixed(1)}L
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Total Won
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border-cyan-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-cyan-500">
              <TrendingUp className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-cyan-500/10 text-cyan-600 border-cyan-500/30">
                Travel
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                ₹{(currentStats.totalTravelGrants / 1000).toFixed(0)}k
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Travel Grants
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-pink-500/10 to-pink-600/5 border-pink-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-pink-500">
              <HeartHandshake className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-pink-500/10 text-pink-600 border-pink-500/30">
                Diversity
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.femaleParticipationRate}%
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Female Roster Share
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-3">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeTab === "overview" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("overview")}
          >
            <Trophy className="w-4 h-4 mr-1.5" />
            Overview
          </Button>
          <Button
            variant={activeTab === "statements" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("statements")}
          >
            <Code2 className="w-4 h-4 mr-1.5" />
            Problem Statements ({currentStats.problemStatements?.length || 0})
          </Button>
          <Button
            variant={activeTab === "teams" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("teams")}
          >
            <Users className="w-4 h-4 mr-1.5" />
            Teams & Nominations ({currentStats.teams?.length || 0})
          </Button>
          <Button
            variant={activeTab === "evaluations" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("evaluations")}
          >
            <FileCheck className="w-4 h-4 mr-1.5" />
            Internal Jury Evaluations ({currentStats.evaluations?.length || 0})
          </Button>
          <Button
            variant={activeTab === "finale" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("finale")}
          >
            <Award className="w-4 h-4 mr-1.5" />
            Grand Finale Vault ({currentStats.finaleDossiers?.length || 0})
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchStats}
            disabled={loading}
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1 ${loading ? "animate-spin" : ""}`} />
            Sync SIH
          </Button>
          <a
            href="https://sih.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1" />
            Official SIH Portal
          </a>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <SihTeamNominationCard
            teams={currentStats.teams || []}
            onRegisterTeam={() => setShowRegisterTeamModal(true)}
            onNominateToNational={handleNominateToNational}
          />
          <SihProblemStatementCard
            problemStatements={currentStats.problemStatements || []}
            onApplyWithTeam={() => setShowRegisterTeamModal(true)}
          />
          <SihGrandFinaleCard
            dossiers={currentStats.finaleDossiers || []}
            onVerifyQr={(d) => setQrModalDossier(d)}
          />
        </div>
      )}

      {activeTab === "statements" && (
        <SihProblemStatementCard
          problemStatements={currentStats.problemStatements || []}
          onApplyWithTeam={() => setShowRegisterTeamModal(true)}
        />
      )}

      {activeTab === "teams" && (
        <SihTeamNominationCard
          teams={currentStats.teams || []}
          onRegisterTeam={() => setShowRegisterTeamModal(true)}
          onNominateToNational={handleNominateToNational}
        />
      )}

      {activeTab === "evaluations" && (
        <SihEvaluationCard
          evaluations={currentStats.evaluations || []}
          onRecordEvaluation={() => setShowAddEvaluationModal(true)}
        />
      )}

      {activeTab === "finale" && (
        <SihGrandFinaleCard
          dossiers={currentStats.finaleDossiers || []}
          onVerifyQr={(d) => setQrModalDossier(d)}
        />
      )}

      {/* Register Team Modal */}
      {showRegisterTeamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-amber-500" />
                  <h3 className="font-semibold text-lg">Nominate Team for SIH 2026</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowRegisterTeamModal(false)}
                >
                  ✕
                </Button>
              </div>

              <form onSubmit={handleRegisterTeam} className="space-y-4 pt-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Team Name
                  </label>
                  <Input
                    placeholder="e.g. NeuralTrackers"
                    value={teamForm.team_name}
                    onChange={(e) => setTeamForm({ ...teamForm, team_name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Team Leader Name
                    </label>
                    <Input
                      placeholder="e.g. Ananya Deshmukh"
                      value={teamForm.team_leader_name}
                      onChange={(e) => setTeamForm({ ...teamForm, team_leader_name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Leader Email
                    </label>
                    <Input
                      type="email"
                      placeholder="ananya@campuslens.edu"
                      value={teamForm.team_leader_email}
                      onChange={(e) => setTeamForm({ ...teamForm, team_leader_email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Leader APAAR ID
                    </label>
                    <Input
                      placeholder="APAAR-2026-XXXXXX"
                      value={teamForm.team_leader_apaar_id}
                      onChange={(e) => setTeamForm({ ...teamForm, team_leader_apaar_id: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Category
                    </label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={teamForm.category}
                      onChange={(e) => setTeamForm({ ...teamForm, category: e.target.value as SihCategory })}
                    >
                      <option value="Software">Software</option>
                      <option value="Hardware">Hardware</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Department
                    </label>
                    <Input
                      value={teamForm.department}
                      onChange={(e) => setTeamForm({ ...teamForm, department: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Female Members (Mandatory SIH Rule)
                    </label>
                    <Input
                      type="number"
                      min={1}
                      max={6}
                      value={teamForm.female_members_count}
                      onChange={(e) => setTeamForm({ ...teamForm, female_members_count: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Problem Statement Code
                  </label>
                  <Input
                    placeholder="e.g. SIH1689"
                    value={teamForm.ps_code}
                    onChange={(e) => setTeamForm({ ...teamForm, ps_code: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowRegisterTeamModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Submit Nomination
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Problem Statement Modal */}
      {showAddPsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-blue-500" />
                  <h3 className="font-semibold text-lg">Add SIH Problem Statement</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowAddPsModal(false)}>
                  ✕
                </Button>
              </div>

              <form onSubmit={handleAddPs} className="space-y-4 pt-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Title</label>
                  <Input
                    placeholder="e.g. AI-Based Crop Desiccation Alert"
                    value={psForm.title}
                    onChange={(e) => setPsForm({ ...psForm, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Ministry / Organization
                  </label>
                  <Input
                    placeholder="e.g. Ministry of Railways"
                    value={psForm.organization}
                    onChange={(e) => setPsForm({ ...psForm, organization: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Category</label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={psForm.category}
                      onChange={(e) => setPsForm({ ...psForm, category: e.target.value as SihCategory })}
                    >
                      <option value="Software">Software</option>
                      <option value="Hardware">Hardware</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Theme</label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={psForm.theme}
                      onChange={(e) => setPsForm({ ...psForm, theme: e.target.value as SihTheme })}
                    >
                      <option value="Smart Automation">Smart Automation</option>
                      <option value="Clean & Green Tech">Clean & Green Tech</option>
                      <option value="Agriculture & Rural Tech">Agriculture & Rural Tech</option>
                      <option value="MedTech / Healthcare">MedTech / Healthcare</option>
                      <option value="Disaster Management">Disaster Management</option>
                      <option value="Smart Vehicles">Smart Vehicles</option>
                      <option value="Robotics & Drones">Robotics & Drones</option>
                      <option value="Heritage & Culture">Heritage & Culture</option>
                      <option value="Renewable Energy">Renewable Energy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Description</label>
                  <textarea
                    className="w-full min-h-[80px] p-2 rounded-md border border-input bg-background text-sm"
                    value={psForm.description}
                    onChange={(e) => setPsForm({ ...psForm, description: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={() => setShowAddPsModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Publish PS
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Record Evaluation Modal */}
      {showAddEvaluationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-purple-500" />
                  <h3 className="font-semibold text-lg">Record Internal Jury Evaluation</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowAddEvaluationModal(false)}>
                  ✕
                </Button>
              </div>

              <form onSubmit={handleAddEvaluation} className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Team Code</label>
                    <Input
                      value={evalForm.team_code}
                      onChange={(e) => setEvalForm({ ...evalForm, team_code: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Team Name</label>
                    <Input
                      value={evalForm.team_name}
                      onChange={(e) => setEvalForm({ ...evalForm, team_name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Novelty (25 max)
                    </label>
                    <Input
                      type="number"
                      max={25}
                      min={0}
                      value={evalForm.novelty_score}
                      onChange={(e) => setEvalForm({ ...evalForm, novelty_score: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Feasibility (25 max)
                    </label>
                    <Input
                      type="number"
                      max={25}
                      min={0}
                      value={evalForm.technical_feasibility_score}
                      onChange={(e) => setEvalForm({ ...evalForm, technical_feasibility_score: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Impact (25 max)
                    </label>
                    <Input
                      type="number"
                      max={25}
                      min={0}
                      value={evalForm.impact_score}
                      onChange={(e) => setEvalForm({ ...evalForm, impact_score: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Prototype / Demo (25 max)
                    </label>
                    <Input
                      type="number"
                      max={25}
                      min={0}
                      value={evalForm.presentation_prototype_score}
                      onChange={(e) => setEvalForm({ ...evalForm, presentation_prototype_score: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Recommendation</label>
                  <select
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    value={evalForm.jury_recommendation}
                    onChange={(e) =>
                      setEvalForm({ ...evalForm, jury_recommendation: e.target.value as SihJuryRecommendation })
                    }
                  >
                    <option value="Nominated for National SIH Portal">Nominated for National SIH Portal</option>
                    <option value="Waitlisted / Reserve Nominee">Waitlisted / Reserve Nominee</option>
                    <option value="Encouraged for College Incubation">Encouraged for College Incubation</option>
                    <option value="Needs Prototype Refinement">Needs Prototype Refinement</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={() => setShowAddEvaluationModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                    Save Evaluation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* QR Modal */}
      {qrModalDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 space-y-4 text-center">
              <div className="flex justify-between items-center border-b pb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span className="font-semibold text-sm">SIH Cryptographic Dossier QR</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setQrModalDossier(null)}>
                  ✕
                </Button>
              </div>

              <div className="p-4 bg-muted/40 rounded-lg flex flex-col items-center">
                <div className="text-xs font-mono font-bold text-primary mb-2">
                  {qrModalDossier.dossier_code}
                </div>
                <div className="w-36 h-36 border-2 border-dashed border-primary/40 rounded-md flex items-center justify-center bg-background/80 font-mono text-[10px] break-all p-2 text-muted-foreground">
                  {qrModalDossier.qr_payload}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  Center: {qrModalDossier.nodal_center_name}
                </div>
                <div className="text-xs text-muted-foreground font-mono mt-1 break-all">
                  Hash: {qrModalDossier.verification_hash}
                </div>
              </div>

              <Button
                className="w-full"
                variant="outline"
                size="sm"
                onClick={() => setQrModalDossier(null)}
              >
                Close Verification
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
