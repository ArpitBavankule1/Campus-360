"use client";

import React from "react";
import { SidhSkillCertificate } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ShieldCheck, QrCode, PlusCircle } from "lucide-react";

interface SidhSkillPassportCardProps {
  certificates: SidhSkillCertificate[];
  onOpenIssueCert?: () => void;
}

export function SidhSkillPassportCard({
  certificates,
  onOpenIssueCert,
}: SidhSkillPassportCardProps) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-400" />
          <CardTitle className="text-base font-bold">
            Cryptographic NSQF Skill Passports & DigiLocker Vault
          </CardTitle>
        </div>
        {onOpenIssueCert && (
          <Button
            size="sm"
            onClick={onOpenIssueCert}
            className="h-8 text-xs bg-amber-600 hover:bg-amber-700 text-white flex items-center gap-1.5"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Issue Skill Passport
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="p-3.5 rounded-xl border border-amber-500/25 bg-gradient-to-r from-amber-950/15 via-background to-indigo-950/15 space-y-2.5"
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
                  <Badge className="text-[10px] bg-indigo-500/15 text-indigo-400 border-indigo-500/30">
                    NSQF {cert.nsqf_level} • {cert.abc_credits_banked} ABC Credits
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">
                  {cert.learner_name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {cert.course_title} ({cert.qp_code}) • APAAR: {cert.apaar_id}
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm font-extrabold text-foreground">
                  {cert.total_score}/100
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Theory {cert.theory_score} + Viva {cert.practical_viva_score}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground pt-1.5 border-t border-border/30">
              <span className="flex items-center gap-1.5 font-mono truncate max-w-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                {cert.verification_hash.slice(0, 22)}...
              </span>
              <span className="flex items-center gap-1 font-mono text-cyan-400">
                <QrCode className="h-3.5 w-3.5" />
                DigiLocker & ABC Verified
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
