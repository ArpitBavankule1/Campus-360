"use client";

import React, { useState, useEffect } from "react";
import { NadSummaryStats, NadVerificationChannel } from "@/types";
import {
  NadIssuerBanner,
  NadAwardTemplatesCard,
  NadCredentialsVaultCard,
  NadEmployerVerificationsCard,
  NadMerkleAnchorCard,
} from "@/components/nad";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FileText,
  Award,
  ShieldCheck,
  KeyRound,
  RefreshCw,
  Users,
  CheckCircle2,
} from "lucide-react";
import { getNadSummaryStats } from "@/lib/nad/nad-engine";

export default function NadPortalPage() {
  const [stats, setStats] = useState<NadSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "templates" | "credentials" | "verifications" | "anchors"
  >("overview");

  const [showPushModal, setShowPushModal] = useState(false);
  const [showAnchorModal, setShowAnchorModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);

  const [credForm, setCredForm] = useState({
    student_name: "",
    roll_number: "",
    apaar_id: "",
    program_name: "B.Tech Computer Science & Engineering",
    graduation_year: "2026",
    cgpa_or_grade: "9.15 CGPA",
    doc_type: "Degree Certificate (DEGREE)",
  });

  const [anchorForm, setAnchorForm] = useState({
    merkle_batch_id: "BATCH-2026-Q4-065",
    records_count: 520,
    anchor_network: "NIC National Blockchain (Vishwasya)",
    sealed_by_officer: "Dr. R. K. Deshmukh (CoE)",
  });

  const [verifyForm, setVerifyForm] = useState({
    verifier_organization: "",
    nad_uri: "in.ac.mitar-2026-DGR-810421",
    student_name: "Ananya R. Deshmukh",
    verification_channel: "API Setu / DigiLocker Pull API" as NadVerificationChannel,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/nad/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getNadSummaryStats());
    } catch {
      setStats(getNadSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handlePushCredential = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nad/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credForm),
      });
      if (res.ok) {
        setShowPushModal(false);
        setCredForm({
          student_name: "",
          roll_number: "",
          apaar_id: "",
          program_name: "B.Tech Computer Science & Engineering",
          graduation_year: "2026",
          cgpa_or_grade: "9.15 CGPA",
          doc_type: "Degree Certificate (DEGREE)",
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSyncCredential = async (nadUri: string) => {
    try {
      const res = await fetch("/api/nad/credentials", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nad_uri: nadUri, sync_status: "Synced to DigiLocker Vault" }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateAnchor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nad/anchors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(anchorForm),
      });
      if (res.ok) {
        setShowAnchorModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRecordVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/nad/verifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(verifyForm),
      });
      if (res.ok) {
        setShowVerifyModal(false);
        setVerifyForm({
          verifier_organization: "",
          nad_uri: "in.ac.mitar-2026-DGR-810421",
          student_name: "Ananya R. Deshmukh",
          verification_channel: "API Setu / DigiLocker Pull API",
        });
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
          <RefreshCw className="h-7 w-7 animate-spin text-sky-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading DigiLocker NAD Gateway...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6 max-w-7xl">
      <NadIssuerBanner
        issuer={stats.issuer}
        onOpenPushCredential={() => setShowPushModal(true)}
        onOpenCreateAnchor={() => setShowAnchorModal(true)}
        onOpenRecordVerification={() => setShowVerifyModal(true)}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Awards Pushed
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.totalAwardsPushed.toLocaleString("en-IN")}
              </div>
              <span className="text-[10px] text-sky-400">
                {stats.templatesCount} Approved XML Schemas
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
              <FileText className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                APAAR Synced
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.apaarLinkedStudentsCount.toLocaleString("en-IN")}
              </div>
              <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
                <CheckCircle2 className="h-3 w-3" /> {stats.syncedCredentialsCount} Vault Entries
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
                Merkle Anchors
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.merkleBatchesAnchored} Batches
              </div>
              <span className="text-[10px] text-indigo-400">NIC Vishwasya Chain</span>
            </div>
            <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <KeyRound className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Verifier Audits
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.authenticVerificationsCount} Matched
              </div>
              <span className="text-[10px] text-amber-400">
                {stats.verifierApiUptimePct}% API Uptime • Phase 73
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border/60 gap-1 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "overview"
              ? "border-sky-500 text-sky-400 bg-sky-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="h-4 w-4" />
          NAD Overview
        </button>
        <button
          onClick={() => setActiveTab("templates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "templates"
              ? "border-sky-500 text-sky-400 bg-sky-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4" />
          Schemas ({stats.templates.length})
        </button>
        <button
          onClick={() => setActiveTab("credentials")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "credentials"
              ? "border-sky-500 text-sky-400 bg-sky-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          Credentials ({stats.credentials.length})
        </button>
        <button
          onClick={() => setActiveTab("verifications")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "verifications"
              ? "border-sky-500 text-sky-400 bg-sky-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          Employer Audits ({stats.verifications.length})
        </button>
        <button
          onClick={() => setActiveTab("anchors")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "anchors"
              ? "border-sky-500 text-sky-400 bg-sky-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <KeyRound className="h-4 w-4" />
          Merkle Anchors ({stats.anchors.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <NadAwardTemplatesCard templates={stats.templates} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <NadCredentialsVaultCard
              credentials={stats.credentials}
              onPushCredential={() => setShowPushModal(true)}
              onSyncNow={handleSyncCredential}
            />
            <NadEmployerVerificationsCard
              verifications={stats.verifications}
              onRecordVerification={() => setShowVerifyModal(true)}
            />
          </div>
        </div>
      )}

      {activeTab === "templates" && <NadAwardTemplatesCard templates={stats.templates} />}

      {activeTab === "credentials" && (
        <NadCredentialsVaultCard
          credentials={stats.credentials}
          onPushCredential={() => setShowPushModal(true)}
          onSyncNow={handleSyncCredential}
        />
      )}

      {activeTab === "verifications" && (
        <NadEmployerVerificationsCard
          verifications={stats.verifications}
          onRecordVerification={() => setShowVerifyModal(true)}
        />
      )}

      {activeTab === "anchors" && (
        <NadMerkleAnchorCard
          anchors={stats.anchors}
          onCreateAnchor={() => setShowAnchorModal(true)}
        />
      )}

      {/* MODAL 1: Push Credential */}
      {showPushModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Push Credential to DigiLocker NAD</h3>
              <button onClick={() => setShowPushModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handlePushCredential} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Student Name</label>
                <Input
                  required
                  value={credForm.student_name}
                  onChange={(e) => setCredForm({ ...credForm, student_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Roll Number</label>
                  <Input
                    required
                    value={credForm.roll_number}
                    onChange={(e) => setCredForm({ ...credForm, roll_number: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">APAAR ID</label>
                  <Input
                    required
                    placeholder="APAAR-2026-..."
                    value={credForm.apaar_id}
                    onChange={(e) => setCredForm({ ...credForm, apaar_id: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Program</label>
                  <Input
                    required
                    value={credForm.program_name}
                    onChange={(e) => setCredForm({ ...credForm, program_name: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">CGPA / Grade</label>
                  <Input
                    required
                    value={credForm.cgpa_or_grade}
                    onChange={(e) => setCredForm({ ...credForm, cgpa_or_grade: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowPushModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white h-8 text-xs">
                  Sign &amp; Push URI
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Anchor Merkle Batch */}
      {showAnchorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Anchor Batch to NIC Vishwasya</h3>
              <button onClick={() => setShowAnchorModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleCreateAnchor} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Batch Code</label>
                <Input
                  required
                  value={anchorForm.merkle_batch_id}
                  onChange={(e) =>
                    setAnchorForm({ ...anchorForm, merkle_batch_id: e.target.value })
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Records Count</label>
                <Input
                  type="number"
                  required
                  value={anchorForm.records_count}
                  onChange={(e) =>
                    setAnchorForm({ ...anchorForm, records_count: Number(e.target.value) })
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowAnchorModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white h-8 text-xs">
                  Seal Merkle Root
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Record Verification */}
      {showVerifyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Log Employer / Agency Verification</h3>
              <button onClick={() => setShowVerifyModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleRecordVerification} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Verifier Organization</label>
                <Input
                  required
                  placeholder="e.g. Infosys Ltd / UPSC"
                  value={verifyForm.verifier_organization}
                  onChange={(e) =>
                    setVerifyForm({ ...verifyForm, verifier_organization: e.target.value })
                  }
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">NAD URI</label>
                <Input
                  required
                  value={verifyForm.nad_uri}
                  onChange={(e) => setVerifyForm({ ...verifyForm, nad_uri: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Channel</label>
                <select
                  value={verifyForm.verification_channel}
                  onChange={(e) =>
                    setVerifyForm({
                      ...verifyForm,
                      verification_channel: e.target.value as NadVerificationChannel,
                    })
                  }
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="API Setu / DigiLocker Pull API">API Setu / DigiLocker Pull API</option>
                  <option value="QR Cryptographic Offline Scan">QR Cryptographic Offline Scan</option>
                  <option value="Foreign University WES / ECE Portal">Foreign University WES / ECE Portal</option>
                  <option value="UPSC / SSC Statutory Verification">UPSC / SSC Statutory Verification</option>
                </select>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowVerifyModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Verify Signature
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
