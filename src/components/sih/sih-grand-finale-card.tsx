"use client";

import React, { useState } from "react";
import { SihGrandFinaleDossier, SihTrophyTitle, SihFinaleStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Search,
  MapPin,
  ShieldCheck,
  QrCode,
  DollarSign,
  Award,
  Sparkles,
  Plane,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";

interface SihGrandFinaleCardProps {
  dossiers: SihGrandFinaleDossier[];
  onVerifyQr?: (dossier: SihGrandFinaleDossier) => void;
  onDisburseTravelGrant?: (dossier: SihGrandFinaleDossier) => void;
}

export function SihGrandFinaleCard({
  dossiers,
  onVerifyQr,
  onDisburseTravelGrant,
}: SihGrandFinaleCardProps) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const statuses = ["All", "Scheduled", "Sprint Ongoing", "Completed & Certified"];

  const filteredDossiers = dossiers.filter((d) => {
    const matchesStatus = selectedStatus === "All" || d.status === selectedStatus;
    const matchesSearch =
      d.team_name.toLowerCase().includes(search.toLowerCase()) ||
      d.team_code.toLowerCase().includes(search.toLowerCase()) ||
      d.nodal_center_name.toLowerCase().includes(search.toLowerCase()) ||
      d.nodal_center_state.toLowerCase().includes(search.toLowerCase()) ||
      d.trophy_title.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getTrophyColor = (trophy: SihTrophyTitle) => {
    if (trophy.includes("1st Prize") || trophy.includes("Joint Winner")) {
      return "bg-amber-500/20 text-amber-400 border-amber-500/40";
    }
    if (trophy.includes("1st Runner Up")) {
      return "bg-slate-300/20 text-slate-300 border-slate-300/40";
    }
    if (trophy.includes("AICTE Special")) {
      return "bg-purple-500/20 text-purple-400 border-purple-500/40";
    }
    return "bg-blue-500/20 text-blue-400 border-blue-500/40";
  };

  const getStatusBadge = (status: SihFinaleStatus) => {
    switch (status) {
      case "Completed & Certified":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "Sprint Ongoing":
        return "bg-orange-500/20 text-orange-400 border-orange-500/40";
      default:
        return "bg-blue-500/20 text-blue-400 border-blue-500/40";
    }
  };

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" />
              <span>National Grand Finale Dossiers & Awards</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              36-Hour Non-Stop Hackathon Nodal Centers, Ministry Travel Subsidies, and Cash Trophies
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-xs px-2.5 py-1 font-semibold">
              {filteredDossiers.length} Grand Finale Squads
            </Badge>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by team, nodal center, state, or trophy..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background/50 border-border/60 text-sm h-9"
            />
          </div>

          <div className="flex rounded-lg border border-border/60 p-0.5 bg-background/50 text-xs">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1 rounded-md transition-colors font-medium ${
                  selectedStatus === st
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5">
        {filteredDossiers.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-border/60 rounded-xl bg-background/30">
            <Trophy className="h-10 w-10 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">No Grand Finale dossiers found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Teams selected after national evaluation will appear here with assigned nodal centers.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredDossiers.map((dossier) => (
              <div
                key={dossier.id}
                className="rounded-xl border border-border/60 bg-gradient-to-r from-amber-950/20 via-background/40 to-background/30 hover:border-amber-500/40 transition-all p-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs font-mono font-bold px-2 py-0.5">
                        {dossier.dossier_code}
                      </Badge>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs font-mono px-2 py-0.5">
                        Team: {dossier.team_code}
                      </Badge>
                      <Badge
                        className={`text-xs px-2.5 py-0.5 font-semibold border ${getStatusBadge(
                          dossier.status
                        )}`}
                      >
                        {dossier.status}
                      </Badge>

                      {dossier.national_rank && (
                        <Badge className="bg-amber-500 text-slate-950 font-extrabold text-xs px-2 py-0.5 flex items-center gap-1 shadow-sm">
                          <Trophy className="h-3 w-3" />
                          Rank #{dossier.national_rank}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      <h3 className="text-base font-bold text-foreground hover:text-amber-400 transition-colors">
                        {dossier.team_name}
                      </h3>
                      <Badge
                        className={`text-xs px-2.5 py-0.5 font-bold border ${getTrophyColor(
                          dossier.trophy_title
                        )}`}
                      >
                        {dossier.trophy_title}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-rose-400" />
                        <span>Nodal Center: <strong className="text-foreground">{dossier.nodal_center_name}</strong> ({dossier.nodal_center_state})</span>
                      </span>
                    </div>

                    {/* Financial Metrics Strip */}
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                      <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-1 text-emerald-400 font-semibold">
                        <DollarSign className="h-3.5 w-3.5" />
                        <span>Prize Award: ₹{dossier.prize_awarded_amount.toLocaleString("en-IN")}</span>
                      </div>

                      <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg px-2.5 py-1 text-blue-400 font-medium">
                        <Plane className="h-3.5 w-3.5" />
                        <span>Ministry Travel Grant: ₹{dossier.travel_grant_amount.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    <div className="pt-1 text-[11px] font-mono text-muted-foreground/80 flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Tamper-Proof Verification Hash: {dossier.verification_hash.slice(0, 24)}...</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-row lg:flex-col gap-2 shrink-0 justify-end pt-2 lg:pt-0">
                    {onVerifyQr && (
                      <Button
                        size="sm"
                        onClick={() => onVerifyQr(dossier)}
                        className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3"
                      >
                        <QrCode className="h-3.5 w-3.5 mr-1" />
                        Verify AICTE QR
                      </Button>
                    )}
                    {dossier.travel_grant_amount > 0 && onDisburseTravelGrant && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDisburseTravelGrant(dossier)}
                        className="text-xs h-8 px-3 border-border/60 hover:border-blue-500/40 text-blue-400"
                      >
                        <Plane className="h-3.5 w-3.5 mr-1" />
                        Travel Grant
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
