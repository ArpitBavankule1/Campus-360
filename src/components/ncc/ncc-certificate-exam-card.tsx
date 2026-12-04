"use client";

import React, { useState } from "react";
import { NccCertificateExamination } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Award,
  Search,
  QrCode,
  ShieldCheck,
  Calendar,
  PlusCircle,
} from "lucide-react";

interface NccCertificateExamCardProps {
  certificates: NccCertificateExamination[];
  onIssueCertificate?: () => void;
}

export function NccCertificateExamCard({
  certificates,
  onIssueCertificate,
}: NccCertificateExamCardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCertModal, setActiveCertModal] = useState<NccCertificateExamination | null>(null);

  const filteredCerts = certificates.filter((c) => {
    return (
      searchQuery.trim() === "" ||
      c.certificate_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.cadet_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.regimental_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.certificate_type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              DGNCC 'B' & 'C' Certificate Examination Vault
            </CardTitle>
            <CardDescription className="text-xs">
              Cryptographically signed NCC Directorate B/C-Certificate grades (Alpha/Bravo/Charlie) for SSB & Armed Forces exemptions
            </CardDescription>
          </div>
          {onIssueCertificate && (
            <Button
              onClick={onIssueCertificate}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Issue B/C Certificate
            </Button>
          )}
        </div>

        <div className="pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search certificate code, cadet name, or regimental number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredCerts.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No NCC examination certificates found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {cert.certificate_code}
                      </span>
                      <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                        Grade: {cert.grading}
                      </Badge>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground mt-2">
                      {cert.cadet_name}
                    </h4>
                    <p className="text-xs text-emerald-400 font-medium">{cert.certificate_type}</p>
                  </div>

                  <div className="p-2 rounded bg-muted/60 border border-border/40 shrink-0">
                    <QrCode className="h-9 w-9 text-foreground/80" />
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 space-y-1.5 text-[11px] text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Regimental No:</span>
                    <span className="font-mono text-foreground/80">{cert.regimental_number}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Score Breakdown:</span>
                    <span className="font-semibold text-foreground">
                      Written {cert.written_marks} + Drill {cert.practical_drill_marks} = {cert.total_score}/500
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Issue Date:</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(cert.issue_date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex items-center justify-between">
                  <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    DGNCC Verified • SSB Entry Valid
                  </span>
                  <Button
                    onClick={() => setActiveCertModal(cert)}
                    size="sm"
                    variant="ghost"
                    className="text-xs h-7 px-2 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                  >
                    View QR Seal →
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* QR Modal */}
        {activeCertModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-400" />
                  <h3 className="text-sm font-bold text-foreground">
                    DGNCC Cryptographic Verification Seal
                  </h3>
                </div>
                <button
                  onClick={() => setActiveCertModal(null)}
                  className="text-muted-foreground hover:text-foreground text-xs"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col items-center py-4 space-y-3">
                <div className="p-4 bg-white rounded-lg shadow-sm border border-border/40">
                  <QrCode className="h-32 w-32 text-black" />
                </div>
                <div className="text-center space-y-1">
                  <div className="font-mono text-xs font-bold text-amber-400">
                    {activeCertModal.certificate_code}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {activeCertModal.cadet_name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {activeCertModal.certificate_type} • Grade {activeCertModal.grading}
                  </div>
                </div>
              </div>

              <div className="bg-muted/40 rounded-lg p-3 text-xs space-y-1 font-mono break-all text-muted-foreground">
                <span className="font-semibold text-foreground text-[10px] block uppercase">
                  QR Payload & SHA-256 Digest:
                </span>
                {activeCertModal.qr_payload}
              </div>

              <Button
                onClick={() => setActiveCertModal(null)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-9"
              >
                Close Seal
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
