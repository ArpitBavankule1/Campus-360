"use client";

import React from "react";
import { SihInstitutionalSpoc } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Award,
  ShieldCheck,
  Building,
  Users,
  Sparkles,
  ExternalLink,
  PlusCircle,
  FileCheck,
  CheckCircle2,
  Code2,
  Cpu,
} from "lucide-react";

interface SihSpocBannerProps {
  spoc: SihInstitutionalSpoc;
  onOpenRegisterTeam?: () => void;
  onOpenAddPs?: () => void;
  onOpenAddEvaluation?: () => void;
}

export function SihSpocBanner({
  spoc,
  onOpenRegisterTeam,
  onOpenAddPs,
  onOpenAddEvaluation,
}: SihSpocBannerProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Premier Tier-1":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Autonomous Institute":
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
      case "Deemed University":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
      default:
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    }
  };

  return (
    <Card className="border-border/60 bg-gradient-to-r from-orange-950/30 via-background to-amber-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Metadata Badges & Header Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-orange-600/15 text-orange-400 border-orange-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Ministry of Education Innovation Cell (MIC) & AICTE • SIH 2026
              </Badge>
              <Badge className={`${getTierColor(spoc.institutional_tier)} text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1`}>
                <Building className="h-3 w-3" />
                {spoc.institutional_tier}
              </Badge>
              <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                SPOC Code: {spoc.spoc_code}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                AISHE: {spoc.college_aishe_code}
              </Badge>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Trophy className="h-6 w-6 text-amber-400" />
                {spoc.college_name}
              </h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <span>Authorized SPOC:</span>
                <span className="font-semibold text-foreground">{spoc.spoc_name}</span>
                <span>({spoc.spoc_designation})</span>
                <span>•</span>
                <span>{spoc.spoc_email}</span>
                <span>•</span>
                <span>{spoc.spoc_phone}</span>
              </p>
            </div>

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-lg border border-border/50 bg-background/50 p-2.5">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-blue-400" />
                  Campus Registered Teams
                </div>
                <div className="text-xl font-bold text-foreground mt-0.5">
                  {spoc.total_internal_teams}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Across 8 Academic Departments
                </div>
              </div>

              <div className="rounded-lg border border-border/50 bg-background/50 p-2.5">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Code2 className="h-3.5 w-3.5 text-orange-400" />
                  Quota Allocation
                </div>
                <div className="text-xl font-bold text-orange-400 mt-0.5">
                  {spoc.software_teams_quota} SW / {spoc.hardware_teams_quota} HW
                </div>
                <div className="text-[11px] text-muted-foreground">
                  AICTE Institutional Limit: 50
                </div>
              </div>

              <div className="rounded-lg border border-border/50 bg-background/50 p-2.5">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Award className="h-3.5 w-3.5 text-emerald-400" />
                  National Finalists
                </div>
                <div className="text-xl font-bold text-emerald-400 mt-0.5">
                  {spoc.grand_finale_teams} Teams
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {spoc.nominated_national_teams} Nominated to Portal
                </div>
              </div>

              <div className="rounded-lg border border-border/50 bg-background/50 p-2.5">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Trophy className="h-3.5 w-3.5 text-amber-400" />
                  National Trophies
                </div>
                <div className="text-xl font-bold text-amber-400 mt-0.5">
                  {spoc.national_trophies_won} Titles
                </div>
                <div className="text-[11px] text-muted-foreground">
                  ₹2.75L+ Cash Prizes Won
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 min-w-[200px]">
            {onOpenRegisterTeam && (
              <Button
                onClick={onOpenRegisterTeam}
                className="bg-orange-600 hover:bg-orange-700 text-white font-medium flex items-center justify-center gap-2 shadow-sm"
              >
                <PlusCircle className="h-4 w-4" />
                Register 6-Member Team
              </Button>
            )}
            {onOpenAddPs && (
              <Button
                variant="outline"
                onClick={onOpenAddPs}
                className="border-orange-500/40 hover:bg-orange-500/10 text-orange-400 flex items-center justify-center gap-2"
              >
                <FileCheck className="h-4 w-4" />
                Add Problem Statement
              </Button>
            )}
            {onOpenAddEvaluation && (
              <Button
                variant="outline"
                onClick={onOpenAddEvaluation}
                className="border-amber-500/40 hover:bg-amber-500/10 text-amber-400 flex items-center justify-center gap-2"
              >
                <Award className="h-4 w-4" />
                Record Jury Evaluation
              </Button>
            )}
            <a
              href="https://sih.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 text-muted-foreground hover:text-foreground gap-1.5"
            >
              <span>Official SIH Portal (sih.gov.in)</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
