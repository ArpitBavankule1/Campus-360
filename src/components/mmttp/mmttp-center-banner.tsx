"use client";

import React from "react";
import { MmttpInstitutionalCenter } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  UserCheck,
  Award,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  PlusCircle,
  BookOpen,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

interface MmttpCenterBannerProps {
  center: MmttpInstitutionalCenter;
  onOpenEnrollTrainee?: () => void;
  onOpenCreateProgram?: () => void;
  onOpenSubmitProject?: () => void;
}

export function MmttpCenterBanner({
  center,
  onOpenEnrollTrainee,
  onOpenCreateProgram,
  onOpenSubmitProject,
}: MmttpCenterBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-indigo-950/30 via-background to-teal-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-indigo-600/15 text-indigo-400 border-indigo-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                MoE &amp; UGC • Malaviya Mission Teacher Training Programme (MMTTP)
              </Badge>
              <Badge className="bg-teal-500/15 text-teal-400 border-teal-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5" />
                {center.center_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {center.center_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <UserCheck className="h-7 w-7 text-indigo-400" />
                {center.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {center.center_code}
                </span>
                <span>•</span>
                <span>AISHE: {center.aishe_code}</span>
                <span>•</span>
                <span className="text-teal-400 font-medium">
                  {center.total_programs_conducted} UGC FDP Cohorts Conducted
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-indigo-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">MMTTC Director:</span>{" "}
                  {center.director_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <BookOpen className="h-4 w-4 text-teal-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Faculty Trained:</span>{" "}
                  {center.total_faculty_trained} ({center.cas_credit_compliance_rate}% CAS)
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Award className="h-4 w-4 text-amber-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">NAAC 6.3 Faculty Empowerment:</span>{" "}
                  {center.naac_criterion_6_score}%
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenEnrollTrainee}
              className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Enroll Faculty Trainee
            </Button>
            <Button
              onClick={onOpenCreateProgram}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <BookOpen className="h-4 w-4 text-teal-400" />
              Launch FDP Cohort
            </Button>
            <Button
              onClick={onOpenSubmitProject}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Lightbulb className="h-4 w-4 text-amber-400" />
              Submit NEP Pedagogy
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
