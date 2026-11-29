"use client";

import React, { useState } from "react";
import { NspScholarshipScheme, NspSchemeCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Layers,
  Search,
  Calendar,
  IndianRupee,
  Users,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  ShieldAlert,
  Building2,
} from "lucide-react";

interface NspSchemeExplorerCardProps {
  schemes: NspScholarshipScheme[];
  onSelectScheme?: (scheme: NspScholarshipScheme) => void;
  onNewScheme?: () => void;
}

const CATEGORIES: { label: string; value: NspSchemeCategory | "ALL" }[] = [
  { label: "All Schemes", value: "ALL" },
  { label: "Girls In STEM (Pragati)", value: "Girls In STEM (AICTE Pragati)" },
  { label: "Differently-Abled (Saksham)", value: "Differently-Abled (AICTE Saksham)" },
  { label: "Central Sector (CSSS)", value: "Central Sector Scheme (CSSS)" },
  { label: "Orphan / Martyr (Swanath)", value: "Orphan / Martyr Wards (AICTE Swanath)" },
  { label: "Post-Matric SC/ST/OBC", value: "Post-Matric SC/ST/OBC Welfare" },
];

export function NspSchemeExplorerCard({
  schemes,
  onSelectScheme,
  onNewScheme,
}: NspSchemeExplorerCardProps) {
  const [selectedCategory, setSelectedCategory] = useState<NspSchemeCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesCategory =
      selectedCategory === "ALL" || scheme.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      scheme.scheme_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.scheme_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.ministry_department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Layers className="h-5 w-5 text-blue-500" />
              Central & AICTE Scholarship Scheme Directory
            </CardTitle>
            <CardDescription className="text-xs">
              National Scholarship Portal 2.0 active institutional allocations and Direct Benefit schemes
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={onNewScheme}
              size="sm"
              variant="outline"
              className="text-xs h-8 border-border/60 hover:bg-accent flex items-center gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Add Scheme
            </Button>
          </div>
        </div>

        {/* Search & Category Filter Pills */}
        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search scheme name, code (e.g. NSP-PRAGATI-2026), or ministry..."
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
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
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
        {filteredSchemes.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No scholarship schemes found matching your search criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSchemes.map((scheme) => {
              const formattedGrant = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(scheme.annual_grant_per_student);

              const deadlineDate = new Date(scheme.application_deadline).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              });

              return (
                <div
                  key={scheme.id}
                  className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        {scheme.scheme_code}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-[10px] px-2 py-0.2 border ${
                          scheme.is_active
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : "bg-red-500/10 text-red-400 border-red-500/30"
                        }`}
                      >
                        {scheme.is_active ? "Portal Open" : "Closed"}
                      </Badge>
                    </div>

                    <h4 className="text-sm font-semibold text-foreground line-clamp-2">
                      {scheme.scheme_name}
                    </h4>

                    <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                      <Building2 className="h-3 w-3 shrink-0 text-muted-foreground/70" />
                      <span className="truncate">{scheme.ministry_department}</span>
                    </p>

                    <div className="pt-1.5 pb-1 border-t border-border/30 grid grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <span className="text-muted-foreground block text-[10px]">Annual Grant</span>
                        <span className="font-semibold text-emerald-400 flex items-center">
                          <IndianRupee className="h-3 w-3 mr-0.5" />
                          {formattedGrant.replace("₹", "")}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block text-[10px]">Beneficiaries</span>
                        <span className="font-semibold text-foreground flex items-center gap-1">
                          <Users className="h-3 w-3 text-blue-400" />
                          {scheme.total_beneficiaries_enrolled} enrolled
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/30 flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3 text-amber-400" />
                      Closes: {deadlineDate}
                    </span>
                    <Button
                      onClick={() => onSelectScheme?.(scheme)}
                      size="sm"
                      variant="ghost"
                      className="text-xs h-7 px-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                    >
                      Apply Scholar →
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
