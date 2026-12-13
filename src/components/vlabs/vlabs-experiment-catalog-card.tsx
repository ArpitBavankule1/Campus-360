"use client";

import React, { useState } from "react";
import { VlabsExperiment } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FlaskConical, Search, Clock, Activity, Building2 } from "lucide-react";

interface VlabsExperimentCatalogCardProps {
  experiments: VlabsExperiment[];
}

export function VlabsExperimentCatalogCard({ experiments }: VlabsExperimentCatalogCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [disciplineFilter, setDisciplineFilter] = useState("ALL");

  const filtered = experiments.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.experiment_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.developing_institute.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiscipline = disciplineFilter === "ALL" || e.discipline === disciplineFilter;
    return matchesSearch && matchesDiscipline;
  });

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-violet-400" />
          <CardTitle className="text-base font-bold">
            IIT Consortium Remote Experiments Catalog
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-48">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Search code or IIT..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs"
            />
          </div>
          <select
            value={disciplineFilter}
            onChange={(e) => setDisciplineFilter(e.target.value)}
            className="h-8 text-xs rounded-md border border-border bg-background px-2 text-foreground max-w-[160px]"
          >
            <option value="ALL">All Disciplines</option>
            <option value="Computer Science & Engineering">CSE</option>
            <option value="Electronics & Communications">ECE</option>
            <option value="Mechanical & Robotics">Mechanical</option>
            <option value="Civil & Structural Engineering">Civil</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No Virtual Labs experiments match the current filter.
          </p>
        ) : (
          filtered.map((exp) => (
            <div
              key={exp.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 hover:bg-muted/20 transition-colors space-y-2"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
                      {exp.experiment_code}
                    </span>
                    <Badge className="text-[10px] bg-sky-500/15 text-sky-400 border-sky-500/30">
                      {exp.simulation_engine}
                    </Badge>
                    <Badge className="text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                      {exp.lab_status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1.5">{exp.title}</h4>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                    <Building2 className="h-3.5 w-3.5 text-sky-400" />
                    Developed by {exp.developing_institute} • {exp.difficulty_tier}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-emerald-400">{exp.avg_completion_pct}% Completion</div>
                  <div className="text-muted-foreground">{exp.total_runs.toLocaleString("en-IN")} Runs</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/30">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3 text-violet-400" /> {exp.estimated_minutes} min lab slot
                </span>
                <span className="flex items-center gap-1">
                  <Activity className="h-3 w-3 text-emerald-400" /> {exp.discipline}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
