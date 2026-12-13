"use client";

import React, { useState } from "react";
import { VlabsStudentSession } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Terminal, Search, ShieldCheck } from "lucide-react";

interface VlabsSessionDossierCardProps {
  sessions: VlabsStudentSession[];
}

export function VlabsSessionDossierCard({ sessions }: VlabsSessionDossierCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = sessions.filter((s) => {
    const matchesSearch =
      s.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.session_token.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.apaar_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.experiment_code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const badgeClass = (status: VlabsStudentSession["status"]) => {
    switch (status) {
      case "Mastery Certified":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Faculty Verified":
        return "bg-sky-500/15 text-sky-400 border-sky-500/30";
      case "Report Submitted":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-violet-500/15 text-violet-400 border-violet-500/30";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-sky-400" />
          <CardTitle className="text-base font-bold">
            Remote Simulation Sessions & Pre/Post-Lab Viva Dossiers
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-48">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Student, token or exp..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-8 text-xs rounded-md border border-border bg-background px-2 text-foreground"
          >
            <option value="ALL">All Status</option>
            <option value="In Simulation">In Simulation</option>
            <option value="Report Submitted">Report Submitted</option>
            <option value="Faculty Verified">Faculty Verified</option>
            <option value="Mastery Certified">Mastery Certified</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No simulation sessions match the current filter.
          </p>
        ) : (
          filtered.map((ses) => (
            <div
              key={ses.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-sky-400">
                      {ses.session_token}
                    </span>
                    <Badge className={`text-[10px] ${badgeClass(ses.status)}`}>
                      {ses.status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1">{ses.student_name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {ses.department} • {ses.academic_year} • APAAR:{" "}
                    <span className="font-mono text-foreground/80">{ses.apaar_id}</span>
                  </p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-foreground">
                    Pre-Lab {ses.pre_lab_score}% • Viva{" "}
                    {ses.post_lab_viva_score > 0 ? `${ses.post_lab_viva_score}%` : "Pending"}
                  </div>
                  <div className="text-muted-foreground">
                    {ses.experiment_code} • {ses.duration_minutes} min
                  </div>
                </div>
              </div>

              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-sky-400 rounded-full"
                  style={{ width: `${Math.min(ses.simulation_progress_pct, 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="truncate max-w-xs">{ses.experiment_title}</span>
                <span className="flex items-center gap-1 font-mono text-emerald-400">
                  <ShieldCheck className="h-3 w-3" /> {ses.simulation_progress_pct}% Sim
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
