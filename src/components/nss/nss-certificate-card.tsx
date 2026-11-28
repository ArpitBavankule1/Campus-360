"use client";

import React, { useState } from "react";
import { NssCertificateIssuance, NssCertificateType } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Award,
  Search,
  ShieldCheck,
  QrCode,
  Sparkles,
  CheckCircle2,
  Clock,
  ExternalLink,
  PlusCircle,
} from "lucide-react";

interface NssCertificateCardProps {
  certificates: NssCertificateIssuance[];
  onIssueCertificate?: () => void;
  onVerifyQr?: (cert: NssCertificateIssuance) => void;
}

export function NssCertificateCard({
  certificates,
  onIssueCertificate,
  onVerifyQr,
}: NssCertificateCardProps) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");

  const filtered = certificates.filter((c) => {
    const matchesSearch =
      c.volunteer_name.toLowerCase().includes(search.toLowerCase()) ||
      c.volunteer_code.toLowerCase().includes(search.toLowerCase()) ||
      c.certificate_code.toLowerCase().includes(search.toLowerCase()) ||
      c.apaar_id.toLowerCase().includes(search.toLowerCase());

    const matchesType = selectedType === "All" || c.certificate_type === selectedType;

    return matchesSearch && matchesType;
  });

  const getTypeBadge = (type: NssCertificateType) => {
    switch (type) {
      case "240 Hours Merit Service Certificate":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Best NSS Volunteer Award":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Republic Day Parade Camp Citation":
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
      case "Blood Donor Savior Medal":
        return "bg-red-500/15 text-red-400 border-red-500/30";
      default:
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
    }
  };

  return (
    <Card className="border-border/60">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              NSS Verifiable Certificates & Honors Registry
            </CardTitle>
            <CardDescription className="text-sm">
              Official University & Ministry of Youth Affairs 240-Hour Merit Citations with SHA-256 verification
            </CardDescription>
          </div>
          {onIssueCertificate && (
            <Button
              onClick={onIssueCertificate}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Issue Certificate
            </Button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by volunteer name, code, or APAAR ID..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="h-10 px-3 rounded-md border border-input bg-background text-sm"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All">All Certificate Types</option>
            <option value="240 Hours Merit Service Certificate">240 Hours Merit Service</option>
            <option value="Special Camp Completion Certificate">Special Camp Completion</option>
            <option value="Best NSS Volunteer Award">Best Volunteer Award</option>
            <option value="Republic Day Parade Camp Citation">Republic Day Parade Citation</option>
            <option value="Blood Donor Savior Medal">Blood Donor Savior Medal</option>
          </select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cert) => (
            <div
              key={cert.id || cert.certificate_code}
              className="p-5 rounded-xl border border-border/50 bg-background/50 hover:bg-muted/30 transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`${getTypeBadge(cert.certificate_type)} text-xs px-2.5 py-0.5 font-medium`}
                  >
                    {cert.certificate_type}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {cert.certificate_code}
                  </span>
                </div>

                <h4 className="font-semibold text-base text-foreground mt-2">
                  {cert.volunteer_name}
                </h4>
                <p className="text-xs text-muted-foreground font-mono">
                  {cert.volunteer_code} • APAAR: {cert.apaar_id}
                </p>

                <div className="mt-3 p-2.5 rounded bg-muted/40 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hours Certified:</span>
                    <span className="font-bold text-foreground">{cert.total_hours_certified} hrs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Issue Date:</span>
                    <span>{new Date(cert.issue_date).toLocaleDateString()}</span>
                  </div>
                  <div className="truncate text-[10px] text-muted-foreground font-mono pt-1">
                    Hash: {cert.verification_hash}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px]"
                >
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {cert.status}
                </Badge>

                {onVerifyQr && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs px-2 text-foreground"
                    onClick={() => onVerifyQr(cert)}
                  >
                    <QrCode className="w-3 h-3 mr-1 text-primary" />
                    Verify QR
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            No certificates found matching your query.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
