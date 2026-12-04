"use client";

import React, { useState, useEffect } from "react";
import {
  NccSummaryStats,
  NccCadetDivision,
  NccCadetRank,
  NccAcademicYear,
  NccWingType,
  NccTrainingCategory,
  NccCampType,
  NccCertificateType,
} from "@/types";
import {
  NccUnitBanner,
  NccCadetRosterCard,
  NccParadeTrainingCard,
  NccNationalCampCard,
  NccCertificateExamCard,
} from "@/components/ncc";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Shield,
  Users,
  Target,
  Tent,
  Award,
  RefreshCw,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";
import { getNccSummaryStats } from "@/lib/ncc/ncc-engine";

export default function NccPortalPage() {
  const [stats, setStats] = useState<NccSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "cadets" | "parades" | "camps" | "certificates"
  >("overview");

  // Modal visibility states
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showParadeModal, setShowParadeModal] = useState(false);
  const [showCampModal, setShowCampModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  // Form states
  const [cadetForm, setCadetForm] = useState({
    full_name: "",
    rank: "Cadet" as NccCadetRank,
    division: "Senior Division (SD)" as NccCadetDivision,
    wing: "Army Wing" as NccWingType,
    department: "Computer Science & Engineering",
    academic_year: "1st Year" as NccAcademicYear,
    apaar_id: "",
    blood_group: "O+",
    parades_attended: 32,
    parades_total: 40,
  });

  const [paradeForm, setParadeForm] = useState({
    title: "",
    category: "Drill & Ceremonial Parade" as NccTrainingCategory,
    parade_ground: "Main Sports Parade Ground",
    instructor_name: "Subedar Major R. K. Pawar (PI Staff)",
    cadets_present: 140,
    drill_hours_awarded: 4,
    remarks: "",
  });

  const [campForm, setCampForm] = useState({
    camp_title: "",
    camp_type: "Annual Training Camp (ATC)" as NccCampType,
    location: "NDA Road Military Training Grounds, Pune",
    duration_days: 10,
    cadets_nominated: 40,
    sanctioned_messing_grant: 80000,
    medal_tally_notes: "",
  });

  const [certForm, setCertForm] = useState({
    regimental_number: "MH/SD/24/ENGR/104201",
    cadet_name: "SUO Aditya Rajendra Kulkarni",
    apaar_id: "APAAR-2026-772101",
    certificate_type: "NCC C Certificate" as NccCertificateType,
    exam_year: "2026",
    written_marks: 310,
    practical_drill_marks: 135,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/ncc/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getNccSummaryStats());
    } catch {
      setStats(getNccSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleEnrollCadet = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ncc/cadets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cadetForm),
      });
      if (res.ok) {
        setShowEnrollModal(false);
        setCadetForm({
          full_name: "",
          rank: "Cadet",
          division: "Senior Division (SD)",
          wing: "Army Wing",
          department: "Computer Science & Engineering",
          academic_year: "1st Year",
          apaar_id: "",
          blood_group: "O+",
          parades_attended: 32,
          parades_total: 40,
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkParadeAttendance = async (regimentalNumber: string, nextAttended: number) => {
    try {
      const res = await fetch("/api/ncc/cadets", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ regimental_number: regimentalNumber, parades_attended: nextAttended }),
      });
      if (res.ok) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogParade = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ncc/parades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paradeForm),
      });
      if (res.ok) {
        setShowParadeModal(false);
        setParadeForm({
          title: "",
          category: "Drill & Ceremonial Parade",
          parade_ground: "Main Sports Parade Ground",
          instructor_name: "Subedar Major R. K. Pawar (PI Staff)",
          cadets_present: 140,
          drill_hours_awarded: 4,
          remarks: "",
        });
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCamp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/ncc/camps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(campForm),
      });
      if (res.ok) {
        setShowCampModal(false);
        setCampForm({
          camp_title: "",
          camp_type: "Annual Training Camp (ATC)",
          location: "NDA Road Military Training Grounds, Pune",
          duration_days: 10,
          cadets_nominated: 40,
          sanctioned_messing_grant: 80000,
          medal_tally_notes: "",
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
      const res = await fetch("/api/ncc/certificates", {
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
          <RefreshCw className="h-7 w-7 animate-spin text-emerald-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading National Cadet Corps (NCC) Battalion Gateway...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6 max-w-7xl">
      {/* Phase 65 Institutional NCC Banner */}
      <NccUnitBanner
        unit={stats.unit}
        onOpenEnrollCadet={() => setShowEnrollModal(true)}
        onOpenLogParade={() => setShowParadeModal(true)}
        onOpenPlanCamp={() => setShowCampModal(true)}
      />

      {/* KPI Highlight Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                Active Strength
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.enrolledCadets} / {stats.sanctionedStrength}
              </div>
              <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
                <CheckCircle2 className="h-3 w-3" /> {stats.wingType}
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
                Drill Cadet-Hours
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.totalDrillHours.toLocaleString("en-IN")} hrs
              </div>
              <span className="text-[10px] text-amber-400 flex items-center gap-0.5">
                <Clock className="h-3 w-3" /> {stats.paradeAttendanceRate}% Parade Avg
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Target className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                B &amp; C Cert Eligible
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.bCertEligibleCount} B / {stats.cCertEligibleCount} C
              </div>
              <span className="text-[10px] text-blue-400 flex items-center gap-0.5">
                <TrendingUp className="h-3 w-3" /> {stats.completedCampsCount} National Camps
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
              <Tent className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[11px] text-muted-foreground uppercase font-semibold">
                NAAC 3.6 Extension
              </span>
              <div className="text-xl font-bold text-foreground">
                {stats.naacExtensionScore}%
              </div>
              <span className="text-[10px] text-amber-400 flex items-center gap-0.5">
                <Award className="h-3 w-3" /> Phase 65 Compliant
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
              ? "border-emerald-600 text-emerald-500 bg-emerald-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Shield className="h-4 w-4" />
          Command Hub
        </button>
        <button
          onClick={() => setActiveTab("cadets")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "cadets"
              ? "border-emerald-600 text-emerald-500 bg-emerald-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Users className="h-4 w-4" />
          Cadet Roster ({stats.cadets.length})
        </button>
        <button
          onClick={() => setActiveTab("parades")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "parades"
              ? "border-emerald-600 text-emerald-500 bg-emerald-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Target className="h-4 w-4" />
          Parades &amp; Firing ({stats.parades.length})
        </button>
        <button
          onClick={() => setActiveTab("camps")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "camps"
              ? "border-emerald-600 text-emerald-500 bg-emerald-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Tent className="h-4 w-4" />
          RDC &amp; ATC Camps ({stats.camps.length})
        </button>
        <button
          onClick={() => setActiveTab("certificates")}
          className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
            activeTab === "certificates"
              ? "border-emerald-600 text-emerald-500 bg-emerald-600/10"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Award className="h-4 w-4" />
          B &amp; C Certificates ({stats.certificates.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <NccNationalCampCard
            camps={stats.camps}
            onPlanCamp={() => setShowCampModal(true)}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <NccCadetRosterCard
              cadets={stats.cadets.slice(0, 4)}
              onEnrollCadet={() => setShowEnrollModal(true)}
              onMarkParadeAttendance={handleMarkParadeAttendance}
            />
            <NccParadeTrainingCard
              parades={stats.parades.slice(0, 4)}
              onLogParade={() => setShowParadeModal(true)}
            />
          </div>
        </div>
      )}

      {activeTab === "cadets" && (
        <NccCadetRosterCard
          cadets={stats.cadets}
          onEnrollCadet={() => setShowEnrollModal(true)}
          onMarkParadeAttendance={handleMarkParadeAttendance}
        />
      )}

      {activeTab === "parades" && (
        <NccParadeTrainingCard
          parades={stats.parades}
          onLogParade={() => setShowParadeModal(true)}
        />
      )}

      {activeTab === "camps" && (
        <NccNationalCampCard
          camps={stats.camps}
          onPlanCamp={() => setShowCampModal(true)}
        />
      )}

      {activeTab === "certificates" && (
        <NccCertificateExamCard
          certificates={stats.certificates}
          onIssueCertificate={() => setShowCertModal(true)}
        />
      )}

      {/* MODAL 1: Enroll Cadet */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-emerald-500" />
                Enroll Cadet in Institutional NCC Company
              </h3>
              <button onClick={() => setShowEnrollModal(false)} className="text-muted-foreground text-xs">
                ✕
              </button>
            </div>

            <form onSubmit={handleEnrollCadet} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Cadet Full Name</label>
                <Input
                  required
                  placeholder="e.g. Rohan Vikram Shinde"
                  value={cadetForm.full_name}
                  onChange={(e) => setCadetForm({ ...cadetForm, full_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Division</label>
                  <select
                    value={cadetForm.division}
                    onChange={(e) => setCadetForm({ ...cadetForm, division: e.target.value as NccCadetDivision })}
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="Senior Division (SD)">Senior Division (SD)</option>
                    <option value="Senior Wing (SW)">Senior Wing (SW)</option>
                  </select>
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Rank</label>
                  <select
                    value={cadetForm.rank}
                    onChange={(e) => setCadetForm({ ...cadetForm, rank: e.target.value as NccCadetRank })}
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="Cadet">Cadet</option>
                    <option value="Lance Corporal (L/Cpl)">Lance Corporal (L/Cpl)</option>
                    <option value="Corporal (Cpl)">Corporal (Cpl)</option>
                    <option value="Sergeant (Sgt)">Sergeant (Sgt)</option>
                    <option value="Under Officer (UO)">Under Officer (UO)</option>
                    <option value="Senior Under Officer (SUO)">Senior Under Officer (SUO)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Department</label>
                  <Input
                    required
                    value={cadetForm.department}
                    onChange={(e) => setCadetForm({ ...cadetForm, department: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">APAAR ID</label>
                  <Input
                    required
                    placeholder="APAAR-2026-991420"
                    value={cadetForm.apaar_id}
                    onChange={(e) => setCadetForm({ ...cadetForm, apaar_id: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowEnrollModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs">
                  Confirm Regimental Enrollment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Log Parade */}
      {showParadeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-amber-500" />
                Log Institutional Parade / Firing Session
              </h3>
              <button onClick={() => setShowParadeModal(false)} className="text-muted-foreground text-xs">
                ✕
              </button>
            </div>

            <form onSubmit={handleLogParade} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Session Title</label>
                <Input
                  required
                  placeholder="e.g. .22 Rifle Firing Range Qualification"
                  value={paradeForm.title}
                  onChange={(e) => setParadeForm({ ...paradeForm, title: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Category</label>
                <select
                  value={paradeForm.category}
                  onChange={(e) => setParadeForm({ ...paradeForm, category: e.target.value as NccTrainingCategory })}
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="Drill & Ceremonial Parade">Drill & Ceremonial Parade</option>
                  <option value="Weapon Training (.22 Rifle Firing)">Weapon Training (.22 Rifle Firing)</option>
                  <option value="Map Reading & Field Craft">Map Reading & Field Craft</option>
                  <option value="Disaster Management & First Aid">Disaster Management & First Aid</option>
                  <option value="Social Service & Community Action">Social Service & Community Action</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Cadets Present</label>
                  <Input
                    type="number"
                    required
                    value={paradeForm.cadets_present}
                    onChange={(e) => setParadeForm({ ...paradeForm, cadets_present: Number(e.target.value) })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Drill Hours</label>
                  <Input
                    type="number"
                    required
                    value={paradeForm.drill_hours_awarded}
                    onChange={(e) => setParadeForm({ ...paradeForm, drill_hours_awarded: Number(e.target.value) })}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowParadeModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Save Parade Record
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Nominate Camp */}
      {showCampModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Tent className="h-4 w-4 text-blue-500" />
                Nominate National Training Camp Contingent
              </h3>
              <button onClick={() => setShowCampModal(false)} className="text-muted-foreground text-xs">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCamp} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Camp Title</label>
                <Input
                  required
                  placeholder="e.g. Ek Bharat Shreshtha Bharat (EBSB) Guwahati"
                  value={campForm.camp_title}
                  onChange={(e) => setCampForm({ ...campForm, camp_title: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Camp Type</label>
                <select
                  value={campForm.camp_type}
                  onChange={(e) => setCampForm({ ...campForm, camp_type: e.target.value as NccCampType })}
                  className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                >
                  <option value="Annual Training Camp (ATC)">Annual Training Camp (ATC)</option>
                  <option value="Combined Annual Training Camp (CATC)">Combined Annual Training Camp (CATC)</option>
                  <option value="Republic Day Camp (RDC Delhi)">Republic Day Camp (RDC Delhi)</option>
                  <option value="Thal Sainik Camp (TSC)">Thal Sainik Camp (TSC)</option>
                  <option value="Ek Bharat Shreshtha Bharat (EBSB)">Ek Bharat Shreshtha Bharat (EBSB)</option>
                  <option value="National Integration Camp (NIC)">National Integration Camp (NIC)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Cadets Nominated</label>
                  <Input
                    type="number"
                    required
                    value={campForm.cadets_nominated}
                    onChange={(e) => setCampForm({ ...campForm, cadets_nominated: Number(e.target.value) })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Messing Grant (₹)</label>
                  <Input
                    type="number"
                    required
                    value={campForm.sanctioned_messing_grant}
                    onChange={(e) =>
                      setCampForm({ ...campForm, sanctioned_messing_grant: Number(e.target.value) })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowCampModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white h-8 text-xs">
                  Confirm Contingent
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Issue B/C Certificate */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-500" />
                Issue DGNCC Examination Certificate
              </h3>
              <button onClick={() => setShowCertModal(false)} className="text-muted-foreground text-xs">
                ✕
              </button>
            </div>

            <form onSubmit={handleIssueCertificate} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground font-semibold block mb-1">Cadet Name</label>
                <Input
                  required
                  value={certForm.cadet_name}
                  onChange={(e) => setCertForm({ ...certForm, cadet_name: e.target.value })}
                  className="h-8 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Regimental No.</label>
                  <Input
                    required
                    value={certForm.regimental_number}
                    onChange={(e) => setCertForm({ ...certForm, regimental_number: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Certificate Type</label>
                  <select
                    value={certForm.certificate_type}
                    onChange={(e) =>
                      setCertForm({ ...certForm, certificate_type: e.target.value as NccCertificateType })
                    }
                    className="w-full h-8 text-xs bg-background border border-border/60 rounded px-2"
                  >
                    <option value="NCC B Certificate">NCC B Certificate</option>
                    <option value="NCC C Certificate">NCC C Certificate</option>
                    <option value="RDC Rajpath Contingent Citation">RDC Rajpath Contingent Citation</option>
                    <option value="Best Cadet Directorate Medal">Best Cadet Directorate Medal</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Written Marks (/350)</label>
                  <Input
                    type="number"
                    required
                    value={certForm.written_marks}
                    onChange={(e) => setCertForm({ ...certForm, written_marks: Number(e.target.value) })}
                    className="h-8 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold block mb-1">Drill &amp; Practical (/150)</label>
                  <Input
                    type="number"
                    required
                    value={certForm.practical_drill_marks}
                    onChange={(e) =>
                      setCertForm({ ...certForm, practical_drill_marks: Number(e.target.value) })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowCertModal(false)} className="h-8 text-xs">
                  Cancel
                </Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white h-8 text-xs">
                  Issue Cryptographic Seal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
