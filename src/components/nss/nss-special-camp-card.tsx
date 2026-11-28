"use client";

import React, { useState } from "react";
import { NssSpecialCamp, NssCampStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  CheckCircle2,
  Clock,
  Sparkles,
  Users,
  Building,
  PlusCircle,
  FileCheck,
  Flame,
} from "lucide-react";

interface NssSpecialCampCardProps {
  camps: NssSpecialCamp[];
  onPlanCamp?: () => void;
  onSelectCamp?: (camp: NssSpecialCamp) => void;
}

export function NssSpecialCampCard({
  camps,
  onPlanCamp,
  onSelectCamp,
}: NssSpecialCampCardProps) {
  const getStatusBadge = (status: NssCampStatus) => {
    switch (status) {
      case "Successfully Completed":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Camp in Progress":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
    }
  };

  return (
    <Card className="border-border/60">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" />
              NSS 7-Day Special Annual Residential Camps
            </CardTitle>
            <CardDescription className="text-sm">
              Flagship residential community immersion camps in adopted villages awarding 120 hours of service credit
            </CardDescription>
          </div>
          {onPlanCamp && (
            <Button
              onClick={onPlanCamp}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Plan Special Camp
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {camps.map((camp) => (
            <div
              key={camp.id || camp.camp_code}
              className="p-5 rounded-xl border border-border/50 bg-background/50 hover:bg-muted/30 transition-all flex flex-col justify-between space-y-4"
              onClick={() => onSelectCamp && onSelectCamp(camp)}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`${getStatusBadge(camp.status)} text-xs px-2.5 py-0.5 font-medium`}
                  >
                    {camp.status}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {camp.camp_code}
                  </span>
                </div>

                <h4 className="font-semibold text-lg text-foreground mt-2">
                  {camp.camp_title}
                </h4>

                <div className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5 text-foreground font-medium">
                    <MapPin className="h-3.5 w-3.5 text-red-500 shrink-0" />
                    Adopted Village: {camp.adopted_village}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    Theme: {camp.camp_theme}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                    Dates: {new Date(camp.start_date).toLocaleDateString()} to{" "}
                    {new Date(camp.end_date).toLocaleDateString()} ({camp.duration_days} Days)
                  </p>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border/30 text-xs">
                  <span className="font-semibold text-foreground">Community Asset Created:</span>{" "}
                  <span className="text-muted-foreground">{camp.community_asset_created}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-border/40 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  <span>{camp.total_volunteers} Residential Volunteers</span>
                </div>
                <div className="font-mono text-muted-foreground">
                  Grant: ₹{camp.sanctioned_budget.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>

        {camps.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            No special camps scheduled yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
