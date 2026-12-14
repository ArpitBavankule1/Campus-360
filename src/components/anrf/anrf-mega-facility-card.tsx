"use client";

import React from "react";
import { AnrfMegaFacility } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Microscope, Activity, Calendar, Users } from "lucide-react";

interface AnrfMegaFacilityCardProps {
  facilities: AnrfMegaFacility[];
}

export function AnrfMegaFacilityCard({ facilities }: AnrfMegaFacilityCardProps) {
  const statusColor = (status: AnrfMegaFacility["status"]) => {
    switch (status) {
      case "Operational":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "High Demand":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-sky-500/15 text-sky-400 border-sky-500/30";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Microscope className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-base font-bold">
            ANRF-SATHI National Mega-Instrumentation & Shared Clusters
          </CardTitle>
        </div>
        <Badge variant="outline" className="text-[11px]">
          {facilities.length} Instruments
        </Badge>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {facilities.map((fac) => (
          <div
            key={fac.id}
            className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">
                    {fac.equipment_code}
                  </span>
                  <Badge className={`text-[10px] ${statusColor(fac.status)}`}>
                    {fac.status}
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">{fac.instrument_name}</h4>
                <p className="text-xs text-muted-foreground">
                  {fac.facility_cluster} • Custodian: {fac.custodian_faculty}
                </p>
              </div>
              <div className="text-right text-xs">
                <div className="font-bold text-emerald-400 flex items-center justify-end gap-1">
                  <Activity className="h-3.5 w-3.5" /> {fac.uptime_pct}% Uptime
                </div>
                <div className="text-muted-foreground">₹{fac.hourly_internal_fee}/hr Internal</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground pt-1 border-t border-border/30">
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-amber-400" />
                {fac.external_spoke_slots} Spoke Institute Slots/mo
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-sky-400" />
                Next Cal:{" "}
                {new Date(fac.next_calibration_date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
