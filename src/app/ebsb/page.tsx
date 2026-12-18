"use client";

import React, { useState, useEffect } from "react";
import {
  EbsbSummaryStats,
  EbsbPillarCategory,
  EbsbDelegateRole,
  EbsbAcademicYear,
  EbsbCertificateType,
} from "@/types";
import {
  EbsbClubBanner,
  EbsbPairStateEventsCard,
  EbsbYuvaSangamDelegatesCard,
  EbsbBhashaSangamCard,
  EbsbCertificateVaultCard,
} from "@/components/ebsb";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Theater,
  Users,
  Languages,
  Award,
  RefreshCw,
  Calendar,
  MapPin,
} from "lucide-react";
import { getEbsbSummaryStats } from "@/lib/ebsb/ebsb-engine";

export default function EbsbPortalPage() {
  const [stats, setStats] = useState<EbsbSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "events" | "delegates" | "bhasha" | "certificates"
  >("overview");

  const [showDelegateModal, setShowDelegateModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showPhraseModal, setShowPhraseModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [delegateForm, setDelegateForm] = useState({
    full_name: "",
    delegate_role: "Student Youth Delegate" as EbsbDelegateRole,
    department: "Computer Science & Engineering",
    academic_year: "2nd Year" as EbsbAcademicYear,
    apaar_id: "",
    host_institution: "NIT Rourkela (Odisha)",
    immersion_cohort: "Yuva Sangam Phase-V (MH -> Odisha)",
  });

  const [eventForm, setEventForm] = useState({
    title: "",
    pillar_category: "Parampara (Cultural Heritage & Arts)" as EbsbPillarCategory,
    paired_state_focus: "Odisha",
    venue: "Central Amphitheatre & Kala Kendra",
    participants_count: 200,
    language_phrases_taught: 25,
  });

  const [phraseForm, setPhraseForm] = useState({
    paired_language: "Odia",
    english_phrase: "",
    home_state_script: "",
    paired_state_script: "",
    phonetic_pronunciation: "",
    category_tag: "Greeting & Hospitality",
  });

  const [certForm, setCertForm] = useState({
    delegate_code: "YS-DEL-2026-710201",
    recipient_name: "Aarav Mahesh Kulkarni",
    apaar_id: "APAAR-2026-662101",
    certificate_type: "Yuva Sangam National Immersion Citation" as EbsbCertificateType,
    paired_state: "Odisha",
    immersion_hours: 72,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/ebsb/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getEbsbSummaryStats());
    } catch {
      setStats(getEbsbSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleEnrollDelegate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ebsb/delegates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(delegateForm),
      });
      if (res.ok) {
        setShowDelegateModal(false);
        setDelegateForm({
          full_name: "",
          delegate_role: "Student Youth Delegate",
          department: "Computer Science & Engineering",
          academic_year: "2nd Year",
          apaar_id: "",
          host_institution: "NIT Rourkela (Odisha)",
          immersion_cohort: "Yuva Sangam Phase-V (MH -> Odisha)",
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkCompleted = async (delegateCode: string) => {
    try {
      const res = await fetch("/api/ebsb/delegates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          delegate_code: delegateCode,
          selection_status: "Immersion Completed",
        }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ebsb/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm),
      });
      if (res.ok) {
        setShowEventModal(false);
        setEventForm({
          title: "",
          pillar_category: "Parampara (Cultural Heritage & Arts)",
          paired_state_focus: "Odisha",
          venue: "Central Amphitheatre & Kala Kendra",
          participants_count: 200,
          language_phrases_taught: 25,
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPhrase = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ebsb/bhasha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(phraseForm),
      });
      if (res.ok) {
        setShowPhraseModal(false);
        setPhraseForm({
          paired_language: "Odia",
          english_phrase: "",
          home_state_script: "",
          paired_state_script: "",
          phonetic_pronunciation: "",
          category_tag: "Greeting & Hospitality",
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
      const res = await fetch("/api/ebsb/certificates", {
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
          <RefreshCw className="h-7 w-7 animate-spin text-rose-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading Ek Bharat Shreshtha Bharat (EBSB) Gateway...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6 max-w-7xl">
      {/* Phase 71 Institutional Banner */}
      <EbsbClubBanner
        club={stats.club}
        onOpenEnrollDelegate={() => setShowDelegateModal(true)}
        onOpenCreateEvent={() => setShowEventModal(true)}
        onOpenAddPhrase={() => setShowPhraseModal(true)}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Pair-State Exchange
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.homeState} ↔ {stats.pairedState}
              </div>
              <span className="text-[10px] text-rose-400">
                {stats.yuvaSangamDelegationsCount} Yuva Sangam Tours
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-400">
              <MapPin className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Delegates &amp; Reach
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.totalParticipantsReached.toLocaleString("en-IN")}
              </div>
              <span className="text-[10px] text-amber-400">
                {stats.enrolledDelegatesCount} Club Members ({stats.immersionCompletedCount} Alumni)
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Bhasha Sangam
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.bhashaEntriesCount} Phrases
              </div>
              <span className="text-[10px] text-emerald-400">
                {stats.totalCulturalEvents} 5-P Cultural Events
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Languages className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                NAAC 3.6 Integration
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.naacExtensionScore}%
              </div>
              <span className="text-[10px] text-amber-400 flex items-center gap-0.5">
                <Award className="h-3 w-3" /> Phase 71 Verified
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
              ? "border-rose-500 text-rose-400 bg-rose-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Theater className="h-4 w-4" />
          EBSB Overview
        </button>
        <button
          onClick={() => setActiveTab("events")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "events"
              ? "border-rose-500 text-rose-400 bg-rose-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Calendar className="h-4 w-4" />
          5-P Events ({stats.events.length})
        </button>
        <button
          onClick={() => setActiveTab("delegates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "delegates"
              ? "border-rose-500 text-rose-400 bg-rose-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Users className="h-4 w-4" />
          Yuva Sangam ({stats.delegates.length})
        </button>
        <button
          onClick={() => setActiveTab("bhasha")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "bhasha"
              ? "border-rose-500 text-rose-400 bg-rose-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Languages className="h-4 w-4" />
          Bhasha Sangam ({stats.bhashaBank.length})
        </button>
        <button
          onClick={() => setActiveTab("certificates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "certificates"
              ? "border-rose-500 text-rose-400 bg-rose-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4" />
          Unity Seals ({stats.certificates.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <EbsbPairStateEventsCard
            events={stats.events}
            onCreateEvent={() => setShowEventModal(true)}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EbsbYuvaSangamDelegatesCard
              delegates={stats.delegates.slice(0, 4)}
              onEnrollDelegate={() => setShowDelegateModal(true)}
              onMarkCompleted={handleMarkCompleted}
            />
            <EbsbBhashaSangamCard
              phrases={stats.bhashaBank}
              onAddPhrase={() => setShowPhraseModal(true)}
            />
          </div>
        </div>
      )}

      {activeTab === "events" && (
        <EbsbPairStateEventsCard
          events={stats.events}
          onCreateEvent={() => setShowEventModal(true)}
        />
      )}

      {activeTab === "delegates" && (
        <EbsbYuvaSangamDelegatesCard
          delegates={stats.delegates}
          onEnrollDelegate={() => setShowDelegateModal(true)}
          onMarkCompleted={handleMarkCompleted}
        />
      )}

      {activeTab === "bhasha" && (
        <EbsbBhashaSangamCard
          phrases={stats.bhashaBank}
          onAddPhrase={() => setShowPhraseModal(true)}
        />
      )}

      {activeTab === "certificates" && (
        <EbsbCertificateVaultCard
          certificates={stats.certificates}
          onIssueCertificate={() => setShowCertModal(true)}
        />
      )}

      {/* MODAL 1: Nominate Delegate */}
      {showDelegateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">
                Nominate Yuva Sangam Delegate
              </h3>
              <button onClick={() => setShowDelegateModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleEnrollDelegate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Full Name</label>
                <Input
                  required
                  value={delegateForm.full_name}
                  onChange={(e) => setDelegateForm({ ...delegateForm, full_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Role</label>
                  <select
                    value={delegateForm.delegate_role}
                    onChange={(e) =>
                      setDelegateForm({
                        ...delegateForm,
                        delegate_role: e.target.value as EbsbDelegateRole,
                      })
                    }
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="Student Youth Delegate">Student Youth Delegate</option>
                    <option value="EBSB Cultural Ambassador">EBSB Cultural Ambassador</option>
                    <option value="Faculty Escort Officer">Faculty Escort Officer</option>
                    <option value="Student Nodal Coordinator">Student Nodal Coordinator</option>
                  </select>
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">APAAR ID</label>
                  <Input
                    required
                    placeholder="APAAR-2026-..."
                    value={delegateForm.apaar_id}
                    onChange={(e) => setDelegateForm({ ...delegateForm, apaar_id: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Department</label>
                  <Input
                    required
                    value={delegateForm.department}
                    onChange={(e) => setDelegateForm({ ...delegateForm, department: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Host Institution</label>
                  <Input
                    required
                    value={delegateForm.host_institution}
                    onChange={(e) =>
                      setDelegateForm({ ...delegateForm, host_institution: e.target.value })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowDelegateModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white h-8 text-xs">
                  Confirm Nomination
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Schedule Event */}
      {showEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Schedule EBSB 5-P Event</h3>
              <button onClick={() => setShowEventModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleCreateEvent} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Event Title</label>
                <Input
                  required
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">EBSB Pillar (5 Ps)</label>
                <select
                  value={eventForm.pillar_category}
                  onChange={(e) =>
                    setEventForm({
                      ...eventForm,
                      pillar_category: e.target.value as EbsbPillarCategory,
                    })
                  }
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="Parampara (Cultural Heritage & Arts)">Parampara (Cultural Heritage &amp; Arts)</option>
                  <option value="Paryatan (Tourism & Historical Immersion)">Paryatan (Tourism &amp; Historical Immersion)</option>
                  <option value="Pragati (Development & Tech Showcase)">Pragati (Development &amp; Tech Showcase)</option>
                  <option value="Paraspar Sampark (People-to-People Connect)">Paraspar Sampark (People-to-People Connect)</option>
                  <option value="Prodyogiki (Bhasha Sangam & Innovation)">Prodyogiki (Bhasha Sangam &amp; Innovation)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Venue</label>
                  <Input
                    required
                    value={eventForm.venue}
                    onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Expected Scholars</label>
                  <Input
                    type="number"
                    required
                    value={eventForm.participants_count}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, participants_count: Number(e.target.value) })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowEventModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white h-8 text-xs">
                  Publish Event
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Add Bhasha Phrase */}
      {showPhraseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Add Bhasha Sangam Phrase</h3>
              <button onClick={() => setShowPhraseModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleAddPhrase} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">English Phrase</label>
                <Input
                  required
                  value={phraseForm.english_phrase}
                  onChange={(e) => setPhraseForm({ ...phraseForm, english_phrase: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Home Script (Marathi / Hindi)</label>
                <Input
                  required
                  value={phraseForm.home_state_script}
                  onChange={(e) =>
                    setPhraseForm({ ...phraseForm, home_state_script: e.target.value })
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Paired Script (Odia)</label>
                <Input
                  required
                  value={phraseForm.paired_state_script}
                  onChange={(e) =>
                    setPhraseForm({ ...phraseForm, paired_state_script: e.target.value })
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Phonetic Pronunciation</label>
                <Input
                  required
                  value={phraseForm.phonetic_pronunciation}
                  onChange={(e) =>
                    setPhraseForm({ ...phraseForm, phonetic_pronunciation: e.target.value })
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowPhraseModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs">
                  Save Phrase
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
              <h3 className="text-sm font-bold text-foreground">Issue EBSB Unity Certificate</h3>
              <button onClick={() => setShowCertModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleIssueCertificate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Recipient Name</label>
                <Input
                  required
                  value={certForm.recipient_name}
                  onChange={(e) => setCertForm({ ...certForm, recipient_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Delegate Code</label>
                  <Input
                    required
                    value={certForm.delegate_code}
                    onChange={(e) => setCertForm({ ...certForm, delegate_code: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Certificate Type</label>
                  <select
                    value={certForm.certificate_type}
                    onChange={(e) =>
                      setCertForm({
                        ...certForm,
                        certificate_type: e.target.value as EbsbCertificateType,
                      })
                    }
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="Yuva Sangam National Immersion Citation">Yuva Sangam Citation</option>
                    <option value="Bhasha Sangam Multilingual Ambassador">Bhasha Ambassador</option>
                    <option value="EBSB Best Cultural Contingent Award">Best Cultural Contingent</option>
                    <option value="NAAC 3.6 National Integration Seal">NAAC 3.6 Seal</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Generate QR Seal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
