"use client";

import React from "react";
import { NccNationalCamp } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tent,
  Calendar,
  MapPin,
  Users,
  Award,
  PlusCircle,
  IndianRupee,
} from "lucide-react";

interface NccNationalCampCardProps {
  camps: NccNationalCamp[];
  onPlanCamp?: () => void;
}

export function NccNationalCampCard({
  camps,
  onPlanCamp,
}: NccNationalCampCardProps) {
  const getStatusBadge = (status: NccNationalCamp["status"]) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">Completed</Badge>;
      case "Ongoing":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">Ongoing</Badge>;
      default:
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">Scheduled</Badge>;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Tent className="h-5 w-5 text-blue-500" />
              National Camps & Republic Day Contingent (ATC / TSC / RDC)
            </CardTitle>
            <CardDescription className="text-xs">
              Directorate camp nominations, messing grants, Kartavya Path RDC contingents & medal standings
            </CardDescription>
          </div>
          {onPlanCamp && (
            <Button
              onClick={onPlanCamp}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Nominate Camp
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {camps.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No NCC training camps scheduled yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {camps.map((camp) => {
              const formattedGrant = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(camp.sanctioned_messing_grant);

              return (
                <div
                  key={camp.id}
                  className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        {camp.camp_code}
                      </span>
                      {getStatusBadge(camp.status)}
                    </div>

                    <h4 className="text-sm font-semibold text-foreground">{camp.camp_title}</h4>
                    <p className="text-[11px] text-amber-400 font-medium">{camp.camp_type}</p>

                    <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground/70 shrink-0" />
                      <span>{camp.location}</span>
                    </div>

                    {camp.medal_tally_notes && (
                      <div className="bg-amber-500/10 border border-amber-500/20 rounded p-2 text-[11px] text-amber-300 flex items-start gap-1.5">
                        <Award className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        <span>{camp.medal_tally_notes}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-border/30 space-y-1.5 text-[11px] text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3 text-blue-400" />
                        {camp.cadets_nominated} Cadets ({camp.duration_days} Days)
                      </span>
                      <span className="font-semibold text-emerald-400 flex items-center">
                        <IndianRupee className="h-3 w-3" />
                        {formattedGrant.replace("₹", "")} Grant
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      {new Date(camp.start_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                      {" – "}
                      {new Date(camp.end_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
