"use client";

import React from "react";
import { NqmThematicSpoke } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Atom, Cpu, Sparkles, ShieldCheck, CheckCircle2, Radio } from "lucide-react";

interface Props {
  spoke: NqmThematicSpoke;
  avgQkdKeyRateKbps: number;
}

export function NqmSpokeBanner({ spoke, avgQkdKeyRateKbps }: Props) {
  return (
    <Card className="border-violet-500/30 bg-gradient-to-br from-slate-950 via-violet-950/35 to-fuchsia-950/35 shadow-lg overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-violet-500/20 text-violet-300 border-violet-500/40 px-2.5 py-0.5 text-xs font-semibold">
                <Atom className="w-3.5 h-3.5 mr-1.5 inline" />
                DST National Quantum Mission (NQM) &amp; QSim Consortium
              </Badge>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 px-2.5 py-0.5 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                {spoke.spoke_status}
              </Badge>
              <Badge variant="outline" className="border-fuchsia-400/40 text-fuchsia-300 text-xs">
                Spoke ID: {spoke.spoke_code}
              </Badge>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {spoke.college_name} — {spoke.thematic_hub}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Nodal Hub:{" "}
                <span className="font-semibold text-violet-300">{spoke.nodal_mentor_hub}</span>
                {" · "}AISHE: <span className="font-mono text-slate-200">{spoke.aishe_code}</span>
                {" · "}Coordinator: <span className="text-slate-200">{spoke.principal_coordinator_name}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="rounded-xl bg-slate-900/75 border border-violet-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Cpu className="w-3.5 h-3.5 text-violet-400" />
                Max QSim Qubits
              </div>
              <div className="text-lg font-bold text-violet-300 mt-1">
                {spoke.max_simulated_qubits} Qubits
              </div>
              <div className="text-[11px] text-slate-400">
                ₹{spoke.sanctioned_nqm_grant_lakh}L DST Grant
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-cyan-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Radio className="w-3.5 h-3.5 text-cyan-400" />
                QKD Fiber Telemetry
              </div>
              <div className="text-lg font-bold text-cyan-300 mt-1">{avgQkdKeyRateKbps} kbps</div>
              <div className="text-[11px] text-slate-400">{spoke.qkd_fiber_span_km} km span</div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-amber-500/25 p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                NAAC Quantum Index
              </div>
              <div className="text-lg font-bold text-amber-300 mt-1">
                {spoke.naac_research_score}/100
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
