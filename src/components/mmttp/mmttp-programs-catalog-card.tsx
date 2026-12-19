"use client";

import React, { useState } from "react";
import { MmttpNepProgram, MmttpTrackCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Search,
  Calendar,
  Clock,
  Users,
  PlusCircle,
} from "lucide-react";

interface MmttpProgramsCatalogCardProps {
  programs: MmttpNepProgram[];
  onCreateProgram?: () => void;
}

const TRACKS: { label: string; value: MmttpTrackCategory | "ALL" }[] = [
  { label: "All Tracks", value: "ALL" },
  { label: "NEP Orientation", value: "NEP 2020 Orientation & Sensitization" },
  { label: "Guru-Dakshta FIP", value: "Guru-Dakshta Faculty Induction (FIP)" },
  { label: "Refresher (2-Week)", value: "Subject Refresher Course (2-Week)" },
  { label: "Future Leadership", value: "Nurturing Future Leadership Program" },
];

export function MmttpProgramsCatalogCard({
  programs,
  onCreateProgram,
}: MmttpProgramsCatalogCardProps) {
  const [selectedTrack, setSelectedTrack] = useState<MmttpTrackCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPrograms = programs.filter((p) => {
    const matchesTrack = selectedTrack === "ALL" || p.track_category === selectedTrack;
    const matchesSearch =
      searchQuery.trim() === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.program_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.theme_pillar.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTrack && matchesSearch;
  });

  const getStatusBadge = (status: MmttpNepProgram["program_status"]) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">Completed</Badge>;
      case "Ongoing Batch":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">Ongoing</Badge>;
      default:
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">Admissions Open</Badge>;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-indigo-400" />
              UGC-MMTTP Faculty Development, FIP &amp; NEP Orientation Cohorts
            </CardTitle>
            <CardDescription className="text-xs">
              CAS promotion-eligible Guru-Dakshta Induction, Refresher Courses, and NEP Leadership schedules
            </CardDescription>
          </div>
          {onCreateProgram && (
            <Button
              onClick={onCreateProgram}
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Launch Cohort
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cohort title, code, or NEP theme pillar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {TRACKS.map((tr) => (
              <button
                key={tr.value}
                onClick={() => setSelectedTrack(tr.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedTrack === tr.value
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredPrograms.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No MMTTP programmes match your filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPrograms.map((prog) => (
              <div
                key={prog.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                        {prog.program_code}
                      </span>
                      {getStatusBadge(prog.program_status)}
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{prog.title}</h4>
                    <p className="text-[11px] text-teal-400 font-medium">{prog.theme_pillar}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    {prog.duration_days} Days ({prog.cas_credits} CAS Credits)
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-blue-400" />
                    {prog.enrolled_count}/{prog.max_seats} Seats
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                    {new Date(prog.start_date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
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
