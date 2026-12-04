"use client";

import React, { useState } from "react";
import { NccCadetEnrollment, NccCadetDivision } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Search,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Award,
  PlusCircle,
  Hash,
  UserCheck,
} from "lucide-react";

interface NccCadetRosterCardProps {
  cadets: NccCadetEnrollment[];
  onEnrollCadet?: () => void;
  onMarkParadeAttendance?: (regimentalNumber: string, nextAttended: number) => void;
}

const DIVISIONS: { label: string; value: NccCadetDivision | "ALL" }[] = [
  { label: "All Divisions", value: "ALL" },
  { label: "Senior Division (SD)", value: "Senior Division (SD)" },
  { label: "Senior Wing (SW)", value: "Senior Wing (SW)" },
];

export function NccCadetRosterCard({
  cadets,
  onEnrollCadet,
  onMarkParadeAttendance,
}: NccCadetRosterCardProps) {
  const [selectedDivision, setSelectedDivision] = useState<NccCadetDivision | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCadets = cadets.filter((c) => {
    const matchesDiv = selectedDivision === "ALL" || c.division === selectedDivision;
    const matchesSearch =
      searchQuery.trim() === "" ||
      c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.regimental_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.rank.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiv && matchesSearch;
  });

  const getRankBadgeColor = (rank: string) => {
    if (rank.includes("SUO") || rank.includes("UO")) {
      return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    }
    if (rank.includes("Sergeant") || rank.includes("CQMS")) {
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    }
    return "bg-blue-500/15 text-blue-400 border-blue-500/30";
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-emerald-500" />
              Regimental Cadet Nominal Roll & Rank Matrix
            </CardTitle>
            <CardDescription className="text-xs">
              DGNCC cadet enrollments with SD/SW divisions, parade attendance tracking, and B/C-Certificate eligibility
            </CardDescription>
          </div>
          {onEnrollCadet && (
            <Button
              onClick={onEnrollCadet}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Enroll Cadet
            </Button>
          )}
        </div>

        {/* Search & Division Filter */}
        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cadet name, regimental number, rank, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {DIVISIONS.map((div) => (
              <button
                key={div.value}
                onClick={() => setSelectedDivision(div.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedDivision === div.value
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {div.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredCadets.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No NCC cadets match your filter criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredCadets.map((cadet) => (
              <div
                key={cadet.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-foreground">
                        {cadet.full_name}
                      </span>
                      <Badge className={`text-[10px] font-semibold border ${getRankBadgeColor(cadet.rank)}`}>
                        {cadet.rank}
                      </Badge>
                      <Badge variant="outline" className="text-[10px] border-border/60">
                        {cadet.division}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground pt-0.5">
                      <span className="font-mono text-emerald-400 font-semibold">
                        {cadet.regimental_number}
                      </span>
                      <span>•</span>
                      <span>{cadet.department} ({cadet.academic_year})</span>
                      <span>•</span>
                      <span className="font-mono text-foreground/80">APAAR: {cadet.apaar_id}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-red-400 font-medium">
                        <Droplets className="h-3 w-3" /> {cadet.blood_group}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <div className="text-right mr-1">
                      <div className="text-xs font-bold text-foreground">
                        {cadet.parades_attended}/{cadet.parades_total} Parades ({cadet.attendance_pct}%)
                      </div>
                      <div className="flex items-center justify-end gap-1.5 mt-1">
                        {cadet.eligible_for_b_cert && (
                          <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">
                            B-Cert Eligible
                          </Badge>
                        )}
                        {cadet.eligible_for_c_cert && (
                          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">
                            C-Cert Eligible
                          </Badge>
                        )}
                      </div>
                    </div>

                    {onMarkParadeAttendance && cadet.parades_attended < cadet.parades_total && (
                      <Button
                        onClick={() =>
                          onMarkParadeAttendance(cadet.regimental_number, cadet.parades_attended + 1)
                        }
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 flex items-center gap-1"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        +1 Parade
                      </Button>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between text-[10px] text-muted-foreground">
                  <span className="font-mono flex items-center gap-1">
                    <Hash className="h-2.5 w-2.5" />
                    Dossier: {cadet.dossier_hash}
                  </span>
                  <span className="text-emerald-400 font-medium">{cadet.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
