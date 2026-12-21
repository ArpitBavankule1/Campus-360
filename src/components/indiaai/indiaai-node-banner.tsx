"use client";

import React from "react";
import { IndiaAiComputeNode } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Server, Sparkles, ShieldCheck, CheckCircle2, Gauge } from "lucide-react";

interface Props {
  node: IndiaAiComputeNode;
  gpuUtilizationPct: number;
  totalVramTb: number;
}

export function IndiaAiNodeBanner({ node, gpuUtilizationPct, totalVramTb }: Props) {
  return (
    <Card className="border-cyan-500/30 bg-gradient-to-br from-slate-950 via-cyan-950/35 to-indigo-950/40 shadow-lg overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/40 px-2.5 py-0.5 text-xs font-semibold">
                <Cpu className="w-3.5 h-3.5 mr-1.5 inline" />
                MeitY INDIAai &amp; NSM PARAM Supercomputing Mission
              </Badge>
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 px-2.5 py-0.5 text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                {node.node_status}
              </Badge>
              <Badge variant="outline" className="border-indigo-400/40 text-indigo-300 text-xs">
                Node ID: {node.node_code}
              </Badge>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {node.college_name} — {node.node_tier}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Linked Supercomputer:{" "}
                <span className="font-semibold text-cyan-300">{node.linked_supercomputer}</span>
                {" · "}AISHE: <span className="font-mono text-slate-200">{node.aishe_code}</span>
                {" · "}Nodal PI: <span className="text-slate-200">{node.nodal_pi_name}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="rounded-xl bg-slate-900/75 border border-cyan-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                GPU Utilization
              </div>
              <div className="text-lg font-bold text-cyan-300 mt-1">{gpuUtilizationPct}%</div>
              <div className="text-[11px] text-slate-400">
                {node.gpu_hours_utilized.toLocaleString()} /{" "}
                {node.total_gpu_hours_sanctioned.toLocaleString()} hrs
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-indigo-500/25 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Server className="w-3.5 h-3.5 text-indigo-400" />
                Cluster VRAM
              </div>
              <div className="text-lg font-bold text-indigo-300 mt-1">{totalVramTb} TB</div>
              <div className="text-[11px] text-slate-400">NVLink / H100 Pool</div>
            </div>

            <div className="rounded-xl bg-slate-900/75 border border-amber-500/25 p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                NAAC AI Index
              </div>
              <div className="text-lg font-bold text-amber-300 mt-1">
                {node.naac_innovation_score}/100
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
