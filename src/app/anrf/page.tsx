"use client";

import React, { useState, useEffect } from "react";
import {
  AnrfSummaryStats,
  AnrfProgramTrack,
  AnrfFellowshipTier,
  AnrfOrderType,
} from "@/types";
import {
  AnrfCellBanner,
  AnrfGrantsLedgerCard,
  AnrfPmrfFellowsCard,
  AnrfMegaFacilityCard,
  AnrfSanctionVaultCard,
} from "@/components/anrf";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Atom,
  IndianRupee,
  GraduationCap,
  Microscope,
  Award,
  RefreshCw,
  CheckCircle2,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { getAnrfSummaryStats } from "@/lib/anrf/anrf-engine";

export default function AnrfPortalPage() {
  const [stats, setStats] = useState<AnrfSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "grants" | "fellows" | "facilities" | "certificates"
  >("overview");

  const [showGrantModal, setShowGrantModal] = useState(false);
  const [showFellowModal, setShowFellowModal] = useState(false);
  const [showFacilityModal, setShowFacilityModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [grantForm, setGrantForm] = useState({
    project_title: "",
    program_track: "PAIR (Hub-and-Spoke Consortium)" as AnrfProgramTrack,
    principal_investigator: "",
    department: "Computer Science & Engineering",
    sanctioned_lakhs: 220,
    released_lakhs: 95,
    trl_target: "TRL 6 Prototype",
  });

  const [fellowForm, setFellowForm] = useState({
    fellow_name: "",
    apaar_id: "",
    department: "Computer Science & Engineering",
    research_topic: "",
    supervisor_name: "Dr. Arvind N. Deshmukh",
    fellowship_tier: "PMRF Year-3 (₹75,000/mo)" as AnrfFellowshipTier,
  });

  const [facilityForm, setFacilityForm] = useState({
    instrument_name: "",
    facility_cluster: "DST-SATHI Central Nano-Characterization Hub",
    custodian_faculty: "",
    hourly_internal_fee: 1100,
    external_spoke_slots: 24,
  });

  const [certForm, setCertForm] = useState({
    reference_id: "ANRF-PAIR-2026-8102",
    recipient_name: "Dr. Arvind N. Deshmukh",
    apaar_id: "APAAR-FAC-2026-1102",
    order_type: "ANRF Grant Sanction Order" as AnrfOrderType,
    sanctioned_amount_lakhs: 480,
    audit_score: 99.2,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/anrf/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getAnrfSummaryStats());
    } catch {
      setStats(getAnrfSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleSubmitGrant = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/anrf/grants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(grantForm),
      });
      if (res.ok) {
        setShowGrantModal(false);
        setGrantForm({
          project_title: "",
          program_track: "PAIR (Hub-and-Spoke Consortium)",
          principal_investigator: "",
          department: "Computer Science & Engineering",
          sanctioned_lakhs: 220,
          released_lakhs: 95,
          trl_target: "TRL 6 Prototype",
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to register ANRF grant", err);
    }
  };

  const handleEnrollFellow = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/anrf/fellows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fellowForm),
      });
      if (res.ok) {
        setShowFellowModal(false);
        setFellowForm({
          fellow_name: "",
          apaar_id: "",
          department: "Computer Science & Engineering",
          research_topic: "",
          supervisor_name: "Dr. Arvind N. Deshmukh",
          fellowship_tier: "PMRF Year-3 (₹75,000/mo)",
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to nominate PMRF fellow", err);
    }
  };

  const handleRegisterFacility = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/anrf/facilities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(facilityForm),
      });
      if (res.ok) {
        setShowFacilityModal(false);
        setFacilityForm({
          instrument_name: "",
          facility_cluster: "DST-SATHI Central Nano-Characterization Hub",
          custodian_faculty: "",
          hourly_internal_fee: 1100,
          external_spoke_slots: 24,
        });
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to add SATHI facility", err);
    }
  };

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/anrf/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        fetchStats();
      }
    } catch (err) {
      console.error("Failed to issue ANRF sanction order", err);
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

  const data = stats || getAnrfSummaryStats();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <AnrfCellBanner
        cell={data.cell}
        onOpenSubmitGrant={() => setShowGrantModal(true)}
        onOpenEnrollFellow={() => setShowFellowModal(true)}
        onOpenRegisterFacility={() => setShowFacilityModal(true)}
      />

      {/* Top KPI Telemetry Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/60 bg-gradient-to-br from-amber-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">ANRF Sanctioned Outlay</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                ₹{data.sanctionedOutlayCr} Cr
              </h3>
              <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> {data.fundAbsorptionRatePct}% Tranche Released
              </p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400">
              <IndianRupee className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-rose-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Active PMRF Fellows</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.activePmrfFellows} Fellows
              </h3>
              <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                <BookOpen className="h-3 w-3" /> {data.totalFellowPublications} SCI/Q1 Papers
              </p>
            </div>
            <div className="p-3 rounded-xl bg-rose-500/15 text-rose-400">
              <GraduationCap className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-emerald-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">SATHI Cluster Uptime</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.avgFacilityUptimePct}%
              </h3>
              <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {data.facilities.length} Mega Instruments
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
              <Microscope className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-gradient-to-br from-sky-950/20 to-background">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">NAAC Research Index</p>
              <h3 className="text-2xl font-extrabold text-foreground mt-0.5">
                {data.naacResearchScore}%
              </h3>
              <p className="text-[11px] text-sky-400 mt-1 flex items-center gap-1">
                <Award className="h-3 w-3" /> Phase 68 • ANRF PAIR
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-500/15 text-sky-400">
              <Atom className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "overview", label: "ANRF Overview", icon: Atom },
            { id: "grants", label: "Research Grants", icon: IndianRupee },
            { id: "fellows", label: "PMRF Fellows", icon: GraduationCap },
            { id: "facilities", label: "SATHI Facilities", icon: Microscope },
            { id: "certificates", label: "Sanction Orders", icon: Award },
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
                  active ? "bg-amber-600 hover:bg-amber-700 text-white" : "border-border/60"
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
          Sync DST-ANRF Portal
        </Button>
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnrfGrantsLedgerCard grants={data.grants} />
          <AnrfPmrfFellowsCard fellows={data.fellows} />
          <AnrfMegaFacilityCard facilities={data.facilities} />
          <AnrfSanctionVaultCard
            certificates={data.certificates}
            onOpenIssueCert={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "grants" && <AnrfGrantsLedgerCard grants={data.grants} />}
      {activeTab === "fellows" && <AnrfPmrfFellowsCard fellows={data.fellows} />}
      {activeTab === "facilities" && <AnrfMegaFacilityCard facilities={data.facilities} />}
      {activeTab === "certificates" && (
        <AnrfSanctionVaultCard
          certificates={data.certificates}
          onOpenIssueCert={() => setShowCertModal(true)}
        />
      )}

      {/* Modal: Register ANRF Grant */}
      {showGrantModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Register ANRF Sponsored Research Grant</h3>
            <form onSubmit={handleSubmitGrant} className="space-y-3">
              <Input
                placeholder="Project Title"
                value={grantForm.project_title}
                onChange={(e) => setGrantForm({ ...grantForm, project_title: e.target.value })}
                required
              />
              <Input
                placeholder="Principal Investigator (PI)"
                value={grantForm.principal_investigator}
                onChange={(e) =>
                  setGrantForm({ ...grantForm, principal_investigator: e.target.value })
                }
                required
              />
              <Input
                placeholder="Department"
                value={grantForm.department}
                onChange={(e) => setGrantForm({ ...grantForm, department: e.target.value })}
                required
              />
              <select
                value={grantForm.program_track}
                onChange={(e) =>
                  setGrantForm({ ...grantForm, program_track: e.target.value as AnrfProgramTrack })
                }
                className="w-full h-9 text-sm rounded-md border border-border bg-background px-3 text-foreground"
              >
                <option value="PAIR (Hub-and-Spoke Consortium)">PAIR Consortium</option>
                <option value="MAHA (EV & Clean Energy Mission)">MAHA Mission</option>
                <option value="CRG (Core Research Grant)">CRG Core Grant</option>
                <option value="ARG (Advanced Research Grant)">ARG Advanced Grant</option>
              </select>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowGrantModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                  Submit Grant
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Nominate PMRF Fellow */}
      {showFellowModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Nominate PMRF Doctoral Fellow</h3>
            <form onSubmit={handleEnrollFellow} className="space-y-3">
              <Input
                placeholder="Fellow Name"
                value={fellowForm.fellow_name}
                onChange={(e) => setFellowForm({ ...fellowForm, fellow_name: e.target.value })}
                required
              />
              <Input
                placeholder="APAAR ID (e.g. APAAR-2026-660999)"
                value={fellowForm.apaar_id}
                onChange={(e) => setFellowForm({ ...fellowForm, apaar_id: e.target.value })}
                required
              />
              <Input
                placeholder="Doctoral Research Topic"
                value={fellowForm.research_topic}
                onChange={(e) =>
                  setFellowForm({ ...fellowForm, research_topic: e.target.value })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowFellowModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white">
                  Nominate Fellow
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add SATHI Instrument */}
      {showFacilityModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Add SATHI Mega-Instrumentation Facility</h3>
            <form onSubmit={handleRegisterFacility} className="space-y-3">
              <Input
                placeholder="Instrument Name"
                value={facilityForm.instrument_name}
                onChange={(e) =>
                  setFacilityForm({ ...facilityForm, instrument_name: e.target.value })
                }
                required
              />
              <Input
                placeholder="Facility Cluster"
                value={facilityForm.facility_cluster}
                onChange={(e) =>
                  setFacilityForm({ ...facilityForm, facility_cluster: e.target.value })
                }
                required
              />
              <Input
                placeholder="Custodian Faculty"
                value={facilityForm.custodian_faculty}
                onChange={(e) =>
                  setFacilityForm({ ...facilityForm, custodian_faculty: e.target.value })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowFacilityModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Register Facility
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Issue Sanction Seal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Issue ANRF Sanction Order / PMRF Seal</h3>
            <form onSubmit={handleIssueCert} className="space-y-3">
              <Input
                placeholder="Reference Grant / PMRF ID"
                value={certForm.reference_id}
                onChange={(e) => setCertForm({ ...certForm, reference_id: e.target.value })}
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
                placeholder="Sanctioned Amount (₹ Lakhs)"
                value={certForm.sanctioned_amount_lakhs}
                onChange={(e) =>
                  setCertForm({ ...certForm, sanctioned_amount_lakhs: Number(e.target.value) })
                }
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                  Issue Seal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
