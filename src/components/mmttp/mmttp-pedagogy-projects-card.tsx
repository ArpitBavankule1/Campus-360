"use client";

import React, { useState } from "react";
import { MmttpPedagogyProject } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Lightbulb,
  Search,
  PlusCircle,
  TrendingUp,
} from "lucide-react";

interface MmttpPedagogyProjectsCardProps {
  projects: MmttpPedagogyProject[];
  onSubmitProject?: () => void;
}

export function MmttpPedagogyProjectsCard({
  projects,
  onSubmitProject,
}: MmttpPedagogyProjectsCardProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((p) => {
    return (
      searchQuery.trim() === "" ||
      p.project_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.faculty_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.project_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.pedagogy_tool.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-400" />
              NEP Capstone Micro-Teaching &amp; Curriculum Redesign Showcase
            </CardTitle>
            <CardDescription className="text-xs">
              Faculty pedagogical innovations evaluated via peer review and Board of Studies adoption
            </CardDescription>
          </div>
          {onSubmitProject && (
            <Button
              onClick={onSubmitProject}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Submit Capstone
            </Button>
          )}
        </div>

        <div className="pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search pedagogy project, faculty author, or methodology..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No pedagogy capstone portfolios found.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {proj.project_code}
                    </span>
                    <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                      {proj.adoption_status}
                    </Badge>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Score: {proj.peer_review_score}%
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-foreground">{proj.project_title}</h4>
                <p className="text-xs text-teal-400 font-medium">Method: {proj.pedagogy_tool}</p>
                <div className="text-[11px] text-muted-foreground">
                  Lead Faculty: {proj.faculty_name} • {proj.department}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
