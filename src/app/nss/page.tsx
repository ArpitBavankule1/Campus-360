"use client";

import React, { useState, useEffect } from "react";
import {
  NssSummaryStats,
  NssVolunteerEnrollment,
  NssRegularActivity,
  NssSpecialCamp,
  NssCertificateIssuance,
  NssAcademicYear,
  NssActivityCategory,
  NssCertificateType,
} from "@/types";
import {
  NssUnitBanner,
  NssVolunteerDirectoryCard,
  NssActivityLogCard,
  NssSpecialCampCard,
  NssCertificateCard,
} from "@/components/nss";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  HeartHandshake,
  Users,
  TreePine,
  Droplets,
  Calendar,
  Award,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  PlusCircle,
  FileCheck,
  Clock,
  CheckCircle2,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { getNssSummaryStats } from "@/lib/nss/nss-engine";

export default function NssPortalPage() {
  const [stats, setStats] = useState<NssSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "volunteers" | "activities" | "camps" | "certificates"
  >("overview");

  // Modals state
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showCampModal, setShowCampModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);
  const [qrModalCert, setQrModalCert] = useState<NssCertificateIssuance | null>(null);

  // Form states
  const [volunteerForm, setVolunteerForm] = useState({
    full_name: "",
    roll_number: "",
    department: "Computer Science & Engineering",
    academic_year: "1st Year" as NssAcademicYear,
    email: "",
    apaar_id: "",
    blood_group: "O+",
  });

  const [activityForm, setActivityForm] = useState({
    title: "",
    description: "",
    category: "Swachh Bharat Cleanliness" as NssActivityCategory,
    activity_date: "2026-11-15T09:00:00Z",
    location: "Campus Central Plaza",
    service_hours_awarded: 4,
    volunteers_participated: 50,
    beneficiaries_served: 500,
    saplings_planted: 0,
    blood_units_collected: 0,
  });

  const [campForm, setCampForm] = useState({
    camp_title: "",
    adopted_village: "Shivaji Nagar Gram Panchayat",
    start_date: "2026-12-10T08:00:00Z",
    end_date: "2026-12-16T18:00:00Z",
    duration_days: 7,
    camp_theme: "Youth for Rural Sanitation & Water Security",
    total_volunteers: 50,
    community_asset_created: "Check Dam Desilting & Public Sanitation Unit Repair",
    sanctioned_budget: 22500,
    status: "Scheduled" as const,
  });

  const [certForm, setCertForm] = useState({
    volunteer_code: "NSS-VOL-2026-1011",
    volunteer_name: "Rohan V. Deshmukh",
    apaar_id: "APAAR-2026-991201",
    certificate_type: "240 Hours Merit Service Certificate" as NssCertificateType,
    total_hours_certified: 240,
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/nss/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getNssSummaryStats());
    } catch {
      setStats(getNssSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleEnrollVolunteer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerForm.full_name || !volunteerForm.roll_number || !volunteerForm.email) return;
    try {
      await fetch("/api/nss/volunteers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(volunteerForm),
      });
      setShowEnrollModal(false);
      setVolunteerForm({
        full_name: "",
        roll_number: "",
        department: "Computer Science & Engineering",
        academic_year: "1st Year",
        email: "",
        apaar_id: "",
        blood_group: "O+",
      });
      fetchStats();
    } catch {
      fetchStats();
      setShowEnrollModal(false);
    }
  };

  const handleCreateActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityForm.title || !activityForm.location) return;
    try {
      await fetch("/api/nss/activities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activityForm),
      });
      setShowActivityModal(false);
      fetchStats();
    } catch {
      fetchStats();
      setShowActivityModal(false);
    }
  };

  const handleCreateCamp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campForm.camp_title) return;
    try {
      await fetch("/api/nss/camps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(campForm),
      });
      setShowCampModal(false);
      fetchStats();
    } catch {
      fetchStats();
      setShowCampModal(false);
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/nss/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      setShowCertModal(false);
      fetchStats();
    } catch {
      fetchStats();
      setShowCertModal(false);
    }
  };

  const currentStats = stats || getNssSummaryStats();

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      {currentStats.unit && (
        <NssUnitBanner
          unit={currentStats.unit}
          onOpenEnrollVolunteer={() => setShowEnrollModal(true)}
          onOpenLogActivity={() => setShowActivityModal(true)}
          onOpenPlanCamp={() => setShowCampModal(true)}
        />
      )}

      {/* KPI Highlight Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-red-500">
              <HeartHandshake className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-red-500/10 text-red-500 border-red-500/30">
                Phase 63
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.enrolledCount}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Active Volunteers
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-blue-500">
              <Clock className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-blue-500/10 text-blue-600 border-blue-500/30">
                Ledger
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.totalServiceHours} hrs
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Service Hours Logged
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border-emerald-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-emerald-500">
              <TreePine className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                Ecology
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.treesPlanted}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Saplings Planted
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-rose-500/10 to-rose-600/5 border-rose-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-rose-500">
              <Droplets className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-rose-500/10 text-rose-600 border-rose-500/30">
                Health
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.bloodUnitsCollected}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Blood Units Donated
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border-cyan-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-cyan-500">
              <Calendar className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-cyan-500/10 text-cyan-600 border-cyan-500/30">
                Immersion
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.specialCampCompletionRate}%
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Special Camp Rate
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-amber-500">
              <Award className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-amber-500/10 text-amber-600 border-amber-500/30">
                NAAC 3.6
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.naacExtensionScore}%
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Extension Benchmark
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
          <CardContent className="p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-purple-500">
              <FileCheck className="w-5 h-5" />
              <Badge variant="outline" className="text-[10px] bg-purple-500/10 text-purple-600 border-purple-500/30">
                Verified
              </Badge>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-foreground">
                {currentStats.certificates?.length || 0}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                Citations Issued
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
            <HeartHandshake className="w-4 h-4 mr-1.5" />
            Overview
          </Button>
          <Button
            variant={activeTab === "volunteers" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("volunteers")}
          >
            <Users className="w-4 h-4 mr-1.5" />
            Volunteers ({currentStats.volunteers?.length || 0})
          </Button>
          <Button
            variant={activeTab === "activities" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("activities")}
          >
            <TreePine className="w-4 h-4 mr-1.5" />
            Regular Activities ({currentStats.activities?.length || 0})
          </Button>
          <Button
            variant={activeTab === "camps" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("camps")}
          >
            <Calendar className="w-4 h-4 mr-1.5" />
            Special 7-Day Camps ({currentStats.specialCamps?.length || 0})
          </Button>
          <Button
            variant={activeTab === "certificates" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("certificates")}
          >
            <Award className="w-4 h-4 mr-1.5" />
            Verifiable Certificates ({currentStats.certificates?.length || 0})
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
            Sync NSS
          </Button>
          <a
            href="https://nss.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1" />
            Official NSS Portal
          </a>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <NssVolunteerDirectoryCard
            volunteers={currentStats.volunteers || []}
            onEnrollVolunteer={() => setShowEnrollModal(true)}
            onViewCertificate={(v) => {
              const cert = currentStats.certificates?.find((c) => c.volunteer_code === v.volunteer_code);
              if (cert) setQrModalCert(cert);
            }}
          />
          <NssActivityLogCard
            activities={currentStats.activities || []}
            onLogActivity={() => setShowActivityModal(true)}
          />
          <NssSpecialCampCard
            camps={currentStats.specialCamps || []}
            onPlanCamp={() => setShowCampModal(true)}
          />
          <NssCertificateCard
            certificates={currentStats.certificates || []}
            onIssueCertificate={() => setShowCertModal(true)}
            onVerifyQr={(c) => setQrModalCert(c)}
          />
        </div>
      )}

      {activeTab === "volunteers" && (
        <NssVolunteerDirectoryCard
          volunteers={currentStats.volunteers || []}
          onEnrollVolunteer={() => setShowEnrollModal(true)}
          onViewCertificate={(v) => {
            const cert = currentStats.certificates?.find((c) => c.volunteer_code === v.volunteer_code);
            if (cert) setQrModalCert(cert);
          }}
        />
      )}

      {activeTab === "activities" && (
        <NssActivityLogCard
          activities={currentStats.activities || []}
          onLogActivity={() => setShowActivityModal(true)}
        />
      )}

      {activeTab === "camps" && (
        <NssSpecialCampCard
          camps={currentStats.specialCamps || []}
          onPlanCamp={() => setShowCampModal(true)}
        />
      )}

      {activeTab === "certificates" && (
        <NssCertificateCard
          certificates={currentStats.certificates || []}
          onIssueCertificate={() => setShowCertModal(true)}
          onVerifyQr={(c) => setQrModalCert(c)}
        />
      )}

      {/* Enroll Volunteer Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-red-500" />
                  <h3 className="font-semibold text-lg">Enroll New NSS Volunteer</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowEnrollModal(false)}>
                  ✕
                </Button>
              </div>

              <form onSubmit={handleEnrollVolunteer} className="space-y-4 pt-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">
                    Full Name
                  </label>
                  <Input
                    placeholder="e.g. Aditi Sharma"
                    value={volunteerForm.full_name}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, full_name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Roll Number
                    </label>
                    <Input
                      placeholder="e.g. 24CSE019"
                      value={volunteerForm.roll_number}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, roll_number: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Department
                    </label>
                    <Input
                      value={volunteerForm.department}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, department: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Academic Year
                    </label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={volunteerForm.academic_year}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, academic_year: e.target.value as NssAcademicYear })}
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Postgraduate">Postgraduate</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Blood Group
                    </label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={volunteerForm.blood_group}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, blood_group: e.target.value })}
                    >
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="aditi@campuslens.edu"
                      value={volunteerForm.email}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">
                      APAAR ID
                    </label>
                    <Input
                      placeholder="APAAR-2026-XXXXXX"
                      value={volunteerForm.apaar_id}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, apaar_id: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={() => setShowEnrollModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white">
                    Enroll Volunteer
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Log Activity Modal */}
      {showActivityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <TreePine className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-semibold text-lg">Log NSS Regular Activity</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowActivityModal(false)}>
                  ✕
                </Button>
              </div>

              <form onSubmit={handleCreateActivity} className="space-y-4 pt-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Activity Title</label>
                  <Input
                    placeholder="e.g. Vriksharopanam Tree Plantation Drive"
                    value={activityForm.title}
                    onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Category</label>
                    <select
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                      value={activityForm.category}
                      onChange={(e) => setActivityForm({ ...activityForm, category: e.target.value as NssActivityCategory })}
                    >
                      <option value="Swachh Bharat Cleanliness">Swachh Bharat Cleanliness</option>
                      <option value="Tree Plantation Drive">Tree Plantation Drive</option>
                      <option value="Blood Donation Camp">Blood Donation Camp</option>
                      <option value="Health & Hygiene Awareness">Health & Hygiene Awareness</option>
                      <option value="Disaster Relief & Aid">Disaster Relief & Aid</option>
                      <option value="Voter Awareness & Democracy">Voter Awareness & Democracy</option>
                      <option value="National Integration & EBSB">National Integration & EBSB</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Location</label>
                    <Input
                      placeholder="e.g. North Ridge Forest"
                      value={activityForm.location}
                      onChange={(e) => setActivityForm({ ...activityForm, location: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Hours Awarded</label>
                    <Input
                      type="number"
                      value={activityForm.service_hours_awarded}
                      onChange={(e) => setActivityForm({ ...activityForm, service_hours_awarded: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Volunteers</label>
                    <Input
                      type="number"
                      value={activityForm.volunteers_participated}
                      onChange={(e) => setActivityForm({ ...activityForm, volunteers_participated: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Beneficiaries</label>
                    <Input
                      type="number"
                      value={activityForm.beneficiaries_served}
                      onChange={(e) => setActivityForm({ ...activityForm, beneficiaries_served: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Description</label>
                  <textarea
                    className="w-full min-h-[70px] p-2 rounded-md border border-input bg-background text-sm"
                    value={activityForm.description}
                    onChange={(e) => setActivityForm({ ...activityForm, description: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={() => setShowActivityModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Publish Activity
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Plan Camp Modal */}
      {showCampModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <h3 className="font-semibold text-lg">Plan 7-Day Residential Camp</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowCampModal(false)}>
                  ✕
                </Button>
              </div>

              <form onSubmit={handleCreateCamp} className="space-y-4 pt-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Camp Title</label>
                  <Input
                    placeholder="e.g. Jal Shakti & ODF Plus Rural Upliftment Camp"
                    value={campForm.camp_title}
                    onChange={(e) => setCampForm({ ...campForm, camp_title: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Adopted Village</label>
                    <Input
                      value={campForm.adopted_village}
                      onChange={(e) => setCampForm({ ...campForm, adopted_village: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Total Volunteers</label>
                    <Input
                      type="number"
                      value={campForm.total_volunteers}
                      onChange={(e) => setCampForm({ ...campForm, total_volunteers: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Camp Theme</label>
                  <Input
                    value={campForm.camp_theme}
                    onChange={(e) => setCampForm({ ...campForm, camp_theme: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Community Asset Planned</label>
                  <Input
                    value={campForm.community_asset_created}
                    onChange={(e) => setCampForm({ ...campForm, community_asset_created: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={() => setShowCampModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Schedule Camp
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Issue Certificate Modal */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <h3 className="font-semibold text-lg">Issue NSS Merit Certificate</h3>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowCertModal(false)}>
                  ✕
                </Button>
              </div>

              <form onSubmit={handleIssueCertificate} className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Volunteer Code</label>
                    <Input
                      value={certForm.volunteer_code}
                      onChange={(e) => setCertForm({ ...certForm, volunteer_code: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Volunteer Name</label>
                    <Input
                      value={certForm.volunteer_name}
                      onChange={(e) => setCertForm({ ...certForm, volunteer_name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Certificate Type</label>
                  <select
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    value={certForm.certificate_type}
                    onChange={(e) => setCertForm({ ...certForm, certificate_type: e.target.value as NssCertificateType })}
                  >
                    <option value="240 Hours Merit Service Certificate">240 Hours Merit Service Certificate</option>
                    <option value="Special Camp Completion Certificate">Special Camp Completion Certificate</option>
                    <option value="Best NSS Volunteer Award">Best NSS Volunteer Award</option>
                    <option value="Republic Day Parade Camp Citation">Republic Day Parade Camp Citation</option>
                    <option value="Blood Donor Savior Medal">Blood Donor Savior Medal</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">APAAR ID</label>
                    <Input
                      value={certForm.apaar_id}
                      onChange={(e) => setCertForm({ ...certForm, apaar_id: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Hours Certified</label>
                    <Input
                      type="number"
                      value={certForm.total_hours_certified}
                      onChange={(e) => setCertForm({ ...certForm, total_hours_certified: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button type="button" variant="outline" onClick={() => setShowCertModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Issue Credential
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* QR Modal */}
      {qrModalCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 space-y-4 text-center">
              <div className="flex justify-between items-center border-b pb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span className="font-semibold text-sm">NSS Verifiable Credential QR</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setQrModalCert(null)}>
                  ✕
                </Button>
              </div>

              <div className="p-4 bg-muted/40 rounded-lg flex flex-col items-center">
                <div className="text-xs font-mono font-bold text-primary mb-1">
                  {qrModalCert.certificate_code}
                </div>
                <div className="text-sm font-semibold text-foreground mb-2">
                  {qrModalCert.volunteer_name}
                </div>
                <div className="w-36 h-36 border-2 border-dashed border-primary/40 rounded-md flex items-center justify-center bg-background/80 font-mono text-[10px] break-all p-2 text-muted-foreground">
                  {qrModalCert.qr_payload}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  Hours: {qrModalCert.total_hours_certified} hrs • {qrModalCert.certificate_type}
                </div>
                <div className="text-[10px] text-muted-foreground font-mono mt-1 break-all">
                  Hash: {qrModalCert.verification_hash}
                </div>
              </div>

              <Button
                className="w-full"
                variant="outline"
                size="sm"
                onClick={() => setQrModalCert(null)}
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
