"use client";

import React, { useState } from "react";
import { OnosPublisherConsortia, OnosDisciplineDomain } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BookOpen,
  Search,
  Download,
  TrendingUp,
  PlusCircle,
  KeyRound,
} from "lucide-react";

interface OnosPublisherConsortiaCardProps {
  publishers: OnosPublisherConsortia[];
  onAddPublisher?: () => void;
}

const DOMAINS: { label: string; value: OnosDisciplineDomain | "ALL" }[] = [
  { label: "All Consortia", value: "ALL" },
  { label: "IEEE Standards", value: "Engineering, Computing & IEEE Standards" },
  { label: "Springer Nature", value: "Multidisciplinary STEM & Nature Portfolio" },
  { label: "ScienceDirect", value: "ScienceDirect Physical & Life Sciences" },
  { label: "Chemical & Medical", value: "Chemical, Materials & Medical Sciences" },
  { label: "ACM Computing", value: "Computing Machinery & AI Proceedings" },
];

export function OnosPublisherConsortiaCard({
  publishers,
  onAddPublisher,
}: OnosPublisherConsortiaCardProps) {
  const [selectedDomain, setSelectedDomain] = useState<OnosDisciplineDomain | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPublishers = publishers.filter((p) => {
    const matchesDomain = selectedDomain === "ALL" || p.discipline_domain === selectedDomain;
    const matchesSearch =
      searchQuery.trim() === "" ||
      p.publisher_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.publisher_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.discipline_domain.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyan-500" />
              Global Research Publisher Consortia (IEEE / Elsevier / Springer / ACM)
            </CardTitle>
            <CardDescription className="text-xs">
              National centralized ONOS journal subscriptions accessible via campus IP &amp; INFED Shibboleth SSO
            </CardDescription>
          </div>
          {onAddPublisher && (
            <Button
              onClick={onAddPublisher}
              size="sm"
              className="bg-cyan-600 hover:bg-cyan-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Add Publisher
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search publisher name, code, or discipline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {DOMAINS.map((d) => (
              <button
                key={d.value}
                onClick={() => setSelectedDomain(d.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedDomain === d.value
                    ? "bg-cyan-600 text-white border-cyan-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredPublishers.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No publisher consortia packages found matching your filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPublishers.map((pub) => (
              <div
                key={pub.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      {pub.publisher_code}
                    </span>
                    <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                      {pub.portal_status}
                    </Badge>
                  </div>

                  <h4 className="text-sm font-semibold text-foreground">{pub.publisher_name}</h4>
                  <p className="text-[11px] text-indigo-400 font-medium">{pub.discipline_domain}</p>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/30 text-[11px]">
                    <div>
                      <span className="text-muted-foreground block text-[10px]">Journals Covered</span>
                      <span className="font-semibold text-foreground">
                        {pub.journals_included_count.toLocaleString("en-IN")} titles
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[10px]">Median IF</span>
                      <span className="font-semibold text-emerald-400 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        {pub.impact_factor_median} JIF
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1 truncate max-w-[160px]">
                    <KeyRound className="h-3 w-3 text-cyan-400 shrink-0" />
                    {pub.sso_access_method}
                  </span>
                  <span className="font-semibold text-foreground flex items-center gap-1">
                    <Download className="h-3 w-3 text-indigo-400" />
                    {pub.full_text_downloads_ytd.toLocaleString("en-IN")}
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
