"use client";

import React, { useState } from "react";
import { IksResearchInternship } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Users, Search, IndianRupee } from "lucide-react";

interface IksResearchInternsCardProps {
  internships: IksResearchInternship[];
}

export function IksResearchInternsCard({ internships }: IksResearchInternsCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = internships.filter((i) => {
    const matchesSearch =
      i.scholar_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.fellow_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.research_theme.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-amber-400" />
          <CardTitle className="text-base font-bold">
            MoE-AICTE IKS Research Internships & Heritage Fellows
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-44">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Scholar or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-8 text-xs rounded-md border border-border bg-background px-2 text-foreground"
          >
            <option value="ALL">All Status</option>
            <option value="Active Intern">Active Intern</option>
            <option value="Field Research">Field Research</option>
            <option value="Monograph Submitted">Monograph Submitted</option>
            <option value="Certified Fellow">Certified Fellow</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No IKS research interns match the current filter.
          </p>
        ) : (
          filtered.map((intern) => (
            <div
              key={intern.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-amber-400">
                      {intern.fellow_code}
                    </span>
                    <Badge className="text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                      {intern.status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1">{intern.scholar_name}</h4>
                  <p className="text-xs text-muted-foreground">{intern.research_theme}</p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-foreground">
                    {intern.completion_pct}% Hours
                  </div>
                  <div className="text-muted-foreground">
                    {intern.hours_logged}/{intern.hours_required} hrs
                  </div>
                </div>
              </div>

              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
                  style={{ width: `${Math.min(intern.completion_pct, 100)}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span>
                  Mentor: <span className="text-foreground font-medium">{intern.mentor_name}</span>
                </span>
                <span className="flex items-center gap-0.5 text-emerald-400 font-medium">
                  <IndianRupee className="h-3 w-3" /> {intern.stipend_monthly.toLocaleString("en-IN")}/mo
                </span>
                <span className="font-mono text-orange-400">{intern.apaar_id}</span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
