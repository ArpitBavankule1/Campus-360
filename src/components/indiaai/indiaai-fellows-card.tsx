"use client";

import React from "react";
import { IndiaAiFellowScholar, IndiaAiFellowStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, GraduationCap, Award, CheckCircle2, Shield } from "lucide-react";

interface Props {
  fellows: IndiaAiFellowScholar[];
  onEnrollClick?: () => void;
  onEvaluateFellow?: (fellowCode: string, status: IndiaAiFellowStatus) => void;
}

export function IndiaAiFellowsCard({
  fellows,
  onEnrollClick,
  onEvaluateFellow,
}: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-amber-500" />
            INDIAai &amp; YUVAi National Fellowship Scholars
          </CardTitle>
          <CardDescription>
            APAAR-verified UG, PG, and Ph.D. research fellows funded under MeitY INDIAai Mission
          </CardDescription>
        </div>
        {onEnrollClick && (
          <Button size="sm" onClick={onEnrollClick} className="bg-amber-600 hover:bg-amber-700 text-white">
            <Users className="w-3.5 h-3.5 mr-1.5" />
            Nominate AI Fellow
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {fellows.map((fellow) => (
          <div
            key={fellow.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-amber-500">
                  {fellow.fellow_code}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {fellow.fellowship_track}
                </Badge>
                <Badge
                  className={`text-[11px] ${
                    fellow.status === "Model Evaluated"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : fellow.status === "Graduated Fellow"
                      ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30"
                      : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                  }`}
                >
                  {fellow.status}
                </Badge>
              </div>

              <div className="font-medium text-sm">
                {fellow.scholar_name}{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  ({fellow.department})
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{fellow.research_problem_statement}</p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-0.5">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-500" />
                  APAAR: <span className="font-mono">{fellow.apaar_id}</span>
                </span>
                <span>Stipend: ₹{fellow.monthly_fellowship_inr.toLocaleString("en-IN")}/mo</span>
                <span className="text-cyan-400 font-medium">
                  Eval Benchmark: {fellow.benchmark_score}%
                </span>
                <span className="font-mono truncate max-w-[180px]">Hash: {fellow.dossier_hash}</span>
              </div>
            </div>

            {onEvaluateFellow && fellow.status === "Active Fellowship" && (
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEvaluateFellow(fellow.fellow_code, "Model Evaluated")}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Verify Eval
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEvaluateFellow(fellow.fellow_code, "Graduated Fellow")}
                >
                  <Award className="w-3.5 h-3.5 mr-1 text-indigo-400" />
                  Graduate
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
