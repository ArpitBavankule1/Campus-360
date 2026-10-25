"use client";

import React from "react";
import { NatsCertificateIssuance } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Calendar,
  Hash,
  QrCode,
  UserCheck,
} from "lucide-react";

interface ApprenticeshipCertificateCardProps {
  certificate: NatsCertificateIssuance;
  onSelect?: (certificate: NatsCertificateIssuance) => void;
}

export function ApprenticeshipCertificateCard({
  certificate,
  onSelect,
}: ApprenticeshipCertificateCardProps) {
  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case "O":
        return <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold">Grade: O (Outstanding)</Badge>;
      case "A+":
        return <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold">Grade: A+ (Excellent)</Badge>;
      case "A":
        return <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold">Grade: A (Very Good)</Badge>;
      default:
        return <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold">Grade: {grade}</Badge>;
    }
  };

  return (
    <Card
      onClick={() => onSelect && onSelect(certificate)}
      className="border-border/60 bg-gradient-to-br from-card via-card to-amber-950/10 hover:border-amber-500/30 transition-all shadow-sm flex flex-col justify-between cursor-pointer group"
    >
      <CardContent className="p-5 space-y-4">
        {/* Certificate Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                {certificate.certificate_code}
              </span>
              <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px] font-semibold">
                {certificate.certificate_type.includes("NAC") ? "NAC" : "COP"}
              </Badge>
            </div>
            <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-400 shrink-0" />
              {certificate.certificate_type}
            </h3>
          </div>
          <div>{getGradeBadge(certificate.final_grade)}</div>
        </div>

        {/* Student & Partner Details */}
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5 text-blue-400" />
              Certified Apprentice:
            </span>
            <span className="font-semibold text-foreground">{certificate.student_name}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 text-indigo-400" />
              Establishment:
            </span>
            <span className="font-medium text-foreground text-right">{certificate.establishment_name}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Assessed Score:
            </span>
            <span className="font-bold text-emerald-400">{certificate.assessed_score_pct}%</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-purple-400" />
              Issue Date:
            </span>
            <span className="font-medium text-foreground">{certificate.issue_date}</span>
          </div>
        </div>

        {/* Digital Signature & Verification Box */}
        <div className="p-2.5 rounded-md bg-accent/20 border border-border/40 text-[11px] space-y-1">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1 font-medium text-foreground/90">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
              BOAT Digital Seal:
            </span>
            <span className="font-mono text-[10px] text-blue-400">VERIFIED</span>
          </div>
          <div className="text-[10px] text-muted-foreground font-mono truncate">
            {certificate.boat_seal_signature}
          </div>
        </div>

        {/* Footer Hash with QR Icon */}
        <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <QrCode className="h-3.5 w-3.5" /> NATS Validated
          </span>
          <div className="flex items-center gap-1 text-muted-foreground font-mono text-[10px]">
            <Hash className="h-3 w-3" />
            <span className="truncate max-w-[130px]">{certificate.qr_verification_hash}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
