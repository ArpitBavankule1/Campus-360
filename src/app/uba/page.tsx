"use client";

import React, { useState, useEffect } from "react";
import { UbaSummaryStats } from "@/types";
import {
  UbaProfileBanner,
  AdoptedVillageCard,
  HouseholdSurveyCard,
  TechnologyProjectCard,
  GrantAllocationCard,
} from "@/components/uba";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sprout,
  Home,
  ClipboardList,
  Lightbulb,
  Landmark,
  RefreshCw,
  Users,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  MapPin,
} from "lucide-react";
import { getUbaSummaryStats } from "@/lib/uba/uba-engine";

export default function UbaPortalPage() {
  const [stats, setStats] = useState<UbaSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "villages" | "surveys" | "projects" | "grants"
  >("overview");

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/uba/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getUbaSummaryStats());
    } catch {
      setStats(getUbaSummaryStats());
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
          <RefreshCw className="h-8 w-8 animate-spin text-emerald-500" />
          <p className="text-sm text-muted-foreground font-medium">
            Loading Unnat Bharat Abhiyan (UBA) Rural Gateway...
          </p>
        </div>
      </div>
    );
  }

  const currentStats = stats || getUbaSummaryStats();

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Page Title & Phase Indicator */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border/40 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-bold">
              Phase 59: Ministry of Education Unnat Bharat Abhiyan (UBA)
            </Badge>
            <Badge variant="outline" className="text-xs text-muted-foreground font-mono">
              UBA 2.0 • NEP 2020 Community Immersion
            </Badge>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground mt-1.5 flex items-center gap-2">
            <Sprout className="h-7 w-7 text-emerald-500" />
            Smart Campus Unnat Bharat Abhiyan (UBA) & Village Development Gateway
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            Gram Panchayat Cluster Adoption • Baseline Socio-Economic Surveys • SEG Rural Tech Interventions • Village Development Plans (VDP)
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
          Sync UBA Telemetry
        </Button>
      </div>

      {/* Institutional Profile Banner */}
      <UbaProfileBanner
        profile={currentStats.profile}
        onOpenAdoptVillage={() => setActiveTab("villages")}
        onOpenProjectModal={() => setActiveTab("projects")}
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
          variant={activeTab === "villages" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("villages")}
          className="text-xs gap-1.5"
        >
          <Home className="h-3.5 w-3.5" />
          Adopted Villages ({currentStats.villages.length})
        </Button>
        <Button
          variant={activeTab === "surveys" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("surveys")}
          className="text-xs gap-1.5"
        >
          <ClipboardList className="h-3.5 w-3.5" />
          Household Surveys ({currentStats.surveys.length})
        </Button>
        <Button
          variant={activeTab === "projects" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("projects")}
          className="text-xs gap-1.5"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          SEG Tech Interventions ({currentStats.projects.length})
        </Button>
        <Button
          variant={activeTab === "grants" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("grants")}
          className="text-xs gap-1.5"
        >
          <Landmark className="h-3.5 w-3.5" />
          UBA Grants & PFMS ({currentStats.grants.length})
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
                    Adopted Villages
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {currentStats.activeAdoptedVillages}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      / {currentStats.allocatedClusterSize} Quota
                    </span>
                  </p>
                  <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                    <CheckCircle2 className="h-3 w-3" /> 100% Cluster Empanelled
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Home className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Baseline Surveys
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {currentStats.totalSurveysCompleted}
                    <span className="text-xs font-normal text-muted-foreground">
                      {" "}({currentStats.surveyCompletionRatePct}%)
                    </span>
                  </p>
                  <p className="text-[11px] text-cyan-400 mt-1 flex items-center gap-1 font-medium">
                    <Users className="h-3 w-3" /> {currentStats.totalHouseholdsTargeted} Target Households
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                  <ClipboardList className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    SEG Tech Projects
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {currentStats.totalTechProjectsCount}
                    <span className="text-xs font-normal text-muted-foreground">
                      {" "}({currentStats.activeDeploymentsCount} Active)
                    </span>
                  </p>
                  <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1 font-medium">
                    <TrendingUp className="h-3 w-3" /> {currentStats.totalRuralBeneficiaries} Rural Families
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Lightbulb className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/60 shadow-sm">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">
                    Grants Sanctioned
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    ₹{currentStats.totalGrantSanctionedLakhs.toFixed(2)}L
                  </p>
                  <p className="text-[11px] text-purple-400 mt-1 flex items-center gap-1 font-medium">
                    <Landmark className="h-3 w-3" /> {currentStats.grantUtilizationRatePct}% Utilized & Audited
                  </p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                  <Landmark className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Previews */}
          <AdoptedVillageCard villages={currentStats.villages} />
          <TechnologyProjectCard projects={currentStats.projects} />
        </div>
      )}

      {activeTab === "villages" && (
        <AdoptedVillageCard villages={currentStats.villages} />
      )}

      {activeTab === "surveys" && (
        <HouseholdSurveyCard surveys={currentStats.surveys} />
      )}

      {activeTab === "projects" && (
        <TechnologyProjectCard projects={currentStats.projects} />
      )}

      {activeTab === "grants" && (
        <GrantAllocationCard grants={currentStats.grants} />
      )}
    </div>
  );
}
