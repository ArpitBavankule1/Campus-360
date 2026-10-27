"use client";

import React, { useState } from "react";
import { SihProblemStatement, SihCategory, SihTheme } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Code2,
  Cpu,
  Search,
  Building2,
  Calendar,
  Users,
  ExternalLink,
  Tag,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
} from "lucide-react";

interface SihProblemStatementCardProps {
  problemStatements: SihProblemStatement[];
  onSelectPs?: (ps: SihProblemStatement) => void;
  onApplyWithTeam?: (ps: SihProblemStatement) => void;
}

export function SihProblemStatementCard({
  problemStatements,
  onSelectPs,
  onApplyWithTeam,
}: SihProblemStatementCardProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTheme, setSelectedTheme] = useState<string>("All");

  const categories = ["All", "Software", "Hardware"];
  const themes = [
    "All",
    "Smart Automation",
    "Clean & Green Tech",
    "Agriculture & Rural Tech",
    "MedTech / Healthcare",
    "Disaster Management",
    "Smart Vehicles",
    "Robotics & Drones",
    "Heritage & Culture",
    "Renewable Energy",
  ];

  const filteredStatements = problemStatements.filter((ps) => {
    const matchesCategory = selectedCategory === "All" || ps.category === selectedCategory;
    const matchesTheme = selectedTheme === "All" || ps.theme === selectedTheme;
    const matchesSearch =
      ps.title.toLowerCase().includes(search.toLowerCase()) ||
      ps.ps_code.toLowerCase().includes(search.toLowerCase()) ||
      ps.organization.toLowerCase().includes(search.toLowerCase()) ||
      ps.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesTheme && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Grand Finale Level":
        return "bg-rose-500/15 text-rose-400 border-rose-500/30";
      case "Advanced":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      default:
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    }
  };

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Layers className="h-5 w-5 text-orange-400" />
              <span>National Problem Statements Repository</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              Official Ministry & Industry challenges curated for Smart India Hackathon 2026
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-orange-500/15 text-orange-400 border-orange-500/30 text-xs px-2.5 py-1 font-semibold">
              {filteredStatements.length} Active Challenges
            </Badge>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by PS Code, Title, Ministry, or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background/50 border-border/60 text-sm h-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-lg border border-border/60 p-0.5 bg-background/50 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-md transition-colors font-medium ${
                    selectedCategory === cat
                      ? "bg-orange-600 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value)}
              className="bg-background/50 border border-border/60 text-xs rounded-lg px-2.5 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-orange-500"
            >
              {themes.map((t) => (
                <option key={t} value={t} className="bg-background">
                  {t === "All" ? "All Themes" : t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {filteredStatements.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-border/60 rounded-xl bg-background/30">
            <Code2 className="h-10 w-10 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">No problem statements found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your search criteria or category filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredStatements.map((ps) => (
              <div
                key={ps.id}
                className="group rounded-xl border border-border/60 bg-background/40 hover:bg-background/80 hover:border-orange-500/40 transition-all duration-200 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs font-mono font-bold px-2 py-0.5">
                        {ps.ps_code}
                      </Badge>
                      <Badge
                        className={`text-xs px-2 py-0.5 font-semibold flex items-center gap-1 ${
                          ps.category === "Software"
                            ? "bg-blue-500/15 text-blue-400 border-blue-500/30"
                            : "bg-purple-500/15 text-purple-400 border-purple-500/30"
                        }`}
                      >
                        {ps.category === "Software" ? (
                          <Code2 className="h-3 w-3" />
                        ) : (
                          <Cpu className="h-3 w-3" />
                        )}
                        {ps.category}
                      </Badge>
                      <Badge
                        className={`${getDifficultyColor(
                          ps.difficulty
                        )} text-xs px-2 py-0.5 font-semibold`}
                      >
                        {ps.difficulty}
                      </Badge>
                    </div>

                    {ps.is_active ? (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-400 shrink-0 font-medium">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        Active
                      </span>
                    ) : (
                      <span className="text-[11px] text-muted-foreground">Closed</span>
                    )}
                  </div>

                  <h3 className="font-semibold text-foreground text-sm leading-snug group-hover:text-orange-400 transition-colors line-clamp-2">
                    {ps.title}
                  </h3>

                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                    {ps.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-3.5 w-3.5 text-orange-400" />
                      <span className="font-medium text-foreground/90">{ps.organization}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag className="h-3.5 w-3.5 text-blue-400" />
                      <span>{ps.theme}</span>
                    </span>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-border/40 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{ps.total_applications} Teams</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>Due: {ps.submission_deadline}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {onSelectPs && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onSelectPs(ps)}
                        className="text-xs h-8 px-2.5 hover:text-orange-400"
                      >
                        Details
                      </Button>
                    )}
                    {onApplyWithTeam && (
                      <Button
                        size="sm"
                        onClick={() => onApplyWithTeam(ps)}
                        className="bg-orange-600 hover:bg-orange-700 text-white text-xs h-8 px-3"
                      >
                        <Sparkles className="h-3.5 w-3.5 mr-1" />
                        Nominate Team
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
