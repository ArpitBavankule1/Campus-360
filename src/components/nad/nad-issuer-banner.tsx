"use client";

import React from "react";
import { NadInstitutionalIssuer } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  ShieldCheck,
  Award,
  Sparkles,
  PlusCircle,
  KeyRound,
  CheckCircle2,
  QrCode,
  Users,
} from "lucide-react";

interface NadIssuerBannerProps {
  issuer: NadInstitutionalIssuer;
  onOpenPushCredential?: () => void;
  onOpenCreateAnchor?: () => void;
  onOpenRecordVerification?: () => void;
}

export function NadIssuerBanner({
  issuer,
  onOpenPushCredential,
  onOpenCreateAnchor,
  onOpenRecordVerification,
}: NadIssuerBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-sky-950/30 via-background to-emerald-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-sky-600/15 text-sky-400 border-sky-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                MoE &amp; MeitY NeGD • National Academic Depository (DigiLocker NAD)
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {issuer.issuer_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <FileText className="h-7 w-7 text-sky-400" />
                {issuer.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  Issuer ID: {issuer.issuer_id}
                </span>
                <span>•</span>
                <span>AISHE: {issuer.aishe_code}</span>
                <span>•</span>
                <span className="text-emerald-400 font-medium">{issuer.issuer_tier}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-sky-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">NAD Nodal Officer:</span>{" "}
                  {issuer.nad_nodal_officer_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">APAAR Synced:</span>{" "}
                  {issuer.apaar_linked_students_count.toLocaleString("en-IN")} Students
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Award className="h-4 w-4 text-amber-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">API Setu Uptime:</span>{" "}
                  {issuer.verifier_api_uptime_pct}% Live
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenPushCredential}
              className="bg-sky-600 hover:bg-sky-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Push NAD Award
            </Button>
            <Button
              onClick={onOpenCreateAnchor}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <KeyRound className="h-4 w-4 text-emerald-400" />
              Anchor Merkle Batch
            </Button>
            <Button
              onClick={onOpenRecordVerification}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <QrCode className="h-4 w-4 text-amber-400" />
              Verify Employer Audit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
