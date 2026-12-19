"use client";

import React, { useState } from "react";
import { MmttpFacultyTrainee, MmttpCompletionStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Search,
  CheckCircle2,
  PlusCircle,
  Hash,
} from "lucide-react";

interface MmttpFacultyTraineesCardProps {
  trainees: MmttpFacultyTrainee[];
  onEnrollTrainee?: () => void;
  onCertifyTrainee?: (traineeCode: string) => void;
}

const STATUSES: { label: string; value: MmttpCompletionStatus | "ALL" }[] = [
  { label: "All Faculty", value: "ALL" },
  { label: "CAS Certified", value: "CAS Certified" },
  { label: "Assessment Done", value: "Assessment Completed" },
  { label: "In Training", value: "In Training" },
];

export function MmttpFacultyTraineesCard({
  trainees,
  onEnrollTrainee,
  onCertifyTrainee,
}: MmttpFacultyTraineesCardProps) {
  const [selectedStatus, setSelectedStatus] = useState<MmttpCompletionStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTrainees = trainees.filter((t) => {
    const matchesStatus = selectedStatus === "ALL" || t.completion_status === selectedStatus;
    const matchesSearch =
      searchQuery.trim() === "" ||
      t.faculty_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.trainee_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.orcid_or_vidwan_id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: MmttpCompletionStatus) => {
    switch (status) {
      case "CAS Certified":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">CAS Certified</Badge>;
      case "Assessment Completed":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">Assessment Done</Badge>;
      default:
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">In Training</Badge>;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-teal-400" />
              Faculty Trainees &amp; UGC CAS Promotion Eligibility Ledger
            </CardTitle>
            <CardDescription className="text-xs">
              VIDWAN / ORCID faculty rosters tracking attendance, proctored MCQ scores &amp; capstone certification
            </CardDescription>
          </div>
          {onEnrollTrainee && (
            <Button
              onClick={onEnrollTrainee}
              size="sm"
              className="bg-teal-600 hover:bg-teal-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Enroll Faculty
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search faculty name, trainee code, department, or VIDWAN ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {STATUSES.map((st) => (
              <button
                key={st.value}
                onClick={() => setSelectedStatus(st.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedStatus === st.value
                    ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredTrainees.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No faculty trainees match your filter criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTrainees.map((t) => (
              <div
                key={t.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{t.faculty_name}</span>
                      <Badge variant="outline" className="text-[10px] border-border/60">
                        {t.designation}
                      </Badge>
                      {getStatusBadge(t.completion_status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground pt-0.5">
                      <span className="font-mono text-teal-400 font-semibold">
                        {t.trainee_code}
                      </span>
                      <span>•</span>
                      <span>{t.department}</span>
                      <span>•</span>
                      <span className="font-mono text-foreground/80">{t.orcid_or_vidwan_id}</span>
                    </div>

                    <div className="text-xs text-indigo-400 font-medium">{t.program_title}</div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="text-right text-xs">
                      <div className="font-bold text-foreground">
                        Att: {t.attendance_pct}% • MCQ: {t.mcq_assessment_score}%
                      </div>
                    </div>
                    {onCertifyTrainee && t.completion_status !== "CAS Certified" && (
                      <Button
                        onClick={() => onCertifyTrainee(t.trainee_code)}
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                        Approve CAS Credit
                      </Button>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="font-mono flex items-center gap-1">
                    <Hash className="h-2.5 w-2.5" />
                    Dossier: {t.dossier_hash}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
