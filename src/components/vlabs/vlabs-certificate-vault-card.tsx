"use client";

import React from "react";
import { VlabsLabCertificate } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ShieldCheck, QrCode, PlusCircle } from "lucide-react";

interface VlabsCertificateVaultCardProps {
  certificates: VlabsLabCertificate[];
  onOpenIssueCert?: () => void;
}

export function VlabsCertificateVaultCard({
  certificates,
  onOpenIssueCert,
}: VlabsCertificateVaultCardProps) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-400" />
          <CardTitle className="text-base font-bold">
            Cryptographic Virtual Labs Mastery Certificates
          </CardTitle>
        </div>
        {onOpenIssueCert && (
          <Button
            size="sm"
            onClick={onOpenIssueCert}
            className="h-8 text-xs bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-1.5"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Issue Lab Certificate
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="p-3.5 rounded-xl border border-amber-500/25 bg-gradient-to-r from-amber-950/15 via-background to-violet-950/15 space-y-2.5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-400">
                    {cert.certificate_code}
                  </span>
                  <Badge className="text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                    {cert.grade}
                  </Badge>
                  <Badge className="text-[10px] bg-violet-500/15 text-violet-400 border-violet-500/30">
                    {cert.developing_institute}
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">{cert.student_name}</h4>
                <p className="text-xs text-muted-foreground">
                  {cert.experiment_title} ({cert.experiment_code}) • APAAR: {cert.apaar_id}
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-extrabold text-foreground">
                  {cert.composite_score}%
                </div>
                <div className="text-[11px] text-muted-foreground">Composite Lab Score</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground pt-1.5 border-t border-border/30">
              <span className="flex items-center gap-1.5 font-mono truncate max-w-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                {cert.verification_hash.slice(0, 22)}...
              </span>
              <span className="flex items-center gap-1 font-mono text-sky-400">
                <QrCode className="h-3.5 w-3.5" />
                NMEICT QR Verified
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
