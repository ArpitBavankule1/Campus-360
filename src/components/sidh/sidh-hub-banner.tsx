"use client";

import React from "react";
import { SidhSkillHubProfile } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Cpu,
  Award,
  ShieldCheck,
  Users,
  Sparkles,
  PlusCircle,
  ClipboardCheck,
  CheckCircle2,
  Briefcase,
  BookOpen,
} from "lucide-react";

interface SidhHubBannerProps {
  hub: SidhSkillHubProfile;
  onOpenEnrollLearner?: () => void;
  onOpenCreateCourse?: () => void;
  onOpenScheduleAssessment?: () => void;
}

export function SidhHubBanner({
  hub,
  onOpenEnrollLearner,
  onOpenCreateCourse,
  onOpenScheduleAssessment,
}: SidhHubBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-indigo-950/35 via-background to-cyan-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Header & Institutional Accreditations */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-indigo-600/15 text-indigo-400 border-indigo-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                MSDE & MoE • Skill India Digital Hub (SIDH) — NCVET / NSQF
              </Badge>
              <Badge className="bg-cyan-500/15 text-cyan-400 border-cyan-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Award className="h-3.5 w-3.5" />
                {hub.ncvet_accreditation_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {hub.hub_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <Cpu className="h-7 w-7 text-indigo-400" />
                {hub.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {hub.hub_code}
                </span>
                <span>•</span>
                <span>NSDC Partner: {hub.nsdc_partner_id}</span>
                <span>•</span>
                <span className="text-cyan-400 font-medium">AISHE {hub.aishe_code}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-indigo-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Skill Hub Nodal Officer:</span>{" "}
                  {hub.nodal_officer_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-cyan-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Enrolled Cohort:</span>{" "}
                  {hub.active_learners_count} / {hub.sanctioned_intake} Learners
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Briefcase className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Skill Placement Rate:</span>{" "}
                  {hub.placement_rate_pct}% Verified
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenEnrollLearner}
              className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Enroll SIDH Learner
            </Button>
            <Button
              onClick={onOpenCreateCourse}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <BookOpen className="h-4 w-4 text-cyan-400" />
              Launch NSQF Pack
            </Button>
            <Button
              onClick={onOpenScheduleAssessment}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <ClipboardCheck className="h-4 w-4 text-emerald-400" />
              Schedule SSC Batch
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
