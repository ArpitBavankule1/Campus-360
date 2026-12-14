"use client";

import React, { useState } from "react";
import { AnrfPmrfFellow } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { GraduationCap, Search, BookOpen, Award } from "lucide-react";

interface AnrfPmrfFellowsCardProps {
  fellows: AnrfPmrfFellow[];
}

export function AnrfPmrfFellowsCard({ fellows }: AnrfPmrfFellowsCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = fellows.filter((f) => {
    const matchesSearch =
      f.fellow_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.pmrf_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.research_topic.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || f.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-rose-400" />
          <CardTitle className="text-base font-bold">
            PMRF Doctoral & ANRF Postdoc Fellows Registry
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-48">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Fellow, PMRF ID..."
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
            <option value="ALL">All Fellows</option>
            <option value="Active Fellow">Active Fellow</option>
            <option value="Annual Review Passed">Annual Review Passed</option>
            <option value="Thesis Submitted">Thesis Submitted</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No PMRF fellows match the current filter.
          </p>
        ) : (
          filtered.map((fellow) => (
            <div
              key={fellow.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-rose-400">
                      {fellow.pmrf_id}
                    </span>
                    <Badge className="text-[10px] bg-amber-500/15 text-amber-400 border-amber-500/30">
                      {fellow.fellowship_tier}
                    </Badge>
                    <Badge className="text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                      {fellow.status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1">{fellow.fellow_name}</h4>
                  <p className="text-xs text-muted-foreground">{fellow.research_topic}</p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-foreground">
                    Review: {fellow.annual_review_score}%
                  </div>
                  <div className="text-muted-foreground">
                    ₹{fellow.annual_contingency_lakhs}L/yr Contingency
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground pt-1 border-t border-border/30">
                <span>
                  Guide: <span className="text-foreground font-medium">{fellow.supervisor_name}</span>
                </span>
                <span className="flex items-center gap-1 text-sky-400 font-medium">
                  <BookOpen className="h-3 w-3" /> {fellow.publications_count} SCI/Q1 Papers
                </span>
                <span className="flex items-center gap-1 font-mono text-amber-400">
                  <Award className="h-3 w-3" /> {fellow.apaar_id}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
