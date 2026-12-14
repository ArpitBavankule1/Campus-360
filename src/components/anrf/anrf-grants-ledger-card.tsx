"use client";

import React, { useState } from "react";
import { AnrfResearchGrant } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { IndianRupee, Search, Layers, Clock } from "lucide-react";

interface AnrfGrantsLedgerCardProps {
  grants: AnrfResearchGrant[];
}

export function AnrfGrantsLedgerCard({ grants }: AnrfGrantsLedgerCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [trackFilter, setTrackFilter] = useState("ALL");

  const filtered = grants.filter((g) => {
    const matchesSearch =
      g.project_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.grant_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.principal_investigator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTrack = trackFilter === "ALL" || g.program_track === trackFilter;
    return matchesSearch && matchesTrack;
  });

  const statusColor = (status: AnrfResearchGrant["grant_status"]) => {
    switch (status) {
      case "Sanctioned Active":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Tranche Released":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Completed Audited":
        return "bg-sky-500/15 text-sky-400 border-sky-500/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <IndianRupee className="h-5 w-5 text-amber-400" />
          <CardTitle className="text-base font-bold">
            ANRF Research Grants (PAIR / MAHA / CRG / ARG)
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-48">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Search code or PI..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs"
            />
          </div>
          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value)}
            className="h-8 text-xs rounded-md border border-border bg-background px-2 text-foreground max-w-[150px]"
          >
            <option value="ALL">All Tracks</option>
            <option value="PAIR (Hub-and-Spoke Consortium)">PAIR</option>
            <option value="MAHA (EV & Clean Energy Mission)">MAHA</option>
            <option value="CRG (Core Research Grant)">CRG</option>
            <option value="ARG (Advanced Research Grant)">ARG</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No ANRF grants match the current filter.
          </p>
        ) : (
          filtered.map((grant) => {
            const pct =
              grant.sanctioned_lakhs > 0
                ? Math.round((grant.released_lakhs / grant.sanctioned_lakhs) * 100)
                : 0;
            return (
              <div
                key={grant.id}
                className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {grant.grant_code}
                      </span>
                      <Badge className={`text-[10px] ${statusColor(grant.grant_status)}`}>
                        {grant.grant_status}
                      </Badge>
                    </div>
                    <h4 className="text-sm font-bold text-foreground mt-1.5">
                      {grant.project_title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      PI: {grant.principal_investigator} • {grant.department}
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <div className="font-bold text-emerald-400">
                      ₹{grant.released_lakhs}L / ₹{grant.sanctioned_lakhs}L
                    </div>
                    <div className="text-muted-foreground">{pct}% Disbursed</div>
                  </div>
                </div>

                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 rounded-full"
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Layers className="h-3 w-3 text-amber-400" /> {grant.trl_target}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-sky-400" /> {grant.duration_months} Months
                  </span>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
