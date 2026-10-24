"use client";

import React from "react";
import { UbaInstitutionalProfile } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sprout,
  ShieldCheck,
  TrendingUp,
  Landmark,
  PlusCircle,
  Building2,
  CheckCircle2,
  Wallet,
  Phone,
  Mail,
  Home,
  Users,
} from "lucide-react";

interface UbaProfileBannerProps {
  profile: UbaInstitutionalProfile;
  onOpenAdoptVillage?: () => void;
  onOpenProjectModal?: () => void;
}

export function UbaProfileBanner({
  profile,
  onOpenAdoptVillage,
  onOpenProjectModal,
}: UbaProfileBannerProps) {
  const utilizationRate =
    profile.grant_sanctioned_lakhs > 0
      ? Math.round(
          (profile.grant_utilized_lakhs / profile.grant_sanctioned_lakhs) * 100
        )
      : 0;

  return (
    <Card className="border-border/60 bg-gradient-to-r from-emerald-950/20 via-background to-amber-950/20 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Institutional Metadata & Header Badges */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-emerald-600/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sprout className="h-3.5 w-3.5" />
                Ministry of Education • Unnat Bharat Abhiyan (UBA 2.0)
              </Badge>
              <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                PI Code: {profile.uba_pi_code}
              </Badge>
              <Badge className="bg-cyan-500/15 text-cyan-400 border-cyan-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Building2 className="h-3 w-3" />
                AISHE: {profile.aishe_code}
              </Badge>
              <Badge className="bg-purple-500/15 text-purple-400 border-purple-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Status: {profile.status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Unnat Bharat Abhiyan — Participating Institute Cell
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Higher Education Rural Transformation Gateway • Village Cluster Adoption & Tech Interventions
              </p>
            </div>

            {/* Coordinating Institutes & Coordinator Info */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <Landmark className="h-3.5 w-3.5 text-primary" />
                RCI: {profile.rci_name}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-emerald-500" />
                Coordinator: {profile.coordinator_name}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-cyan-500" />
                {profile.coordinator_email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-amber-500" />
                {profile.coordinator_phone}
              </span>
            </div>
          </div>

          {/* Quick Stats & Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <div className="flex items-center gap-3 bg-muted/40 border border-border/50 rounded-lg p-2.5 px-3.5">
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground uppercase font-medium">
                  Grant Utilization
                </p>
                <p className="text-lg font-bold text-emerald-400">
                  ₹{profile.grant_utilized_lakhs.toFixed(2)}L{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    / ₹{profile.grant_sanctioned_lakhs.toFixed(2)}L ({utilizationRate}%)
                  </span>
                </p>
              </div>
              <div className="h-8 w-px bg-border/60" />
              <div className="text-right">
                <p className="text-[11px] text-muted-foreground uppercase font-medium">
                  Adopted Villages
                </p>
                <p className="text-lg font-bold text-amber-400">
                  {profile.active_adopted_villages}{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    / {profile.allocated_cluster_size} Cluster
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onOpenAdoptVillage}
                className="gap-1.5 text-xs border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
              >
                <Home className="h-3.5 w-3.5" />
                Adopt Village
              </Button>
              <Button
                size="sm"
                onClick={onOpenProjectModal}
                className="gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Submit SEG Project
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
