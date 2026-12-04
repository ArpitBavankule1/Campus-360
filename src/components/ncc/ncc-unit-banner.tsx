"use client";

import React from "react";
import { NccBattalionUnit } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Award,
  ShieldCheck,
  Users,
  Sparkles,
  PlusCircle,
  Tent,
  CheckCircle2,
  Target,
  Medal,
  Compass,
} from "lucide-react";

interface NccUnitBannerProps {
  unit: NccBattalionUnit;
  onOpenEnrollCadet?: () => void;
  onOpenLogParade?: () => void;
  onOpenPlanCamp?: () => void;
}

export function NccUnitBanner({
  unit,
  onOpenEnrollCadet,
  onOpenLogParade,
  onOpenPlanCamp,
}: NccUnitBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-emerald-950/30 via-background to-amber-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Metadata Badges & Header Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-emerald-600/15 text-emerald-500 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Ministry of Defence • National Cadet Corps (NCC) — Unity & Discipline
              </Badge>
              <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Compass className="h-3.5 w-3.5" />
                {unit.wing_type}
              </Badge>
              <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {unit.unit_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <Shield className="h-7 w-7 text-emerald-500" />
                {unit.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {unit.unit_code}
                </span>
                <span>•</span>
                <span>{unit.battalion_name}</span>
                <span>•</span>
                <span className="text-amber-400 font-medium">{unit.directorate_name}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Associate NCC Officer:</span>{" "}
                  {unit.ano_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-blue-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Battalion Strength:</span>{" "}
                  {unit.enrolled_cadets_count} / {unit.sanctioned_cadet_strength} Cadets
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Award className="h-4 w-4 text-amber-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Parade Compliance:</span>{" "}
                  {unit.annual_parade_attendance_rate}% Attendance
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenEnrollCadet}
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Enroll New Cadet
            </Button>
            <Button
              onClick={onOpenLogParade}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Target className="h-4 w-4 text-amber-400" />
              Log Parade & Drill
            </Button>
            <Button
              onClick={onOpenPlanCamp}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Tent className="h-4 w-4 text-blue-400" />
              Nominate RDC / ATC Camp
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
