"use client";

import React, { useState } from "react";
import { NdliCertificateIssuance, NdliCertificateType } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Award,
  Search,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  Calendar,
  Sparkles,
  Download,
  PlusCircle,
  Copy,
  Check,
} from "lucide-react";

interface NdliCertificateCardProps {
  certificates: NdliCertificateIssuance[];
  onIssueNew?: () => void;
}

export function NdliCertificateCard({ certificates, onIssueNew }: NdliCertificateCardProps) {
  const [search, setSearch] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<NdliCertificateIssuance | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getCertTypeBadge = (type: NdliCertificateType) => {
    switch (type) {
      case "National Reading Champion":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Knowledge Master Quiz":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "NDLI Club Executive Citation":
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
      case "Book Review Distinction":
        return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
      default:
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
    }
  };

  const filteredCerts = certificates.filter((c) => {
    return (
      c.recipient_name.toLowerCase().includes(search.toLowerCase()) ||
      c.ndli_user_id.toLowerCase().includes(search.toLowerCase()) ||
      c.certificate_code.toLowerCase().includes(search.toLowerCase()) ||
      c.event_title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-emerald-400" />
              <span>Verifiable NDLI Club Credentials & Citations</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              Cryptographically signed e-certificates with tamper-proof QR verification tokens for NAAC/NIRF accreditation
            </CardDescription>
          </div>
          {onIssueNew && (
            <Button
              onClick={onIssueNew}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Issue Credential
            </Button>
          )}
        </div>

        <div className="relative pt-3">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by recipient, certificate code, or event title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-xs bg-background/60"
          />
        </div>
      </CardHeader>

      <CardContent>
        {filteredCerts.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border/70 rounded-lg">
            <Award className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-sm font-medium text-muted-foreground">No NDLI certificates found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredCerts.map((c) => (
              <div
                key={c.id}
                className="rounded-lg border border-border/60 bg-background/50 hover:border-emerald-500/40 transition-colors p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <Badge className={`${getCertTypeBadge(c.certificate_type)} text-[10px] font-semibold px-2 py-0.5`}>
                      {c.certificate_type}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] border-emerald-500/30 text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </Badge>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-foreground leading-snug line-clamp-1">
                      {c.recipient_name}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {c.event_title}
                    </p>
                  </div>

                  <div className="rounded bg-muted/40 p-2 space-y-1 text-[11px] font-mono border border-border/30">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>NDLI ID:</span>
                      <span className="font-semibold text-foreground">{c.ndli_user_id}</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Cert Ref:</span>
                      <span className="text-emerald-400 font-semibold">{c.certificate_code}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Calendar className="h-3 w-3 text-teal-400" />
                    <span>Issued {new Date(c.issued_on).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCopy(c.certificate_code)}
                    className="h-7 text-xs text-muted-foreground hover:text-foreground px-2"
                  >
                    {copiedCode === c.certificate_code ? (
                      <Check className="h-3 w-3 text-emerald-400 mr-1" />
                    ) : (
                      <Copy className="h-3 w-3 mr-1" />
                    )}
                    <span>{copiedCode === c.certificate_code ? "Copied" : "Copy Token"}</span>
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedCert(c)}
                    className="h-7 text-xs border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 flex items-center gap-1"
                  >
                    <QrCode className="h-3 w-3" />
                    <span>Verify QR</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* QR Verification Modal */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-emerald-400" />
                  <h3 className="text-base font-bold text-foreground">NDLI Certificate Verification</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedCert(null)}
                  className="h-7 w-7 p-0"
                >
                  ✕
                </Button>
              </div>

              <div className="space-y-3 text-center">
                <div className="mx-auto w-32 h-32 rounded-lg border-2 border-dashed border-emerald-500/50 bg-emerald-950/20 flex flex-col items-center justify-center p-2">
                  <QrCode className="h-16 w-16 text-emerald-400" />
                  <span className="text-[10px] font-mono text-emerald-300 mt-1">CRYPTOGRAPHIC QR</span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-foreground">{selectedCert.recipient_name}</h4>
                  <Badge className="mt-1 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs">
                    {selectedCert.certificate_type}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{selectedCert.event_title}</p>
                </div>

                <div className="rounded-lg bg-muted/50 p-3 text-left font-mono text-xs space-y-1.5 border border-border/40">
                  <div className="text-[11px] text-muted-foreground">Token Code:</div>
                  <div className="font-semibold text-emerald-400">{selectedCert.certificate_code}</div>
                  <div className="text-[11px] text-muted-foreground pt-1">Verification Hash:</div>
                  <div className="text-[11px] text-foreground/80 break-all">{selectedCert.verification_hash}</div>
                  <div className="text-[11px] text-muted-foreground pt-1">QR Payload:</div>
                  <div className="text-[10px] text-muted-foreground break-all">{selectedCert.qr_payload}</div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  onClick={() => setSelectedCert(null)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white w-full"
                >
                  Close Verification
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
