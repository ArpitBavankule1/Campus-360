"use client";

import React, { useState } from "react";
import { SihTeamNomination, SihTeamStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Users,
  Search,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
  Send,
  FileText,
  UserCheck,
  Code2,
  Cpu,
  GraduationCap,
  Briefcase,
  AlertCircle,
} from "lucide-react";

interface SihTeamNominationCardProps {
  teams: SihTeamNomination[];
  onRegisterTeam?: () => void;
  onNominateToNational?: (team: SihTeamNomination) => void;
  onViewDossier?: (team: SihTeamNomination) => void;
}

export function SihTeamNominationCard({
  teams,
  onRegisterTeam,
  onNominateToNational,
  onViewDossier,
}: SihTeamNominationCardProps) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const statuses = [
    "All",
    "Registered",
    "Internal Hackathon Shortlisted",
    "Nominated to National Portal",
    "Grand Finale Finalist",
    "National Winner",
  ];

  const filteredTeams = teams.filter((t) => {
    const matchesStatus = selectedStatus === "All" || t.status === selectedStatus;
    const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
    const matchesSearch =
      t.team_name.toLowerCase().includes(search.toLowerCase()) ||
      t.team_code.toLowerCase().includes(search.toLowerCase()) ||
      t.team_leader_name.toLowerCase().includes(search.toLowerCase()) ||
      t.team_leader_apaar_id.toLowerCase().includes(search.toLowerCase()) ||
      t.ps_code.toLowerCase().includes(search.toLowerCase()) ||
      t.department.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const getStatusBadge = (status: SihTeamStatus) => {
    switch (status) {
      case "National Winner":
        return "bg-amber-500/20 text-amber-400 border-amber-500/40";
      case "Grand Finale Finalist":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "Nominated to National Portal":
        return "bg-blue-500/20 text-blue-400 border-blue-500/40";
      case "Internal Hackathon Shortlisted":
        return "bg-purple-500/20 text-purple-400 border-purple-500/40";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/40";
    }
  };

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-orange-400" />
              <span>Campus Team Nominations & Dossiers</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              Strict compliance with AICTE SIH rules: 6-member teams with mandatory female scholar representation
            </CardDescription>
          </div>
          {onRegisterTeam && (
            <Button
              onClick={onRegisterTeam}
              size="sm"
              className="bg-orange-600 hover:bg-orange-700 text-white shrink-0"
            >
              <Sparkles className="h-4 w-4 mr-1.5" />
              Register New Team
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by team, leader, APAAR ID, PS code, or dept..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background/50 border-border/60 text-sm h-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-background/50 border border-border/60 text-xs rounded-lg px-2.5 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-orange-500"
            >
              {statuses.map((s) => (
                <option key={s} value={s} className="bg-background">
                  {s === "All" ? "All Stages" : s}
                </option>
              ))}
            </select>

            <div className="flex rounded-lg border border-border/60 p-0.5 bg-background/50 text-xs">
              {["All", "Software", "Hardware"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md transition-colors font-medium ${
                    selectedCategory === cat
                      ? "bg-orange-600 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5">
        {filteredTeams.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-border/60 rounded-xl bg-background/30">
            <Users className="h-10 w-10 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">No campus teams found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Register a 6-member squad to begin internal hackathon evaluation.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTeams.map((team) => {
              const isCompliant =
                team.total_members_count === 6 && team.female_members_count >= 1;

              return (
                <div
                  key={team.id}
                  className="rounded-xl border border-border/60 bg-background/40 hover:bg-background/80 hover:border-orange-500/40 transition-all p-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs font-mono font-bold px-2 py-0.5">
                          {team.team_code}
                        </Badge>
                        <Badge
                          className={`text-xs px-2.5 py-0.5 font-semibold border ${getStatusBadge(
                            team.status
                          )}`}
                        >
                          {team.status}
                        </Badge>
                        <Badge
                          className={`text-xs px-2 py-0.5 font-semibold flex items-center gap-1 ${
                            team.category === "Software"
                              ? "bg-blue-500/15 text-blue-400 border-blue-500/30"
                              : "bg-purple-500/15 text-purple-400 border-purple-500/30"
                          }`}
                        >
                          {team.category === "Software" ? (
                            <Code2 className="h-3 w-3" />
                          ) : (
                            <Cpu className="h-3 w-3" />
                          )}
                          {team.category}
                        </Badge>

                        {isCompliant ? (
                          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2 py-0.5 font-medium flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            AICTE Norms: 6 Members ({team.female_members_count} Female)
                          </Badge>
                        ) : (
                          <Badge className="bg-rose-500/15 text-rose-400 border-rose-500/30 text-xs px-2 py-0.5 font-medium flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            Gender/Size Non-Compliant
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2">
                        <h3 className="text-base font-bold text-foreground hover:text-orange-400 transition-colors">
                          {team.team_name}
                        </h3>
                        <span className="text-xs text-muted-foreground">
                          targeting PS: <span className="text-orange-400 font-mono font-semibold">{team.ps_code}</span>
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {team.ps_title}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <UserCheck className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                          <span className="truncate">
                            <strong className="text-foreground">{team.team_leader_name}</strong> (Leader)
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">
                            APAAR ID: <span className="font-mono text-foreground">{team.team_leader_apaar_id}</span>
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <GraduationCap className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                          <span className="truncate">
                            {team.department} • {team.academic_year}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1 border-t border-border/40">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-amber-400" />
                          <span>Internal Mentor: <strong className="text-foreground">{team.internal_mentor_name}</strong></span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
                          <span>Industry Mentor: <strong className="text-foreground">{team.external_industry_mentor_name}</strong></span>
                        </span>
                        <span className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground/80">
                          <span>SHA-256: {team.dossier_hash.slice(0, 16)}...</span>
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-row lg:flex-col gap-2 shrink-0 justify-end pt-2 lg:pt-0">
                      {onViewDossier && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onViewDossier(team)}
                          className="text-xs h-8 px-3 border-border/60 hover:border-orange-500/40"
                        >
                          <FileText className="h-3.5 w-3.5 mr-1 text-orange-400" />
                          Dossier
                        </Button>
                      )}
                      {team.status === "Internal Hackathon Shortlisted" && onNominateToNational && (
                        <Button
                          size="sm"
                          onClick={() => onNominateToNational(team)}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-8 px-3"
                        >
                          <Send className="h-3.5 w-3.5 mr-1" />
                          Push to National
                        </Button>
                      )}
                    </div>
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
