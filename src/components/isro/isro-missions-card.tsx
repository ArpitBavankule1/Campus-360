"use client";

import React from "react";
import { IsroCubesatMission, IsroMissionGate } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Rocket, ArrowRight, CheckCircle2 } from "lucide-react";

interface Props {
  missions: IsroCubesatMission[];
  onRegisterClick?: () => void;
  onAdvanceGate?: (missionCode: string, gate: IsroMissionGate) => void;
}

export function IsroMissionsCard({ missions, onRegisterClick, onAdvanceGate }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Rocket className="w-4 h-4 text-orange-500" />
            Academic CubeSat, PSLV POEM &amp; Sounding Rocket Manifest
          </CardTitle>
          <CardDescription>
            IN-SPACe flight-readiness tracking across 3U/6U nanosatellites, POEM payloads &amp; CanSat missions
          </CardDescription>
        </div>
        {onRegisterClick && (
          <Button size="sm" onClick={onRegisterClick} className="bg-orange-600 hover:bg-orange-700 text-white">
            <Rocket className="w-3.5 h-3.5 mr-1.5" />
            Register Payload
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {missions.map((m) => (
          <div
            key={m.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-orange-500">
                  {m.mission_code}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {m.orbit_class}
                </Badge>
                <Badge
                  className={`text-[11px] ${
                    m.mission_gate === "POEM / SSLV Orbital Telemetry Active"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : m.mission_gate === "IN-SPACe Flight Clearance"
                      ? "bg-sky-500/15 text-sky-400 border-sky-500/30"
                      : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                  }`}
                >
                  {m.mission_gate}
                </Badge>
              </div>

              <div className="font-medium text-sm">{m.mission_name}</div>
              <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                <span>Payload: {m.payload_architecture}</span>
                <span>Mass: {m.dry_mass_kg} kg</span>
                <span>RF Band: {m.telemetry_band}</span>
                <span>Lead: {m.lead_engineer}</span>
              </div>
            </div>

            {onAdvanceGate && m.mission_gate !== "POEM / SSLV Orbital Telemetry Active" && (
              <div className="flex items-center gap-2 shrink-0">
                {m.mission_gate !== "IN-SPACe Flight Clearance" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      onAdvanceGate(m.mission_code, "IN-SPACe Flight Clearance")
                    }
                  >
                    <ArrowRight className="w-3.5 h-3.5 mr-1" />
                    Clear Flight
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    onAdvanceGate(m.mission_code, "POEM / SSLV Orbital Telemetry Active")
                  }
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Orbital Lock
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
