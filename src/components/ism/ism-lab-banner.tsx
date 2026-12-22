"use client";

import React from "react";
import { IsmC2sLabProfile } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Server, Sparkles, ShieldCheck, CheckCircle2, Layers } from "lucide-react";

interface Props {
  lab: IsmC2sLabProfile;
  edaUtilizationPct: number;
  totalSiliconDieAreaMm2: number;
}

export function IsmLabBanner({ lab, edaUtilizationPct, totalSiliconDieAreaMm2 }: Props) {
  return (
    <Card className="border-emerald-500/30 bg-gradient-to-br from-slate-950 via-emerald-950/35 to-teal-950/40 shadow-lg overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 px-2.5 py-0.5 text-xs font-semibold">
                <Cpu className="w-3.5 h-3.5 mr-1.5 inline" />
                MeitY India Semiconductor Mission (ISM) &amp; Chips-to-Startup (C2S)
              </Badge>
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 px-2.5 py-0.5 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                {lab.lab_status}
              </Badge>
              <Badge variant="outline" className="border-teal-400/40 text-teal-300 text-xs">
                Lab ID: {lab.lab_code}
              </Badge>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {lab.college_name} — {lab.lab_category}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Mentor Hub:{" "}
                <span className="font-semibold text-emerald-300">{lab.mentor_hub_institution}</span>
                {" · "}AISHE: <span className="font-mono text-slate-200">{lab.aishe_code}</span>
                {" · "}Chief Investigator: <span className="text-slate-200">{lab.chief_investigator_name}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="rounded-xl bg-slate-900/75 border border-emerald-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Server className="w-3.5 h-3.5 text-emerald-400" />
                ChipIN EDA Seats
              </div>
              <div className="text-lg font-bold text-emerald-300 mt-1">{edaUtilizationPct}%</div>
              <div className="text-[11px] text-slate-400">
                {lab.eda_seats_active} / {lab.eda_seats_total} active licenses
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-cyan-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                MPW Silicon Area
              </div>
              <div className="text-lg font-bold text-cyan-300 mt-1">{totalSiliconDieAreaMm2} mm²</div>
              <div className="text-[11px] text-slate-400">₹{lab.sanctioned_grant_lakh}L C2S Grant</div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-amber-500/25 p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                NAAC VLSI Score
              </div>
              <div className="text-lg font-bold text-amber-300 mt-1">
                {lab.naac_research_score}/100
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Criterion 3 Verified
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
