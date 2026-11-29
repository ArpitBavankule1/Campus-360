"use client";

import React, { useState } from "react";
import { NspStudentApplication, NspVerificationStage } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FileText,
  Search,
  CheckCircle2,
  AlertCircle,
  ScanFace,
  Building,
  GraduationCap,
  ShieldCheck,
  ChevronRight,
  UserCheck,
  Landmark,
  Hash,
} from "lucide-react";

interface NspApplicationDossierCardProps {
  applications: NspStudentApplication[];
  onAdvanceStage?: (applicationId: string, nextStage: NspVerificationStage) => void;
  onViewDetails?: (application: NspStudentApplication) => void;
}

const STAGES: { label: string; value: NspVerificationStage | "ALL" }[] = [
  { label: "All Applications", value: "ALL" },
  { label: "Submitted", value: "Application Submitted" },
  { label: "College Verified", value: "College Level Verified" },
  { label: "State Approved", value: "State Nodal Approved" },
  { label: "Ministry Sanctioned", value: "Ministry Sanctioned" },
  { label: "DBT Disbursed", value: "PFMS DBT Disbursed" },
];

export function NspApplicationDossierCard({
  applications,
  onAdvanceStage,
  onViewDetails,
}: NspApplicationDossierCardProps) {
  const [selectedStage, setSelectedStage] = useState<NspVerificationStage | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApplications = applications.filter((app) => {
    const matchesStage =
      selectedStage === "ALL" || app.verification_stage === selectedStage;
    const matchesSearch =
      searchQuery.trim() === "" ||
      app.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.application_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.roll_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.scheme_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStage && matchesSearch;
  });

  const getStageBadge = (stage: NspVerificationStage) => {
    switch (stage) {
      case "PFMS DBT Disbursed":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px] font-medium">DBT Disbursed</Badge>;
      case "Ministry Sanctioned":
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px] font-medium">Ministry Sanctioned</Badge>;
      case "State Nodal Approved":
        return <Badge className="bg-purple-500/15 text-purple-400 border-purple-500/30 text-[10px] font-medium">State Approved</Badge>;
      case "College Level Verified":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px] font-medium">College Verified</Badge>;
      default:
        return <Badge className="bg-zinc-500/15 text-zinc-400 border-zinc-500/30 text-[10px] font-medium">Submitted</Badge>;
    }
  };

  const getNextStage = (currentStage: NspVerificationStage): NspVerificationStage | null => {
    switch (currentStage) {
      case "Application Submitted":
        return "College Level Verified";
      case "College Level Verified":
        return "State Nodal Approved";
      case "State Nodal Approved":
        return "Ministry Sanctioned";
      case "Ministry Sanctioned":
        return "PFMS DBT Disbursed";
      default:
        return null;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              NSP 2.0 Student Application Dossiers
            </CardTitle>
            <CardDescription className="text-xs">
              Direct verification pipeline with FaceRD Biometrics, APAAR integration, and PFMS tracking
            </CardDescription>
          </div>
          <div className="text-xs text-muted-foreground font-mono">
            {filteredApplications.length} of {applications.length} Records
          </div>
        </div>

        {/* Search & Stage Filters */}
        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search scholar name, roll number, application ID, or scheme..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {STAGES.map((s) => (
              <button
                key={s.value}
                onClick={() => setSelectedStage(s.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedStage === s.value
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredApplications.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No scholar applications match the specified criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredApplications.map((app) => {
              const nextStage = getNextStage(app.verification_stage);
              const formattedIncome = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(app.parental_annual_income);

              return (
                <div
                  key={app.id}
                  className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-foreground">
                          {app.student_name}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                          {app.roll_number}
                        </span>
                        <span className="text-xs text-muted-foreground">• {app.department}</span>
                        <span className="text-xs text-muted-foreground">• {app.academic_year}</span>
                      </div>

                      <div className="text-xs text-blue-400 font-medium">
                        {app.scheme_name}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground pt-0.5">
                        <span className="font-mono text-foreground/80">ID: {app.application_id}</span>
                        <span>•</span>
                        <span className="font-mono text-foreground/80">APAAR: {app.apaar_id}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Landmark className="h-3 w-3 text-muted-foreground" />
                          {app.aadhaar_seeded_bank_name}
                        </span>
                        <span>•</span>
                        <span>Income: {formattedIncome}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 shrink-0">
                      <div className="flex items-center gap-2">
                        {app.biometric_facerd_verified ? (
                          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px] flex items-center gap-1">
                            <ScanFace className="h-3 w-3" /> FaceRD Verified
                          </Badge>
                        ) : (
                          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px] flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> Biometrics Pending
                          </Badge>
                        )}
                        {getStageBadge(app.verification_stage)}
                      </div>

                      {nextStage && (
                        <Button
                          onClick={() => onAdvanceStage?.(app.application_id, nextStage)}
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          Advance to {nextStage.split(" ")[0]}
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between text-[10px] text-muted-foreground">
                    <span className="font-mono flex items-center gap-1">
                      <Hash className="h-2.5 w-2.5 text-muted-foreground" />
                      Dossier Hash: {app.dossier_hash}
                    </span>
                    <span>
                      Registered: {app.created_at ? new Date(app.created_at).toLocaleDateString("en-IN") : "Recent"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
