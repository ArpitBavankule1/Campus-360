"use client";

import React from "react";
import { IsroInspaceCell } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rocket, Satellite, Sparkles, ShieldCheck, CheckCircle2, Radio } from "lucide-react";

interface Props {
  cell: IsroInspaceCell;
  avgNavicSnrDbhz: number;
  totalPayloadMassKg: number;
}

export function IsroCellBanner({ cell, avgNavicSnrDbhz, totalPayloadMassKg }: Props) {
  return (
    <Card className="border-orange-500/30 bg-gradient-to-br from-slate-950 via-orange-950/30 to-sky-950/40 shadow-lg overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/40 px-2.5 py-0.5 text-xs font-semibold">
                <Rocket className="w-3.5 h-3.5 mr-1.5 inline" />
                ISRO-RESPOND &amp; IN-SPACe Academic SpaceTech Gateway
              </Badge>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 px-2.5 py-0.5 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                {cell.cell_status}
              </Badge>
              <Badge variant="outline" className="border-sky-400/40 text-sky-300 text-xs">
                Auth ID: {cell.inspace_auth_id}
              </Badge>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {cell.college_name} — {cell.cell_tier}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                ISRO Centers:{" "}
                <span className="font-semibold text-orange-300">{cell.nodal_isro_center}</span>
                {" · "}AISHE: <span className="font-mono text-slate-200">{cell.aishe_code}</span>
                {" · "}PI: <span className="text-slate-200">{cell.principal_investigator_name}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="rounded-xl bg-slate-900/75 border border-orange-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Satellite className="w-3.5 h-3.5 text-orange-400" />
                Payload Manifest
              </div>
              <div className="text-lg font-bold text-orange-300 mt-1">
                {totalPayloadMassKg} kg
              </div>
              <div className="text-[11px] text-slate-400">
                ₹{cell.respond_grant_lakh}L RESPOND Grant
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-sky-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Radio className="w-3.5 h-3.5 text-sky-400" />
                NavIC Mean SNR
              </div>
              <div className="text-lg font-bold text-sky-300 mt-1">{avgNavicSnrDbhz} dB-Hz</div>
              <div className="text-[11px] text-slate-400">
                {cell.navic_stations_online} Ground Nodes Live
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-amber-500/25 p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                NAAC Space Index
              </div>
              <div className="text-lg font-bold text-amber-300 mt-1">
                {cell.naac_research_score}/100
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
