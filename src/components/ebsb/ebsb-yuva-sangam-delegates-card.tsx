"use client";

import React, { useState } from "react";
import { EbsbYuvaSangamDelegate, EbsbDelegateRole } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Search,
  CheckCircle2,
  MapPin,
  PlusCircle,
  Hash,
} from "lucide-react";

interface EbsbYuvaSangamDelegatesCardProps {
  delegates: EbsbYuvaSangamDelegate[];
  onEnrollDelegate?: () => void;
  onMarkCompleted?: (delegateCode: string) => void;
}

const ROLES: { label: string; value: EbsbDelegateRole | "ALL" }[] = [
  { label: "All Delegates", value: "ALL" },
  { label: "Youth Delegates", value: "Student Youth Delegate" },
  { label: "Cultural Ambassadors", value: "EBSB Cultural Ambassador" },
  { label: "Faculty Escorts", value: "Faculty Escort Officer" },
  { label: "Coordinators", value: "Student Nodal Coordinator" },
];

export function EbsbYuvaSangamDelegatesCard({
  delegates,
  onEnrollDelegate,
  onMarkCompleted,
}: EbsbYuvaSangamDelegatesCardProps) {
  const [selectedRole, setSelectedRole] = useState<EbsbDelegateRole | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDelegates = delegates.filter((d) => {
    const matchesRole = selectedRole === "ALL" || d.delegate_role === selectedRole;
    const matchesSearch =
      searchQuery.trim() === "" ||
      d.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.delegate_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.host_institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const getSelectionBadge = (status: EbsbYuvaSangamDelegate["selection_status"]) => {
    switch (status) {
      case "Immersion Completed":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">Immersion Completed</Badge>;
      case "Selected Final Cohort":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">Selected Cohort</Badge>;
      default:
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">Shortlisted</Badge>;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-amber-400" />
              Yuva Sangam Student &amp; Faculty Exchange Delegates
            </CardTitle>
            <CardDescription className="text-xs">
              Inter-state exposure tour cohorts hosted by NIT Rourkela &amp; Utkal University with APAAR verification
            </CardDescription>
          </div>
          {onEnrollDelegate && (
            <Button
              onClick={onEnrollDelegate}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Nominate Delegate
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search delegate name, code, host university, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {ROLES.map((r) => (
              <button
                key={r.value}
                onClick={() => setSelectedRole(r.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedRole === r.value
                    ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredDelegates.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No Yuva Sangam delegates match your filter criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredDelegates.map((del) => (
              <div
                key={del.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{del.full_name}</span>
                      <Badge variant="outline" className="text-[10px] border-border/60">
                        {del.delegate_role}
                      </Badge>
                      {getSelectionBadge(del.selection_status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground pt-0.5">
                      <span className="font-mono text-amber-400 font-semibold">
                        {del.delegate_code}
                      </span>
                      <span>•</span>
                      <span>
                        {del.department} ({del.academic_year})
                      </span>
                      <span>•</span>
                      <span className="font-mono text-foreground/80">APAAR: {del.apaar_id}</span>
                    </div>

                    <div className="text-xs text-rose-400 font-medium flex items-center gap-1 pt-0.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {del.host_institution} • {del.immersion_cohort}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="text-right text-xs">
                      <div className="font-bold text-foreground">
                        {del.days_completed} Days • {del.paryatan_sites_visited} Heritage Sites
                      </div>
                    </div>
                    {onMarkCompleted && del.selection_status !== "Immersion Completed" && (
                      <Button
                        onClick={() => onMarkCompleted(del.delegate_code)}
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                        Mark Completed
                      </Button>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="font-mono flex items-center gap-1">
                    <Hash className="h-2.5 w-2.5" />
                    Dossier: {del.dossier_hash}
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
