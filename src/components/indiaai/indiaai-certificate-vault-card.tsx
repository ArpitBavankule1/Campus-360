"use client";

import React from "react";
import { IndiaAiComputeCertificate } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, QrCode, ShieldCheck, KeyRound } from "lucide-react";

interface Props {
  certificates: IndiaAiComputeCertificate[];
  onIssueClick?: () => void;
}

export function IndiaAiCertificateVaultCard({ certificates, onIssueClick }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Award className="w-4 h-4 text-indigo-400" />
            NSM Compute Seals &amp; INDIAai Fellowship Credential Vault
          </CardTitle>
          <CardDescription>
            Tamper-evident SHA-256 compute citations and QR-verifiable national fellowship awards
          </CardDescription>
        </div>
        {onIssueClick && (
          <Button size="sm" onClick={onIssueClick} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <KeyRound className="w-3.5 h-3.5 mr-1.5" />
            Issue Compute Seal
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-indigo-400">
                  {cert.certificate_code}
                </span>
                <Badge className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30 text-[11px]">
                  <ShieldCheck className="w-3 h-3 mr-1 inline" />
                  {cert.status}
                </Badge>
                <Badge variant="outline" className="text-[11px]">
                  {cert.certificate_type}
                </Badge>
              </div>
              <div className="font-medium text-sm">
                {cert.recipient_name}{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  ({cert.fellow_code} · APAAR {cert.apaar_id})
                </span>
              </div>
              <div className="text-[11px] text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                <span>Certified GPU-hrs: {cert.gpu_hours_certified.toLocaleString()}</span>
                <span>Issued: {cert.issue_date}</span>
                <span className="font-mono truncate max-w-[200px]">
                  SHA256: {cert.verification_hash}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-mono bg-slate-900/70 text-cyan-300 border border-cyan-500/30 rounded-md px-2.5 py-1.5 shrink-0">
              <QrCode className="w-3.5 h-3.5" />
              <span className="truncate max-w-[180px]">{cert.qr_payload}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
