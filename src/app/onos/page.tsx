"use client";

import React, { useState, useEffect } from "react";
import {
  OnosSummaryStats,
  OnosDisciplineDomain,
  OnosDesignationRole,
  OnosCertificateType,
} from "@/types";
import {
  OnosNodeBanner,
  OnosPublisherConsortiaCard,
  OnosResearcherEntitlementCard,
  OnosApcReimbursementCard,
  OnosCertificateVaultCard,
} from "@/components/onos";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Globe,
  BookOpen,
  Users,
  Receipt,
  Award,
  RefreshCw,
  Download,
  IndianRupee,
  TrendingUp,
} from "lucide-react";
import { getOnosSummaryStats } from "@/lib/onos/onos-engine";

export default function OnosPortalPage() {
  const [stats, setStats] = useState<OnosSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "publishers" | "researchers" | "reimbursements" | "certificates"
  >("overview");

  // Modal visibility states
  const [showResearcherModal, setShowResearcherModal] = useState(false);
  const [showApcModal, setShowApcModal] = useState(false);
  const [showPublisherModal, setShowPublisherModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  // Forms
  const [researcherForm, setResearcherForm] = useState({
    scholar_name: "",
    designation_role: "Ph.D. Research Scholar" as OnosDesignationRole,
    department: "Computer Science & Engineering",
    apaar_or_orcid_id: "",
    email: "",
  });

  const [apcForm, setApcForm] = useState({
    paper_title: "",
    author_name: "",
    doi: "",
    journal_name: "",
    publisher_name: "IEEE Xplore Digital Library",
    apc_amount_inr: 185000,
  });

  const [publisherForm, setPublisherForm] = useState({
    publisher_name: "",
    discipline_domain: "Engineering, Computing & IEEE Standards" as OnosDisciplineDomain,
    journals_included_count: 250,
    impact_factor_median: 4.6,
  });

  const [certForm, setCertForm] = useState({
    entitlement_id: "ONOS-INFED-2026-841201",
    holder_name: "Dr. Siddharth V. Kulkarni",
    apaar_or_orcid_id: "ORCID-0000-0002-8412-9011",
    certificate_type: "Q1 Open-Access APC Grant Citation" as OnosCertificateType,
    downloads_certified: 642,
    apc_supported_inr: 215000,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/onos/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getOnosSummaryStats());
    } catch {
      setStats(getOnosSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleProvisionResearcher = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/onos/researchers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(researcherForm),
      });
      if (res.ok) {
        setShowResearcherModal(false);
        setResearcherForm({
          scholar_name: "",
          designation_role: "Ph.D. Research Scholar",
          department: "Computer Science & Engineering",
          apaar_or_orcid_id: "",
          email: "",
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleRemote = async (entitlementId: string, nextState: boolean) => {
    try {
      const res = await fetch("/api/onos/researchers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entitlement_id: entitlementId, off_campus_remote_enabled: nextState }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitApc = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/onos/reimbursements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apcForm),
      });
      if (res.ok) {
        setShowApcModal(false);
        setApcForm({
          paper_title: "",
          author_name: "",
          doi: "",
          journal_name: "",
          publisher_name: "IEEE Xplore Digital Library",
          apc_amount_inr: 185000,
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveApc = async (claimCode: string) => {
    try {
      const res = await fetch("/api/onos/reimbursements", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apc_claim_code: claimCode }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPublisher = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/onos/publishers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(publisherForm),
      });
      if (res.ok) {
        setShowPublisherModal(false);
        setPublisherForm({
          publisher_name: "",
          discipline_domain: "Engineering, Computing & IEEE Standards",
          journals_included_count: 250,
          impact_factor_median: 4.6,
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
      const res = await fetch("/api/onos/certificates", {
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
          <RefreshCw className="h-7 w-7 animate-spin text-cyan-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading One Nation One Subscription (ONOS) Gateway...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6 max-w-7xl">
      {/* Phase 70 ONOS Institutional Banner */}
      <OnosNodeBanner
        node={stats.node}
        onOpenAddResearcher={() => setShowResearcherModal(true)}
        onOpenSubmitApc={() => setShowApcModal(true)}
        onOpenAddPublisher={() => setShowPublisherModal(true)}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Subscribed Journals
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.totalJournalsIndexed.toLocaleString("en-IN")}+
              </div>
              <span className="text-[10px] text-cyan-400">
                {stats.subscribedPublishersCount} Global Publishers
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
              <BookOpen className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Annual Full-Text Reads
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.annualDownloadsCount.toLocaleString("en-IN")}
              </div>
              <span className="text-[10px] text-indigo-400 flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> {stats.activeRemoteResearchersCount} INFED Scholars
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Download className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                APC Reimbursed
              </span>
              <div className="text-xl font-bold text-foreground">
                ₹{(stats.apcReimbursedTotal / 100000).toFixed(2)}L
              </div>
              <span className="text-[10px] text-emerald-400">
                Pool: ₹{(stats.apcGrantSanctioned / 100000).toFixed(2)}L
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <IndianRupee className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                NAAC 4.2 E-Resources
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.naacCriterion4Score}%
              </div>
              <span className="text-[10px] text-amber-400 flex items-center gap-0.5">
                <Award className="h-3 w-3" /> Phase 70 Verified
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
              ? "border-cyan-500 text-cyan-400 bg-cyan-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Globe className="h-4 w-4" />
          Consortia Hub
        </button>
        <button
          onClick={() => setActiveTab("publishers")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "publishers"
              ? "border-cyan-500 text-cyan-400 bg-cyan-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          Publishers ({stats.publishers.length})
        </button>
        <button
          onClick={() => setActiveTab("researchers")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "researchers"
              ? "border-cyan-500 text-cyan-400 bg-cyan-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Users className="h-4 w-4" />
          INFED Access ({stats.researchers.length})
        </button>
        <button
          onClick={() => setActiveTab("reimbursements")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "reimbursements"
              ? "border-cyan-500 text-cyan-400 bg-cyan-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Receipt className="h-4 w-4" />
          APC Claims ({stats.reimbursements.length})
        </button>
        <button
          onClick={() => setActiveTab("certificates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "certificates"
              ? "border-cyan-500 text-cyan-400 bg-cyan-500/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4" />
          Seals &amp; Passports ({stats.certificates.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <OnosPublisherConsortiaCard
            publishers={stats.publishers}
            onAddPublisher={() => setShowPublisherModal(true)}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OnosResearcherEntitlementCard
              researchers={stats.researchers.slice(0, 4)}
              onProvisionResearcher={() => setShowResearcherModal(true)}
              onToggleRemote={handleToggleRemote}
            />
            <OnosApcReimbursementCard
              reimbursements={stats.reimbursements}
              onSubmitClaim={() => setShowApcModal(true)}
              onApproveClaim={handleApproveApc}
            />
          </div>
        </div>
      )}

      {activeTab === "publishers" && (
        <OnosPublisherConsortiaCard
          publishers={stats.publishers}
          onAddPublisher={() => setShowPublisherModal(true)}
        />
      )}

      {activeTab === "researchers" && (
        <OnosResearcherEntitlementCard
          researchers={stats.researchers}
          onProvisionResearcher={() => setShowResearcherModal(true)}
          onToggleRemote={handleToggleRemote}
        />
      )}

      {activeTab === "reimbursements" && (
        <OnosApcReimbursementCard
          reimbursements={stats.reimbursements}
          onSubmitClaim={() => setShowApcModal(true)}
          onApproveClaim={handleApproveApc}
        />
      )}

      {activeTab === "certificates" && (
        <OnosCertificateVaultCard
          certificates={stats.certificates}
          onIssueCertificate={() => setShowCertModal(true)}
        />
      )}

      {/* MODAL 1: Provision Researcher */}
      {showResearcherModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">
                Provision ONOS INFED Remote Scholar Access
              </h3>
              <button onClick={() => setShowResearcherModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleProvisionResearcher} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Scholar Full Name</label>
                <Input
                  required
                  placeholder="e.g. Dr. Kavita P. Deshmukh"
                  value={researcherForm.scholar_name}
                  onChange={(e) => setResearcherForm({ ...researcherForm, scholar_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Role</label>
                  <select
                    value={researcherForm.designation_role}
                    onChange={(e) =>
                      setResearcherForm({
                        ...researcherForm,
                        designation_role: e.target.value as OnosDesignationRole,
                      })
                    }
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="Ph.D. Research Scholar">Ph.D. Research Scholar</option>
                    <option value="Faculty Principal Investigator">Faculty Principal Investigator</option>
                    <option value="Post-Doctoral Fellow">Post-Doctoral Fellow</option>
                    <option value="M.Tech / PG Researcher">M.Tech / PG Researcher</option>
                  </select>
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">ORCID / APAAR ID</label>
                  <Input
                    required
                    placeholder="ORCID-0000-0002-1190-8821"
                    value={researcherForm.apaar_or_orcid_id}
                    onChange={(e) =>
                      setResearcherForm({ ...researcherForm, apaar_or_orcid_id: e.target.value })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Department</label>
                  <Input
                    required
                    value={researcherForm.department}
                    onChange={(e) => setResearcherForm({ ...researcherForm, department: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Institutional Email</label>
                  <Input
                    type="email"
                    required
                    placeholder="k.deshmukh@campuslens.edu"
                    value={researcherForm.email}
                    onChange={(e) => setResearcherForm({ ...researcherForm, email: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowResearcherModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white h-8 text-xs">
                  Activate INFED Access
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Submit APC Claim */}
      {showApcModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">
                Submit Central Open-Access APC Reimbursement Claim
              </h3>
              <button onClick={() => setShowApcModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmitApc} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Accepted Paper Title</label>
                <Input
                  required
                  value={apcForm.paper_title}
                  onChange={(e) => setApcForm({ ...apcForm, paper_title: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Corresponding Author</label>
                  <Input
                    required
                    value={apcForm.author_name}
                    onChange={(e) => setApcForm({ ...apcForm, author_name: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">DOI</label>
                  <Input
                    required
                    placeholder="10.1109/..."
                    value={apcForm.doi}
                    onChange={(e) => setApcForm({ ...apcForm, doi: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Journal Name</label>
                  <Input
                    required
                    value={apcForm.journal_name}
                    onChange={(e) => setApcForm({ ...apcForm, journal_name: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">APC Amount (₹)</label>
                  <Input
                    type="number"
                    required
                    value={apcForm.apc_amount_inr}
                    onChange={(e) => setApcForm({ ...apcForm, apc_amount_inr: Number(e.target.value) })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowApcModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs">
                  Submit for INFLIBNET Audit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Add Publisher */}
      {showPublisherModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground">Configure ONOS Publisher Package</h3>
              <button onClick={() => setShowPublisherModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleAddPublisher} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Publisher Name</label>
                <Input
                  required
                  placeholder="e.g. Oxford University Press Journals"
                  value={publisherForm.publisher_name}
                  onChange={(e) => setPublisherForm({ ...publisherForm, publisher_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Discipline Domain</label>
                <select
                  value={publisherForm.discipline_domain}
                  onChange={(e) =>
                    setPublisherForm({
                      ...publisherForm,
                      discipline_domain: e.target.value as OnosDisciplineDomain,
                    })
                  }
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="Engineering, Computing & IEEE Standards">Engineering, Computing &amp; IEEE Standards</option>
                  <option value="Multidisciplinary STEM & Nature Portfolio">Multidisciplinary STEM &amp; Nature Portfolio</option>
                  <option value="ScienceDirect Physical & Life Sciences">ScienceDirect Physical &amp; Life Sciences</option>
                  <option value="Chemical, Materials & Medical Sciences">Chemical, Materials &amp; Medical Sciences</option>
                  <option value="Computing Machinery & AI Proceedings">Computing Machinery &amp; AI Proceedings</option>
                  <option value="Humanities, Economics & Social Sciences">Humanities, Economics &amp; Social Sciences</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Journals Count</label>
                  <Input
                    type="number"
                    required
                    value={publisherForm.journals_included_count}
                    onChange={(e) =>
                      setPublisherForm({ ...publisherForm, journals_included_count: Number(e.target.value) })
                    }
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Median JIF</label>
                  <Input
                    type="number"
                    step="0.1"
                    required
                    value={publisherForm.impact_factor_median}
                    onChange={(e) =>
                      setPublisherForm({ ...publisherForm, impact_factor_median: Number(e.target.value) })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowPublisherModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white h-8 text-xs">
                  Activate Package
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
              <h3 className="text-sm font-bold text-foreground">Issue Cryptographic ONOS Seal</h3>
              <button onClick={() => setShowCertModal(false)} className="text-xs text-muted-foreground">
                ✕
              </button>
            </div>
            <form onSubmit={handleIssueCertificate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Scholar / Holder Name</label>
                <Input
                  required
                  value={certForm.holder_name}
                  onChange={(e) => setCertForm({ ...certForm, holder_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Entitlement ID</label>
                  <Input
                    required
                    value={certForm.entitlement_id}
                    onChange={(e) => setCertForm({ ...certForm, entitlement_id: e.target.value })}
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
                        certificate_type: e.target.value as OnosCertificateType,
                      })
                    }
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="ONOS INFED Remote Research Passport">ONOS INFED Remote Research Passport</option>
                    <option value="Q1 Open-Access APC Grant Citation">Q1 Open-Access APC Grant Citation</option>
                    <option value="INFLIBNET Top Institutional Contributor Seal">INFLIBNET Top Institutional Contributor Seal</option>
                    <option value="NAAC Criterion 4.2 E-Consortia Compliance">NAAC Criterion 4.2 E-Consortia Compliance</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Generate Cryptographic Seal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
