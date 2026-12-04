"use client";

import React, { useState } from "react";
import { NccParadeTraining, NccTrainingCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Target,
  Search,
  Calendar,
  MapPin,
  Users,
  Clock,
  PlusCircle,
  ShieldCheck,
} from "lucide-react";

interface NccParadeTrainingCardProps {
  parades: NccParadeTraining[];
  onLogParade?: () => void;
}

const CATEGORIES: { label: string; value: NccTrainingCategory | "ALL" }[] = [
  { label: "All Sessions", value: "ALL" },
  { label: "Ceremonial Drill", value: "Drill & Ceremonial Parade" },
  { label: "Weapon Training", value: "Weapon Training (.22 Rifle Firing)" },
  { label: "Map Reading", value: "Map Reading & Field Craft" },
  { label: "Disaster Management", value: "Disaster Management & First Aid" },
];

export function NccParadeTrainingCard({
  parades,
  onLogParade,
}: NccParadeTrainingCardProps) {
  const [selectedCategory, setSelectedCategory] = useState<NccTrainingCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredParades = parades.filter((p) => {
    const matchesCat = selectedCategory === "ALL" || p.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.parade_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.parade_ground.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.instructor_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Target className="h-5 w-5 text-amber-500" />
              Institutional Parades, Weapon Firing & Field Craft Ledger
            </CardTitle>
            <CardDescription className="text-xs">
              Permanent Instructor (PI) staff training records, .22 Rifle firing drills, and NDRF readiness sessions
            </CardDescription>
          </div>
          {onLogParade && (
            <Button
              onClick={onLogParade}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Log Parade
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search parade code, drill topic, location, or PI instructor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedCategory === cat.value
                    ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredParades.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No parade training sessions found matching your filter criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredParades.map((p) => (
              <div
                key={p.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {p.parade_code}
                      </span>
                      <Badge variant="outline" className="text-[10px] border-border/60 text-muted-foreground">
                        {p.category}
                      </Badge>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{p.title}</h4>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-xs">
                    <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                      {p.cadets_present} Cadets Present
                    </Badge>
                    <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">
                      {p.drill_hours_awarded} Hrs Drill
                    </Badge>
                  </div>
                </div>

                {p.remarks && (
                  <p className="text-xs text-muted-foreground">{p.remarks}</p>
                )}

                <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Instructor: {p.instructor_name}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" />
                    {p.parade_ground}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    {new Date(p.parade_date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
