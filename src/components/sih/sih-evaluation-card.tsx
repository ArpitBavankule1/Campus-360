"use client";

import React, { useState } from "react";
import { SihInternalEvaluation, SihJuryRecommendation } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Award,
  Search,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  UserCheck,
  Star,
  FileCheck,
  ChevronRight,
} from "lucide-react";

interface SihEvaluationCardProps {
  evaluations: SihInternalEvaluation[];
  onRecordEvaluation?: () => void;
  onSelectEvaluation?: (evaluation: SihInternalEvaluation) => void;
}

export function SihEvaluationCard({
  evaluations,
  onRecordEvaluation,
  onSelectEvaluation,
}: SihEvaluationCardProps) {
  const [search, setSearch] = useState("");
  const [selectedRecommendation, setSelectedRecommendation] = useState<string>("All");

  const recommendations = [
    "All",
    "Nominated for National SIH Portal",
    "Runner Up / Waitlisted",
    "Campus Honorable Mention",
    "Requires Prototype Refinement",
  ];

  const filteredEvaluations = evaluations.filter((ev) => {
    const matchesRec =
      selectedRecommendation === "All" || ev.jury_recommendation === selectedRecommendation;
    const matchesSearch =
      ev.team_name.toLowerCase().includes(search.toLowerCase()) ||
      ev.team_code.toLowerCase().includes(search.toLowerCase()) ||
      ev.ps_code.toLowerCase().includes(search.toLowerCase()) ||
      ev.jury_chair_name.toLowerCase().includes(search.toLowerCase()) ||
      ev.jury_panel.toLowerCase().includes(search.toLowerCase());
    return matchesRec && matchesSearch;
  });

  const getRecommendationBadge = (rec: SihJuryRecommendation) => {
    switch (rec) {
      case "Nominated for National SIH Portal":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "Runner Up / Waitlisted":
        return "bg-amber-500/20 text-amber-400 border-amber-500/40";
      case "Campus Honorable Mention":
        return "bg-blue-500/20 text-blue-400 border-blue-500/40";
      case "Requires Prototype Refinement":
        return "bg-rose-500/20 text-rose-400 border-rose-500/40";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/40";
    }
  };

  const getScoreColor = (totalScore: number) => {
    if (totalScore >= 90) return "text-emerald-400";
    if (totalScore >= 75) return "text-amber-400";
    if (totalScore >= 60) return "text-blue-400";
    return "text-rose-400";
  };

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-400" />
              <span>Internal Hackathon Jury Scoring & Recommendations</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              Standardized 100-point AICTE rubrics: Novelty (25), Feasibility (25), Impact (25), Prototype (25)
            </CardDescription>
          </div>
          {onRecordEvaluation && (
            <Button
              onClick={onRecordEvaluation}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white shrink-0"
            >
              <Sparkles className="h-4 w-4 mr-1.5" />
              Record Jury Rubric
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by team, code, PS code, or jury chair..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background/50 border-border/60 text-sm h-9"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedRecommendation}
              onChange={(e) => setSelectedRecommendation(e.target.value)}
              className="bg-background/50 border border-border/60 text-xs rounded-lg px-2.5 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              {recommendations.map((r) => (
                <option key={r} value={r} className="bg-background">
                  {r === "All" ? "All Recommendations" : r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5">
        {filteredEvaluations.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-border/60 rounded-xl bg-background/30">
            <Award className="h-10 w-10 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">No jury evaluations found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Select shortlisted teams and evaluate their preliminary prototypes.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEvaluations.map((ev) => (
              <div
                key={ev.id}
                className="rounded-xl border border-border/60 bg-background/40 hover:bg-background/80 hover:border-amber-500/40 transition-all p-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs font-mono font-bold px-2 py-0.5">
                        {ev.evaluation_code}
                      </Badge>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs font-mono px-2 py-0.5">
                        Team: {ev.team_code}
                      </Badge>
                      <Badge
                        className={`text-xs px-2.5 py-0.5 font-semibold border ${getRecommendationBadge(
                          ev.jury_recommendation
                        )}`}
                      >
                        {ev.jury_recommendation}
                      </Badge>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <h3 className="text-base font-bold text-foreground hover:text-amber-400 transition-colors">
                        {ev.team_name}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        PS Code: <strong className="text-orange-400 font-mono">{ev.ps_code}</strong>
                      </span>
                    </div>

                    {/* Breakdown Rubric Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                      <div className="rounded-lg border border-border/40 bg-background/50 p-2">
                        <span className="text-muted-foreground block text-[11px]">Novelty (25)</span>
                        <span className="font-bold text-foreground text-sm">
                          {ev.novelty_score}
                        </span>
                        <span className="text-muted-foreground text-[10px]"> / 25</span>
                      </div>
                      <div className="rounded-lg border border-border/40 bg-background/50 p-2">
                        <span className="text-muted-foreground block text-[11px]">Feasibility (25)</span>
                        <span className="font-bold text-foreground text-sm">
                          {ev.technical_feasibility_score}
                        </span>
                        <span className="text-muted-foreground text-[10px]"> / 25</span>
                      </div>
                      <div className="rounded-lg border border-border/40 bg-background/50 p-2">
                        <span className="text-muted-foreground block text-[11px]">Impact (25)</span>
                        <span className="font-bold text-foreground text-sm">
                          {ev.impact_score}
                        </span>
                        <span className="text-muted-foreground text-[10px]"> / 25</span>
                      </div>
                      <div className="rounded-lg border border-border/40 bg-background/50 p-2">
                        <span className="text-muted-foreground block text-[11px]">Prototype (25)</span>
                        <span className="font-bold text-foreground text-sm">
                          {ev.presentation_prototype_score}
                        </span>
                        <span className="text-muted-foreground text-[10px]"> / 25</span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground italic bg-background/30 rounded p-2 border border-border/30">
                      "{ev.remarks}"
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
                      <span className="flex items-center gap-1">
                        <UserCheck className="h-3.5 w-3.5 text-blue-400" />
                        <span>Jury Chair: <strong className="text-foreground">{ev.jury_chair_name}</strong></span>
                      </span>
                      <span>•</span>
                      <span>Panel: <strong className="text-foreground">{ev.jury_panel}</strong></span>
                      <span>•</span>
                      <span>Evaluated: {new Date(ev.evaluated_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Total Score & Quick Action */}
                  <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-border/40">
                    <div className="text-right">
                      <span className="text-[11px] text-muted-foreground block uppercase tracking-wider font-semibold">
                        Composite Score
                      </span>
                      <span className={`text-3xl font-extrabold ${getScoreColor(ev.total_score)}`}>
                        {ev.total_score}
                      </span>
                      <span className="text-xs text-muted-foreground font-medium"> / 100</span>
                    </div>

                    {onSelectEvaluation && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectEvaluation(ev)}
                        className="text-xs h-8 px-2.5 hover:text-amber-400"
                      >
                        Details <ChevronRight className="h-3.5 w-3.5 ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
