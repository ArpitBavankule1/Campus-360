"use client";

import React, { useState, useEffect } from "react";
import { NatsSummaryStats } from "@/types";
import {
  NatsProfileBanner,
  StudentEnrollmentCard,
  ApprenticeshipContractCard,
  StipendDisbursementCard,
  ApprenticeshipCertificateCard,
} from "@/components/nats";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Users,
  Building2,
  Wallet,
  Landmark,
  RefreshCw,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Award,
  FileCheck,
} from "lucide-react";
import { getNatsSummaryStats } from "@/lib/nats/nats-engine";

export default function NatsPortalPage() {
  const [stats, setStats] = useState<NatsSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "students" | "contracts" | "stipends" | "certificates"
  >("overview");

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/nats/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getNatsSummaryStats());
    } catch {
      setStats(getNatsSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading NATS 2.0 Apprenticeship & Internship Gateway...
          </p>
        </div>
      </div>
    );
  }

  const currentStats = stats || getNatsSummaryStats();

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Page Title & Phase Indicator */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border/40 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge className="bg-blue-600/20 text-blue-400 border-blue-500/30 text-xs px-2.5 py-0.5 font-bold">
              Phase 60: Ministry of Education NATS 2.0 Gateway
            </Badge>
            <Badge variant="outline" className="text-xs text-muted-foreground font-mono">
              BOAT Regional Apprenticeship • NEP 2020 Embedded Internship
            </Badge>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground mt-1.5 flex items-center gap-2">
            <Briefcase className="h-7 w-7 text-blue-500" />
            Smart Campus National Apprenticeship Training Scheme (NATS 2.0) & Industry Internship Gateway
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            Board of Apprenticeship Training (BOAT) Accreditation • On-the-Job Training (OJT) Contracts • Monthly Stipend DBT Claims • National Apprenticeship Certificates (NAC)
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={fetchStats}
          disabled={loading}
          className="gap-2 self-start md:self-auto border-border/60 hover:bg-muted"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Sync NATS Telemetry
        </Button>
      </div>

      {/* Institutional Profile Banner */}
      <NatsProfileBanner
        profile={currentStats.profile}
        onOpenRegisterStudent={() => setActiveTab("students")}
        onOpenContractModal={() => setActiveTab("contracts")}
      />

      {/* Primary Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-border/60 pb-1 overflow-x-auto">
        <Button
          variant={activeTab === "overview" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("overview")}
          className="text-xs gap-1.5"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Overview & KPIs
        </Button>
        <Button
          variant={activeTab === "students" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("students")}
          className="text-xs gap-1.5"
        >
          <Users className="h-3.5 w-3.5" />
          Enrolled Candidates ({currentStats.students.length})
        </Button>
        <Button
          variant={activeTab === "contracts" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("contracts")}
          className="text-xs gap-1.5"
        >
          <Briefcase className="h-3.5 w-3.5" />
          Apprenticeship Contracts ({currentStats.contracts.length})
        </Button>
        <Button
          variant={activeTab === "stipends" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("stipends")}
          className="text-xs gap-1.5"
        >
          <Wallet className="h-3.5 w-3.5" />
          Stipends & DBT Claims ({currentStats.disbursements.length})
        </Button>
        <Button
          variant={activeTab === "certificates" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("certificates")}
          className="text-xs gap-1.5"
        >
          <Award className="h-3.5 w-3.5" />
          NAC Certifications ({currentStats.certificates.length})
        </Button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Key Metric Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Active Contracts
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {currentStats.activeContractsCount}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      / {currentStats.profile.active_contracts_count} Total
                    </span>
                  </p>
                  <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="h-3 w-3" /> BOAT Approved & Active
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Briefcase className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Placement Rate
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {currentStats.placementRatePct}%
                  </p>
                  <p className="text-[11px] text-blue-400 mt-1 flex items-center gap-1 font-medium">
                    <TrendingUp className="h-3 w-3" /> Contracted Dossiers
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                  <Users className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    DBT Disbursed
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    ₹{currentStats.totalDbtDisbursedLakhs}L
                  </p>
                  <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="h-3 w-3" /> PFMS Direct To Bank
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Wallet className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    BOAT Compliance
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {currentStats.complianceScore}%
                  </p>
                  <p className="text-[11px] text-cyan-400 mt-1 flex items-center gap-1 font-medium">
                    <FileCheck className="h-3 w-3" /> Top Tier HEI Audit
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                  <Landmark className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Apprenticeship Contracts Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Active Industry Apprenticeship Contracts
                </h3>
                <p className="text-xs text-muted-foreground">
                  MoE-subsidized graduate and diploma apprenticeships with leading corporate partners
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveTab("contracts")}
                className="text-xs"
              >
                View All Contracts
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentStats.contracts.slice(0, 3).map((contract) => (
                <ApprenticeshipContractCard key={contract.id} contract={contract} />
              ))}
            </div>
          </div>

          {/* Candidate Dossiers & Certifications Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-blue-400" />
                  Recent Registered Candidates
                </h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab("students")}
                  className="text-xs text-primary"
                >
                  Manage Roster
                </Button>
              </div>
              <div className="space-y-3">
                {currentStats.students.slice(0, 2).map((student) => (
                  <StudentEnrollmentCard key={student.id} student={student} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-amber-400" />
                  Recent National Apprenticeship Certificates (NAC)
                </h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab("certificates")}
                  className="text-xs text-primary"
                >
                  View All Certificates
                </Button>
              </div>
              <div className="space-y-3">
                {currentStats.certificates.slice(0, 2).map((cert) => (
                  <ApprenticeshipCertificateCard key={cert.id} certificate={cert} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "students" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              Enrolled Candidate Dossiers ({currentStats.students.length})
            </h3>
            <p className="text-xs text-muted-foreground">
              Registered students with APAAR ID verification and bank Aadhaar seeding for DBT transfers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentStats.students.map((student) => (
              <StudentEnrollmentCard key={student.id} student={student} />
            ))}
          </div>
        </div>
      )}

      {activeTab === "contracts" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              BOAT Apprenticeship Contracts ({currentStats.contracts.length})
            </h3>
            <p className="text-xs text-muted-foreground">
              Approved tripartite apprenticeship agreements between College, Industry, and Regional BOAT
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentStats.contracts.map((contract) => (
              <ApprenticeshipContractCard key={contract.id} contract={contract} />
            ))}
          </div>
        </div>
      )}

      {activeTab === "stipends" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              Monthly Stipend Claims & DBT Subsidies ({currentStats.disbursements.length})
            </h3>
            <p className="text-xs text-muted-foreground">
              Monthly attendance validation and PFMS Direct Benefit Transfer (DBT) subsidy payments
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentStats.disbursements.map((disb) => (
              <StipendDisbursementCard key={disb.id} disbursement={disb} />
            ))}
          </div>
        </div>
      )}

      {activeTab === "certificates" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              National Apprenticeship Certificates (NAC) ({currentStats.certificates.length})
            </h3>
            <p className="text-xs text-muted-foreground">
              Digitally signed and cryptographically verified proficiency credentials issued under BOAT authority
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentStats.certificates.map((cert) => (
              <ApprenticeshipCertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
