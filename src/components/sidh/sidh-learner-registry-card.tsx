"use client";

import React, { useState } from "react";
import { SidhLearnerEnrollment } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Users, Search, CheckCircle2, ShieldCheck } from "lucide-react";

interface SidhLearnerRegistryCardProps {
  learners: SidhLearnerEnrollment[];
}

export function SidhLearnerRegistryCard({ learners }: SidhLearnerRegistryCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = learners.filter((l) => {
    const matchesSearch =
      l.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.sidh_learner_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.apaar_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.qp_code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const badgeStyle = (status: SidhLearnerEnrollment["status"]) => {
    switch (status) {
      case "NSQF Certified":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Assessment Ready":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "OJT Placement":
        return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
      default:
        return "bg-indigo-500/15 text-indigo-400 border-indigo-500/30";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-cyan-400" />
          <CardTitle className="text-base font-bold">
            SIDH Learner Registry & APAAR Skill Credit Sync
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-52">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Name, SIDH ID or APAAR..."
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
            <option value="In Training">In Training</option>
            <option value="OJT Placement">OJT Placement</option>
            <option value="Assessment Ready">Assessment Ready</option>
            <option value="NSQF Certified">NSQF Certified</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No SIDH learner records found.
          </p>
        ) : (
          filtered.map((learner) => (
            <div
              key={learner.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-cyan-400">
                      {learner.sidh_learner_id}
                    </span>
                    <Badge className={`text-[10px] ${badgeStyle(learner.status)}`}>
                      {learner.status}
                    </Badge>
                    {learner.ekyc_verified && (
                      <Badge className="text-[10px] bg-emerald-500/10 text-emerald-400 border-emerald-500/25 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Aadhaar e-KYC
                      </Badge>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1">
                    {learner.full_name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {learner.department} • {learner.academic_year} • APAAR:{" "}
                    <span className="font-mono text-foreground/80">{learner.apaar_id}</span>
                  </p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-foreground">
                    {learner.completion_pct}% Training
                  </div>
                  <div className="text-muted-foreground">
                    {learner.hours_completed} / {learner.hours_required} hrs
                  </div>
                </div>
              </div>

              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                  style={{ width: `${Math.min(learner.completion_pct, 100)}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground pt-0.5">
                <span>
                  Track: <span className="text-foreground font-medium">{learner.qp_code}</span> ({learner.nsqf_level})
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-indigo-400">
                  <ShieldCheck className="h-3 w-3" />
                  ABC Banked: {learner.abc_credits_earned} Credits
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
