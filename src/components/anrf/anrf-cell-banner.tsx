"use client";

import React from "react";
import { AnrfInstitutionalCell } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Atom,
  Award,
  ShieldCheck,
  IndianRupee,
  Sparkles,
  PlusCircle,
  Microscope,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";

interface AnrfCellBannerProps {
  cell: AnrfInstitutionalCell;
  onOpenSubmitGrant?: () => void;
  onOpenEnrollFellow?: () => void;
  onOpenRegisterFacility?: () => void;
}

export function AnrfCellBanner({
  cell,
  onOpenSubmitGrant,
  onOpenEnrollFellow,
  onOpenRegisterFacility,
}: AnrfCellBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-amber-950/30 via-background to-rose-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-amber-600/15 text-amber-400 border-amber-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                DST & MoE • Anusandhan National Research Foundation (ANRF) & PMRF
              </Badge>
              <Badge className="bg-rose-500/15 text-rose-400 border-rose-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Award className="h-3.5 w-3.5" />
                {cell.pair_consortium_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {cell.cell_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <Atom className="h-7 w-7 text-amber-400" />
                {cell.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {cell.cell_code}
                </span>
                <span>•</span>
                <span>AISHE {cell.aishe_code}</span>
                <span>•</span>
                <span className="text-amber-400 font-medium">
                  Sanctioned Outlay: ₹{cell.sanctioned_outlay_cr} Cr
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Principal Nodal PI:</span>{" "}
                  {cell.nodal_pi_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <IndianRupee className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Active ANRF Grants:</span>{" "}
                  {cell.active_grants_count} Projects
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <GraduationCap className="h-4 w-4 text-rose-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">PMRF Cohort:</span>{" "}
                  {cell.active_pmrf_fellows} Doctoral Fellows
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenSubmitGrant}
              className="bg-amber-600 hover:bg-amber-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Register ANRF Grant
            </Button>
            <Button
              onClick={onOpenEnrollFellow}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <GraduationCap className="h-4 w-4 text-rose-400" />
              Nominate PMRF Fellow
            </Button>
            <Button
              onClick={onOpenRegisterFacility}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Microscope className="h-4 w-4 text-emerald-400" />
              Add SATHI Instrument
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
