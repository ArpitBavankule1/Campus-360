"use client";

import React from "react";
import { NqmQuantumScholar, NqmScholarStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Shield, CheckCircle2, Award } from "lucide-react";

interface Props {
  scholars: NqmQuantumScholar[];
  onEnrollClick?: () => void;
  onEvaluateScholar?: (scholarCode: string, status: NqmScholarStatus) => void;
}

export function NqmScholarsCard({ scholars, onEnrollClick, onEvaluateScholar }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-amber-500" />
            NQM Post-Doctoral, Ph.D. &amp; Quantum M.Tech Scholars
          </CardTitle>
          <CardDescription>
            APAAR-verified fellows researching fault-tolerant quantum computing and QKD cryptography
          </CardDescription>
        </div>
        {onEnrollClick && (
          <Button size="sm" onClick={onEnrollClick} className="bg-amber-600 hover:bg-amber-700 text-white">
            <Users className="w-3.5 h-3.5 mr-1.5" />
            Nominate NQM Fellow
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {scholars.map((sch) => (
          <div
            key={sch.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-amber-500">
                  {sch.scholar_code}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {sch.scholar_track}
                </Badge>
                <Badge
                  className={`text-[11px] ${
                    sch.status === "Circuit Fidelity Verified"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : sch.status === "Graduated NQM Fellow"
                      ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30"
                      : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                  }`}
                >
                  {sch.status}
                </Badge>
              </div>

              <div className="font-medium text-sm">
                {sch.scholar_name}{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  ({sch.department})
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{sch.research_topic}</p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-0.5">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-500" />
                  APAAR: <span className="font-mono">{sch.apaar_id}</span>
                </span>
                <span>Stipend: ₹{sch.monthly_stipend_inr.toLocaleString("en-IN")}/mo</span>
                <span className="text-violet-400 font-medium">
                  Gate Fidelity: {sch.benchmark_fidelity_score}%
                </span>
              </div>
            </div>

            {onEvaluateScholar && sch.status === "Active NQM Fellow" && (
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEvaluateScholar(sch.scholar_code, "Circuit Fidelity Verified")}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Verify Fidelity
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEvaluateScholar(sch.scholar_code, "Graduated NQM Fellow")}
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
