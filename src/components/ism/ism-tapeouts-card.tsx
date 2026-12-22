"use client";

import React from "react";
import { IsmTapeoutProject, IsmTapeoutStage } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu, Layers, ArrowRight, CheckCircle2 } from "lucide-react";

interface Props {
  tapeouts: IsmTapeoutProject[];
  onSubmitClick?: () => void;
  onAdvanceStage?: (tapeoutCode: string, stage: IsmTapeoutStage) => void;
}

export function IsmTapeoutsCard({ tapeouts, onSubmitClick, onAdvanceStage }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-500" />
            ASIC &amp; RISC-V SoC MPW Shuttle Tape-Out Pipeline
          </CardTitle>
          <CardDescription>
            SCL Mohali 180nm, Europractice 65nm/28nm &amp; VEGA/SHAKTI custom silicon runs
          </CardDescription>
        </div>
        {onSubmitClick && (
          <Button size="sm" onClick={onSubmitClick} className="bg-cyan-600 hover:bg-cyan-700 text-white">
            <Cpu className="w-3.5 h-3.5 mr-1.5" />
            Submit Tape-Out
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {tapeouts.map((tp) => (
          <div
            key={tp.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-cyan-500">
                  {tp.tapeout_code}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {tp.foundry_node}
                </Badge>
                <Badge
                  className={`text-[11px] ${
                    tp.tapeout_stage === "Fabricated Silicon Validated"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : tp.tapeout_stage === "GDSII Submitted to SCL Foundry"
                      ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30"
                      : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                  }`}
                >
                  {tp.tapeout_stage}
                </Badge>
              </div>

              <div className="font-medium text-sm">{tp.chip_project_title}</div>
              <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                <span>Arch: {tp.architecture_family}</span>
                <span>Die Area: {tp.die_area_mm2} mm²</span>
                <span>Lead: {tp.lead_architect}</span>
              </div>
              <div className="text-[11px] font-mono text-muted-foreground">
                GDSII Checksum: {tp.gdsii_checksum}
              </div>
            </div>

            {onAdvanceStage && tp.tapeout_stage !== "Fabricated Silicon Validated" && (
              <div className="flex items-center gap-2 shrink-0">
                {tp.tapeout_stage !== "GDSII Submitted to SCL Foundry" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      onAdvanceStage(tp.tapeout_code, "GDSII Submitted to SCL Foundry")
                    }
                  >
                    <ArrowRight className="w-3.5 h-3.5 mr-1" />
                    Sign-Off GDSII
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    onAdvanceStage(tp.tapeout_code, "Fabricated Silicon Validated")
                  }
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Mark Validated
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
