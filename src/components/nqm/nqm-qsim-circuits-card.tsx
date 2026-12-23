"use client";

import React from "react";
import { NqmQsimCircuitJob, NqmCircuitJobStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Atom, Play, CheckCircle2, Activity } from "lucide-react";

interface Props {
  circuits: NqmQsimCircuitJob[];
  onSubmitClick?: () => void;
  onUpdateStatus?: (circuitCode: string, status: NqmCircuitJobStatus) => void;
}

export function NqmQsimCircuitsCard({ circuits, onSubmitClick, onUpdateStatus }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Atom className="w-4 h-4 text-violet-500" />
            QSim MPI &amp; NISQ Quantum Circuit Execution Queue
          </CardTitle>
          <CardDescription>
            C-DAC QSim statevector clusters, IISc-TIFR superconducting qubits &amp; error mitigation runs
          </CardDescription>
        </div>
        {onSubmitClick && (
          <Button size="sm" onClick={onSubmitClick} className="bg-violet-600 hover:bg-violet-700 text-white">
            <Atom className="w-3.5 h-3.5 mr-1.5" />
            Submit QSim Job
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {circuits.map((job) => (
          <div
            key={job.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-violet-400">
                  {job.circuit_code}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {job.simulator_backend}
                </Badge>
                <Badge
                  className={`text-[11px] ${
                    job.job_status === "Completed Statevector Run"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : job.job_status === "Running Entanglement Sweep"
                      ? "bg-amber-500/15 text-amber-500 border-amber-500/30"
                      : "bg-sky-500/15 text-sky-400 border-sky-500/30"
                  }`}
                >
                  <Activity className="w-3 h-3 mr-1 inline" />
                  {job.job_status}
                </Badge>
              </div>

              <div className="font-medium text-sm">{job.experiment_title}</div>
              <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                <span>Algorithm: {job.algorithm_family}</span>
                <span>{job.qubit_count} Qubits · Depth {job.circuit_depth}</span>
                <span className="text-emerald-400 font-medium">Fidelity: {job.fidelity_pct}%</span>
                <span>Lead: {job.lead_researcher}</span>
              </div>
            </div>

            {onUpdateStatus && job.job_status !== "Completed Statevector Run" && (
              <div className="flex items-center gap-2 shrink-0">
                {job.job_status === "Queued on QSim Cluster" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onUpdateStatus(job.circuit_code, "Running Entanglement Sweep")}
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Run Sweep
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onUpdateStatus(job.circuit_code, "Completed Statevector Run")}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                  Complete Run
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
