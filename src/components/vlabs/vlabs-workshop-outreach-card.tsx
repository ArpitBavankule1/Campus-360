"use client";

import React from "react";
import { VlabsWorkshop } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Star, MapPin } from "lucide-react";

interface VlabsWorkshopOutreachCardProps {
  workshops: VlabsWorkshop[];
}

export function VlabsWorkshopOutreachCard({ workshops }: VlabsWorkshopOutreachCardProps) {
  const statusColor = (status: VlabsWorkshop["status"]) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Live Bootcamp":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-sky-500/15 text-sky-400 border-sky-500/30";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-base font-bold">
            IIT Nodal Outreach Workshops & Hands-On Bootcamps
          </CardTitle>
        </div>
        <Badge variant="outline" className="text-[11px]">
          {workshops.length} Bootcamps
        </Badge>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {workshops.map((wrk) => (
          <div
            key={wrk.id}
            className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">
                    {wrk.workshop_code}
                  </span>
                  <Badge className={`text-[10px] ${statusColor(wrk.status)}`}>
                    {wrk.status}
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">{wrk.workshop_title}</h4>
                <p className="text-xs text-muted-foreground">{wrk.mentor_iit_team}</p>
              </div>
              <div className="text-right text-xs">
                <div className="font-bold text-foreground flex items-center justify-end gap-1">
                  <Users className="h-3.5 w-3.5 text-sky-400" />
                  {wrk.participants_count} Scholars
                </div>
                <div className="text-muted-foreground">{wrk.experiments_covered} Labs Covered</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground pt-1 border-t border-border/30">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-violet-400" /> {wrk.venue_mode}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-sky-400" />
                {new Date(wrk.workshop_date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1 text-amber-400 font-semibold">
                <Star className="h-3.5 w-3.5" /> {wrk.satisfaction_score}/5.0
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
