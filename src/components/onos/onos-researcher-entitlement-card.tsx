"use client";

import React, { useState } from "react";
import { OnosResearcherEntitlement, OnosDesignationRole } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Search,
  KeyRound,
  Download,
  PlusCircle,
  Hash,
  Wifi,
} from "lucide-react";

interface OnosResearcherEntitlementCardProps {
  researchers: OnosResearcherEntitlement[];
  onProvisionResearcher?: () => void;
  onToggleRemote?: (entitlementId: string, nextState: boolean) => void;
}

const ROLES: { label: string; value: OnosDesignationRole | "ALL" }[] = [
  { label: "All Scholars", value: "ALL" },
  { label: "Faculty PI", value: "Faculty Principal Investigator" },
  { label: "Ph.D. Scholars", value: "Ph.D. Research Scholar" },
  { label: "Postdoc", value: "Post-Doctoral Fellow" },
  { label: "M.Tech / PG", value: "M.Tech / PG Researcher" },
];

export function OnosResearcherEntitlementCard({
  researchers,
  onProvisionResearcher,
  onToggleRemote,
}: OnosResearcherEntitlementCardProps) {
  const [selectedRole, setSelectedRole] = useState<OnosDesignationRole | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResearchers = researchers.filter((r) => {
    const matchesRole = selectedRole === "ALL" || r.designation_role === selectedRole;
    const matchesSearch =
      searchQuery.trim() === "" ||
      r.scholar_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.entitlement_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.apaar_or_orcid_id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-400" />
              INFED Shibboleth &amp; Off-Campus Scholar Entitlements
            </CardTitle>
            <CardDescription className="text-xs">
              Verified ORCID / APAAR researcher identities with remote off-campus ONOS journal access
            </CardDescription>
          </div>
          {onProvisionResearcher && (
            <Button
              onClick={onProvisionResearcher}
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Provision Scholar
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search scholar name, entitlement ID, department, or ORCID/APAAR..."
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
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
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
        {filteredResearchers.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No researcher entitlements found matching your criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredResearchers.map((r) => (
              <div
                key={r.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{r.scholar_name}</span>
                      <Badge className="bg-indigo-500/15 text-indigo-400 border-indigo-500/30 text-[10px]">
                        {r.designation_role}
                      </Badge>
                      <Badge
                        className={`text-[10px] ${
                          r.off_campus_remote_enabled
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            : "bg-zinc-500/15 text-zinc-400 border-zinc-500/30"
                        }`}
                      >
                        {r.access_status}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground pt-0.5">
                      <span className="font-mono text-cyan-400 font-semibold">
                        {r.entitlement_id}
                      </span>
                      <span>•</span>
                      <span>{r.department}</span>
                      <span>•</span>
                      <span className="font-mono text-foreground/80">{r.apaar_or_orcid_id}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <div className="text-right text-xs">
                      <div className="font-bold text-foreground flex items-center justify-end gap-1">
                        <Download className="h-3.5 w-3.5 text-cyan-400" />
                        {r.articles_downloaded} PDFs
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {r.publishers_activated} Publishers Active
                      </div>
                    </div>

                    {onToggleRemote && (
                      <Button
                        onClick={() =>
                          onToggleRemote(r.entitlement_id, !r.off_campus_remote_enabled)
                        }
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs border-border/60 flex items-center gap-1"
                      >
                        <Wifi className="h-3.5 w-3.5 text-cyan-400" />
                        {r.off_campus_remote_enabled ? "Restrict to IP" : "Enable INFED"}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between text-[10px] text-muted-foreground">
                  <span className="font-mono flex items-center gap-1">
                    <Hash className="h-2.5 w-2.5" />
                    Dossier: {r.dossier_hash}
                  </span>
                  <span>{r.email}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
