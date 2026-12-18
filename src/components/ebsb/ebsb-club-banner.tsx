"use client";

import React from "react";
import { EbsbInstitutionalClub } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Theater,
  Users,
  ShieldCheck,
  Languages,
  Award,
  Sparkles,
  PlusCircle,
  MapPin,
  CheckCircle2,
  Calendar,
} from "lucide-react";

interface EbsbClubBannerProps {
  club: EbsbInstitutionalClub;
  onOpenEnrollDelegate?: () => void;
  onOpenCreateEvent?: () => void;
  onOpenAddPhrase?: () => void;
}

export function EbsbClubBanner({
  club,
  onOpenEnrollDelegate,
  onOpenCreateEvent,
  onOpenAddPhrase,
}: EbsbClubBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-rose-950/30 via-background to-amber-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-rose-600/15 text-rose-400 border-rose-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Ministry of Education • Ek Bharat Shreshtha Bharat (EBSB) &amp; Yuva Sangam
              </Badge>
              <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {club.home_state} ↔ {club.paired_state}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {club.club_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <Theater className="h-7 w-7 text-rose-500" />
                {club.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {club.club_code}
                </span>
                <span>•</span>
                <span>Paired Nodal Host: {club.paired_nodal_institute}</span>
                <span>•</span>
                <span className="text-amber-400 font-medium">{club.club_tier}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-rose-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Nodal Coordinator:</span>{" "}
                  {club.nodal_coordinator_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-amber-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Delegates &amp; Cohorts:</span>{" "}
                  {club.enrolled_delegates_count} Members • {club.yuva_sangam_delegations_count} Tours
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Award className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">NAAC 3.6 Extension:</span>{" "}
                  {club.naac_extension_score}% Score
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenEnrollDelegate}
              className="bg-rose-600 hover:bg-rose-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Nominate Delegate
            </Button>
            <Button
              onClick={onOpenCreateEvent}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Calendar className="h-4 w-4 text-amber-400" />
              Schedule 5-P Event
            </Button>
            <Button
              onClick={onOpenAddPhrase}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Languages className="h-4 w-4 text-emerald-400" />
              Add Bhasha Phrase
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
