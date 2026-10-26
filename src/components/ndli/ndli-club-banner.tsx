"use client";

import React from "react";
import { NdliInstitutionalClub } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import {
  BookOpen,
  Award,
  ShieldCheck,
  Building,
  KeyRound,
  Users,
  Clock,
  Sparkles,
  ExternalLink,
  PlusCircle,
  FileCheck,
} from "lucide-react";

interface NdliClubBannerProps {
  club: NdliInstitutionalClub;
  onOpenRegisterMember?: () => void;
  onOpenCreateEvent?: () => void;
  onOpenAddResource?: () => void;
}

export function NdliClubBanner({
  club,
  onOpenRegisterMember,
  onOpenCreateEvent,
  onOpenAddResource,
}: NdliClubBannerProps) {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Diamond":
        return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
      case "Gold":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Silver":
        return "bg-slate-400/15 text-slate-300 border-slate-400/30";
      default:
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    }
  };

  return (
    <Card className="border-border/60 bg-gradient-to-r from-emerald-950/30 via-background to-teal-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Metadata Badges & Header Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-emerald-600/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                Ministry of Education & IIT Kharagpur • NDLI Club
              </Badge>
              <Badge className={`${getTierColor(club.club_tier)} text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1`}>
                <Sparkles className="h-3 w-3" />
                Club Tier: {club.club_tier}
              </Badge>
              <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                ID: {club.club_code}
              </Badge>
              <Badge className="bg-purple-500/15 text-purple-400 border-purple-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <KeyRound className="h-3 w-3" />
                Passkey: {club.passkey}
              </Badge>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <span>National Digital Library of India (NDLI) Club Gateway</span>
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-1 font-medium text-foreground/90">
                  <Building className="h-3.5 w-3.5 text-emerald-400" />
                  {club.institution_name}
                </span>
                <span className="text-xs text-muted-foreground">
                  Patron: <strong className="text-foreground/90">{club.patron_name}</strong> ({club.patron_designation})
                </span>
                <span className="text-xs text-muted-foreground">
                  President: <strong className="text-foreground/90">{club.president_name}</strong>
                </span>
                <span className="text-xs text-muted-foreground">
                  Secretary: <strong className="text-foreground/90">{club.secretary_name}</strong>
                </span>
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenRegisterMember && (
              <Button
                onClick={onOpenRegisterMember}
                className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm flex items-center gap-1.5"
                size="sm"
              >
                <PlusCircle className="h-4 w-4" />
                Enroll Patron
              </Button>
            )}
            {onOpenCreateEvent && (
              <Button
                onClick={onOpenCreateEvent}
                variant="outline"
                className="border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 flex items-center gap-1.5"
                size="sm"
              >
                <Award className="h-4 w-4" />
                Host Challenge
              </Button>
            )}
            {onOpenAddResource && (
              <Button
                onClick={onOpenAddResource}
                variant="outline"
                className="border-border text-foreground hover:bg-muted/40 flex items-center gap-1.5"
                size="sm"
              >
                <FileCheck className="h-4 w-4" />
                Curate Asset
              </Button>
            )}
            <a
              href="https://ndl.iitkgp.ac.in"
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-muted-foreground hover:text-foreground text-xs flex items-center gap-1"
              )}
            >
              <span>IIT-KGP NDLI</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Highlighted Micro-Telemetry KPIs */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border/50">
          <div className="rounded-lg bg-background/50 border border-border/40 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="h-3.5 w-3.5 text-emerald-400" />
              <span>Active Club Patrons</span>
            </div>
            <div className="mt-1 text-lg font-bold text-foreground">
              {club.total_active_patrons.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-400/90 font-medium">
              Across all departments
            </div>
          </div>

          <div className="rounded-lg bg-background/50 border border-border/40 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5 text-teal-400" />
              <span>Annual Reading Hours</span>
            </div>
            <div className="mt-1 text-lg font-bold text-foreground">
              {club.annual_reading_hours.toLocaleString()} hrs
            </div>
            <div className="text-[11px] text-teal-400/90 font-medium">
              Verified digital sessions
            </div>
          </div>

          <div className="rounded-lg bg-background/50 border border-border/40 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Award className="h-3.5 w-3.5 text-amber-400" />
              <span>NAAC 4.2 Compliance</span>
            </div>
            <div className="mt-1 text-lg font-bold text-foreground">
              {club.naac_criterion_score}%
            </div>
            <div className="text-[11px] text-amber-400/90 font-medium">
              Criterion IV: Learning Resources
            </div>
          </div>

          <div className="rounded-lg bg-background/50 border border-border/40 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Executive Committee</span>
            </div>
            <div className="mt-1 text-lg font-bold text-foreground">
              {club.executive_members_count} Members
            </div>
            <div className="text-[11px] text-cyan-400/90 font-medium">
              Student & Faculty Officers
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
