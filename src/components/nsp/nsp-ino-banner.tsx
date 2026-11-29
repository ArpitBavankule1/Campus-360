"use client";

import React from "react";
import { NspInstitutionalProfile } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Award,
  ShieldCheck,
  Building,
  Users,
  Sparkles,
  PlusCircle,
  QrCode,
  DollarSign,
  TrendingUp,
  FileCheck2,
  CheckCircle2,
  ScanFace,
  Layers,
} from "lucide-react";

interface NspInoBannerProps {
  profile: NspInstitutionalProfile;
  onOpenNewApplication?: () => void;
  onOpenNewScheme?: () => void;
  onOpenCertModal?: () => void;
  onSyncBiometrics?: () => void;
}

export function NspInoBanner({
  profile,
  onOpenNewApplication,
  onOpenNewScheme,
  onOpenCertModal,
  onSyncBiometrics,
}: NspInoBannerProps) {
  const formattedDisbursed = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(profile.total_disbursed_amount || 0);

  return (
    <Card className="border-border/60 bg-gradient-to-r from-blue-950/30 via-background to-emerald-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Metadata Badges & Header Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-blue-600/15 text-blue-500 border-blue-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Ministry of Education & AICTE • National Scholarship Portal (NSP 2.0)
              </Badge>
              <Badge className="bg-purple-500/15 text-purple-400 border-purple-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Building className="h-3.5 w-3.5" />
                {profile.institutional_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {profile.registration_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <GraduationCap className="h-7 w-7 text-blue-500" />
                {profile.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  AISHE Code: {profile.college_aishe_code}
                </span>
                <span>•</span>
                <span>Nodal Officer: {profile.nodal_officer_name}</span>
                <span>•</span>
                <span className="text-emerald-500 flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5" /> DBT Total: {formattedDisbursed}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-blue-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Designation:</span>{" "}
                  {profile.nodal_officer_designation}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-emerald-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Verified Scholars:</span>{" "}
                  {profile.total_applications_verified} Applications Cleared
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Award className="h-4 w-4 text-amber-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">NAAC 5.1 Score:</span>{" "}
                  {profile.naac_criterion_5_1_score}% Institutional Benchmark
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenNewApplication}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Register Scholar Dossier
            </Button>
            <Button
              onClick={onOpenNewScheme}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Layers className="h-4 w-4 text-purple-400" />
              Configure Scheme
            </Button>
            <Button
              onClick={onSyncBiometrics}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <ScanFace className="h-4 w-4 text-emerald-400" />
              FaceRD Biometric Sync
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
