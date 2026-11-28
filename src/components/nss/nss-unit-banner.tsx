"use client";

import React from "react";
import { NssInstitutionalUnit } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  HeartHandshake,
  Award,
  ShieldCheck,
  Building,
  Users,
  Sparkles,
  ExternalLink,
  PlusCircle,
  FileCheck,
  CheckCircle2,
  Calendar,
  TreePine,
  MapPin,
} from "lucide-react";

interface NssUnitBannerProps {
  unit: NssInstitutionalUnit;
  onOpenEnrollVolunteer?: () => void;
  onOpenLogActivity?: () => void;
  onOpenPlanCamp?: () => void;
}

export function NssUnitBanner({
  unit,
  onOpenEnrollVolunteer,
  onOpenLogActivity,
  onOpenPlanCamp,
}: NssUnitBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-red-950/30 via-background to-blue-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Metadata Badges & Header Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-red-600/15 text-red-500 border-red-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Ministry of Youth Affairs & Sports • National Service Scheme (NSS)
              </Badge>
              <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Building className="h-3.5 w-3.5" />
                {unit.unit_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {unit.registration_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <HeartHandshake className="h-7 w-7 text-red-500" />
                {unit.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {unit.unit_code}
                </span>
                <span>•</span>
                <span>Affiliation: {unit.university_affiliation}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-emerald-500">
                  <MapPin className="h-3.5 w-3.5" /> Adopted: {unit.adopted_village_name}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-red-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Programme Officer:</span>{" "}
                  {unit.programme_officer_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-blue-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Volunteer Quota:</span>{" "}
                  {unit.enrolled_volunteers_count} / {unit.sanctioned_volunteer_quota} Active
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Award className="h-4 w-4 text-amber-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">NAAC 3.6 Extension:</span>{" "}
                  {unit.naac_extension_score}% Score
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            {onOpenEnrollVolunteer && (
              <Button
                onClick={onOpenEnrollVolunteer}
                className="bg-red-600 hover:bg-red-700 text-white shadow-sm flex items-center justify-center gap-2 text-sm font-medium"
              >
                <PlusCircle className="h-4 w-4" />
                Enroll Volunteer
              </Button>
            )}
            {onOpenLogActivity && (
              <Button
                variant="outline"
                onClick={onOpenLogActivity}
                className="border-red-500/30 hover:bg-red-500/10 text-foreground flex items-center justify-center gap-2 text-sm font-medium"
              >
                <TreePine className="h-4 w-4 text-emerald-500" />
                Log Regular Activity
              </Button>
            )}
            {onOpenPlanCamp && (
              <Button
                variant="outline"
                onClick={onOpenPlanCamp}
                className="border-blue-500/30 hover:bg-blue-500/10 text-foreground flex items-center justify-center gap-2 text-sm font-medium"
              >
                <Calendar className="h-4 w-4 text-blue-500" />
                Plan Special Camp
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
