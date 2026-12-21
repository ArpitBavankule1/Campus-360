"use client";

import React from "react";
import { IndiaAiGpuAllocation, IndiaAiQueueStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu, Server, Activity, CheckCircle2, Play } from "lucide-react";

interface Props {
  allocations: IndiaAiGpuAllocation[];
  onAllocateClick?: () => void;
  onUpdateStatus?: (allocationCode: string, status: IndiaAiQueueStatus) => void;
}

export function IndiaAiGpuClusterCard({
  allocations,
  onAllocateClick,
  onUpdateStatus,
}: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-500" />
            AIRAWAT &amp; NSM PARAM Slurm GPU Partition Queue
          </CardTitle>
          <CardDescription>
            H100 / A100 / L40S &amp; C-DAC VEGA GPU partitions for Indic LLMs, Agriculture CV, and Scientific ML
          </CardDescription>
        </div>
        {onAllocateClick && (
          <Button size="sm" onClick={onAllocateClick} className="bg-cyan-600 hover:bg-cyan-700 text-white">
            <Cpu className="w-3.5 h-3.5 mr-1.5" />
            Allocate GPU Slice
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {allocations.map((alloc) => {
          const pct =
            alloc.hours_allocated > 0
              ? Math.min(100, Math.round((alloc.hours_used / alloc.hours_allocated) * 100))
              : 0;
          const isRunning = alloc.queue_status === "Running Training Job";
          const isCompleted = alloc.queue_status === "Completed Epoch Run";

          return (
            <div
              key={alloc.id}
              className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-500">
                    {alloc.allocation_code}
                  </span>
                  <Badge variant="outline" className="text-[11px]">
                    {alloc.accelerator_model}
                  </Badge>
                  <Badge
                    className={`text-[11px] ${
                      isRunning
                        ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                        : isCompleted
                        ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30"
                        : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                    }`}
                  >
                    <Activity className="w-3 h-3 mr-1 inline" />
                    {alloc.queue_status}
                  </Badge>
                </div>

                <div className="font-medium text-sm">{alloc.assigned_project}</div>
                <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                  <span>Partition: {alloc.cluster_partition_name}</span>
                  <span>
                    GPUs: {alloc.gpu_count}× ({alloc.vram_gb} GB VRAM)
                  </span>
                  <span>PI: {alloc.principal_investigator}</span>
                </div>

                <div className="pt-1 max-w-md">
                  <div className="flex justify-between text-[11px] text-muted-foreground mb-1">
                    <span>Compute Budget</span>
                    <span>
                      {alloc.hours_used.toLocaleString()} / {alloc.hours_allocated.toLocaleString()} GPU-hrs ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {onUpdateStatus && (
                <div className="flex items-center gap-2 shrink-0">
                  {alloc.queue_status !== "Running Training Job" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUpdateStatus(alloc.allocation_code, "Running Training Job")}
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Dispatch Job
                    </Button>
                  )}
                  {alloc.queue_status !== "Completed Epoch Run" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onUpdateStatus(alloc.allocation_code, "Completed Epoch Run")}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                      Complete Epoch
                    </Button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
