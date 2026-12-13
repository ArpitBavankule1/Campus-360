"use client";

import React from "react";
import { VlabsNodalCenter } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FlaskConical,
  Award,
  ShieldCheck,
  Activity,
  Sparkles,
  PlusCircle,
  Calendar,
  CheckCircle2,
  Cpu,
} from "lucide-react";

interface VlabsNodalBannerProps {
  center: VlabsNodalCenter;
  onOpenLogSession?: () => void;
  onOpenAddExperiment?: () => void;
  onOpenPlanWorkshop?: () => void;
}

export function VlabsNodalBanner({
  center,
  onOpenLogSession,
  onOpenAddExperiment,
  onOpenPlanWorkshop,
}: VlabsNodalBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-violet-950/35 via-background to-sky-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-violet-600/15 text-violet-400 border-violet-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                MoE NMEICT • Virtual Labs Consortium (IIT & IIIT Nodal Network)
              </Badge>
              <Badge className="bg-sky-500/15 text-sky-400 border-sky-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Award className="h-3.5 w-3.5" />
                {center.nodal_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {center.center_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <FlaskConical className="h-7 w-7 text-violet-400" />
                {center.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {center.nodal_code}
                </span>
                <span>•</span>
                <span>Mentor Hub: {center.mentor_iit}</span>
                <span>•</span>
                <span className="text-sky-400 font-medium">AISHE {center.aishe_code}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-violet-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Nodal Coordinator:</span>{" "}
                  {center.coordinator_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Cpu className="h-4 w-4 text-sky-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Virtual Labs Hosted:</span>{" "}
                  {center.active_labs_count} Labs ({center.total_experiments_hosted} Experiments)
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Activity className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Remote Simulations:</span>{" "}
                  {center.total_simulation_runs.toLocaleString("en-IN")} Runs
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenLogSession}
              className="bg-violet-600 hover:bg-violet-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Log Simulation Session
            </Button>
            <Button
              onClick={onOpenAddExperiment}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <FlaskConical className="h-4 w-4 text-sky-400" />
              Register Experiment
            </Button>
            <Button
              onClick={onOpenPlanWorkshop}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Calendar className="h-4 w-4 text-emerald-400" />
              Schedule Nodal Bootcamp
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
