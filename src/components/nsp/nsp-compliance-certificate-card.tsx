"use client";

import React, { useState } from "react";
import { NspComplianceCertificate } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Award,
  Search,
  CheckCircle2,
  QrCode,
  Download,
  ShieldCheck,
  Calendar,
  ExternalLink,
  PlusCircle,
  Hash,
  Sparkles,
} from "lucide-react";

interface NspComplianceCertificateCardProps {
  certificates: NspComplianceCertificate[];
  onGenerateCertificate?: () => void;
  onVerifyQr?: (cert: NspComplianceCertificate) => void;
}

export function NspComplianceCertificateCard({
  certificates,
  onGenerateCertificate,
  onVerifyQr,
}: NspComplianceCertificateCardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCertModal, setActiveCertModal] = useState<NspComplianceCertificate | null>(null);

  const filteredCertificates = certificates.filter((c) => {
    return (
      searchQuery.trim() === "" ||
      c.certificate_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.scheme_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.application_id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              Cryptographic Scholarship & NAAC 5.1 Certificates
            </CardTitle>
            <CardDescription className="text-xs">
              Verifiable citations with embedded QR payloads and SHA-256 institutional proof
            </CardDescription>
          </div>
          <Button
            onClick={onGenerateCertificate}
            size="sm"
            className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Issue Certificate
          </Button>
        </div>

        {/* Search Bar */}
        <div className="pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by certificate code, student name, or application ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredCertificates.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No compliance certificates found matching your query.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCertificates.map((cert) => {
              const formattedDate = new Date(cert.issue_date).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              });

              return (
                <div
                  key={cert.id}
                  className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {cert.certificate_code}
                        </span>
                        <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                          {cert.status}
                        </Badge>
                      </div>
                      <h4 className="text-sm font-semibold text-foreground mt-2">
                        {cert.student_name}
                      </h4>
                      <p className="text-xs text-blue-400 font-medium">{cert.scheme_name}</p>
                    </div>

                    <div className="p-2 rounded bg-muted/60 border border-border/40 shrink-0">
                      <QrCode className="h-9 w-9 text-foreground/80" />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/30 space-y-1.5 text-[11px] text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span>Application ID:</span>
                      <span className="font-mono text-foreground/80">{cert.application_id}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Issue Date:</span>
                      <span className="text-foreground/80 flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        {formattedDate}
                      </span>
                    </div>
                    <div className="truncate">
                      <span className="text-muted-foreground">Verification Hash: </span>
                      <span className="font-mono text-[10px] text-foreground/70">
                        {cert.verification_hash}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/30 flex items-center justify-between">
                    <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      NAAC 5.1 Compliant
                    </span>
                    <Button
                      onClick={() => setActiveCertModal(cert)}
                      size="sm"
                      variant="ghost"
                      className="text-xs h-7 px-2 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                    >
                      View QR Proof →
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* QR Proof Modal */}
        {activeCertModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-400" />
                  <h3 className="text-sm font-bold text-foreground">
                    Scholarship Compliance Citation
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
                    {activeCertModal.student_name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {activeCertModal.scheme_name}
                  </div>
                </div>
              </div>

              <div className="bg-muted/40 rounded-lg p-3 text-xs space-y-1 font-mono break-all text-muted-foreground">
                <span className="font-semibold text-foreground text-[10px] block uppercase">
                  Cryptographic Payload:
                </span>
                {activeCertModal.qr_payload}
              </div>

              <div className="pt-2 flex gap-2">
                <Button
                  onClick={() => setActiveCertModal(null)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs h-9"
                >
                  Close Proof
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
