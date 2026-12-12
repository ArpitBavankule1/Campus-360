"use client";

import React from "react";
import { SidhAssessmentBatch } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, Calendar, UserCheck, TrendingUp } from "lucide-react";

interface SidhAssessmentBatchCardProps {
  assessments: SidhAssessmentBatch[];
}

export function SidhAssessmentBatchCard({ assessments }: SidhAssessmentBatchCardProps) {
  const statusBadge = (status: SidhAssessmentBatch["status"]) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Proctoring Live":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-base font-bold">
            Sector Skill Council (SSC) & NCVET Assessment Batches
          </CardTitle>
        </div>
        <Badge variant="outline" className="text-[11px]">
          {assessments.length} Batches
        </Badge>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {assessments.map((batch) => (
          <div
            key={batch.id}
            className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">
                    {batch.batch_code}
                  </span>
                  <Badge className="text-[10px] bg-muted text-foreground border-border">
                    {batch.qp_code}
                  </Badge>
                  <Badge className={`text-[10px] ${statusBadge(batch.status)}`}>
                    {batch.status}
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">
                  {batch.course_title}
                </h4>
                <p className="text-xs text-muted-foreground">{batch.assessing_body}</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-extrabold text-foreground">
                  {batch.status === "Scheduled" ? "Pending" : `${batch.pass_rate_pct}% Pass`}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {batch.candidates_passed}/{batch.candidates_appeared} Qualified
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground pt-1 border-t border-border/30">
              <span className="flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-indigo-400" />
                {batch.assessor_name}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                {new Date(batch.assessment_date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              {batch.avg_score_pct > 0 && (
                <span className="flex items-center gap-1 text-emerald-400 font-medium">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Avg Score: {batch.avg_score_pct}%
                </span>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
