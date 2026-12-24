"use client";

import React from "react";
import { IsroSpacetechScholar, IsroScholarStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Shield, CheckCircle2, Award } from "lucide-react";

interface Props {
  scholars: IsroSpacetechScholar[];
  onEnrollClick?: () => void;
  onEvaluateScholar?: (scholarCode: string, status: IsroScholarStatus) => void;
}

export function IsroScholarsCard({ scholars, onEnrollClick, onEvaluateScholar }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-amber-500" />
            ISRO-RESPOND &amp; IN-SPACe SpaceTech Scholars
          </CardTitle>
          <CardDescription>
            APAAR-verified CubeSat GNC, NavIC SDR &amp; propulsion fellows under ISRO S-TIC
          </CardDescription>
        </div>
        {onEnrollClick && (
          <Button size="sm" onClick={onEnrollClick} className="bg-amber-600 hover:bg-amber-700 text-white">
            <Users className="w-3.5 h-3.5 mr-1.5" />
            Enroll SpaceTech Fellow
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
                    sch.status === "Thermovac & CDR Verified"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : sch.status === "Flight Heritage Alumni"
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
              <p className="text-xs text-muted-foreground">{sch.subsystem_focus}</p>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-0.5">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-500" />
                  APAAR: <span className="font-mono">{sch.apaar_id}</span>
                </span>
                <span>Stipend: ₹{sch.monthly_stipend_inr.toLocaleString("en-IN")}/mo</span>
                <span className="text-orange-400 font-medium">
                  CDR Readiness: {sch.flight_readiness_score}%
                </span>
              </div>
            </div>

            {onEvaluateScholar && sch.status === "Active SpaceTech Fellow" && (
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEvaluateScholar(sch.scholar_code, "Thermovac & CDR Verified")}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Verify CDR
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEvaluateScholar(sch.scholar_code, "Flight Heritage Alumni")}
                >
                  <Award className="w-3.5 h-3.5 mr-1 text-indigo-400" />
                  Grant Heritage
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
