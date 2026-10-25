"use client";

import React from "react";
import { NatsInstitutionalProfile } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  ShieldCheck,
  TrendingUp,
  Landmark,
  PlusCircle,
  Building2,
  CheckCircle2,
  Wallet,
  Phone,
  Mail,
  Users,
  Award,
} from "lucide-react";

interface NatsProfileBannerProps {
  profile: NatsInstitutionalProfile;
  onOpenRegisterStudent?: () => void;
  onOpenContractModal?: () => void;
}

export function NatsProfileBanner({
  profile,
  onOpenRegisterStudent,
  onOpenContractModal,
}: NatsProfileBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-blue-950/25 via-background to-indigo-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Institutional Metadata & Header Badges */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-blue-600/15 text-blue-400 border-blue-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" />
                Ministry of Education • NATS 2.0 Apprenticeship Gateway
              </Badge>
              <Badge className="bg-indigo-500/15 text-indigo-400 border-indigo-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                NATS ID: {profile.nats_institution_code}
              </Badge>
              <Badge className="bg-cyan-500/15 text-cyan-400 border-cyan-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Building2 className="h-3 w-3" />
                AISHE: {profile.aishe_code}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Status: {profile.portal_status}
              </Badge>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <span>National Apprenticeship Training Scheme (NATS 2.0)</span>
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="flex items-center gap-1 font-medium text-foreground/90">
                  <Landmark className="h-3.5 w-3.5 text-blue-400" />
                  {profile.boat_region}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                  {profile.nodal_officer_email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                  {profile.nodal_officer_phone}
                </span>
                <span className="text-xs text-muted-foreground/80">
                  Nodal: {profile.nodal_officer_name}
                </span>
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            {onOpenRegisterStudent && (
              <Button
                onClick={onOpenRegisterStudent}
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center gap-1.5"
              >
                <PlusCircle className="h-4 w-4" />
                Register Student
              </Button>
            )}
            {onOpenContractModal && (
              <Button
                onClick={onOpenContractModal}
                variant="outline"
                className="border-indigo-500/30 hover:bg-indigo-500/10 text-indigo-300 flex items-center gap-1.5"
              >
                <Award className="h-4 w-4" />
                New Contract
              </Button>
            )}
          </div>
        </div>

        {/* Metric Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-5 border-t border-border/40">
          <div className="p-3 rounded-lg bg-card/60 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="h-3.5 w-3.5 text-blue-400" />
              <span>Enrolled Students</span>
            </div>
            <div className="text-xl font-bold text-foreground mt-1">
              {profile.enrolled_students_count}
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">NATS Verified Dossiers</div>
          </div>

          <div className="p-3 rounded-lg bg-card/60 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Briefcase className="h-3.5 w-3.5 text-indigo-400" />
              <span>Active Contracts</span>
            </div>
            <div className="text-xl font-bold text-indigo-400 mt-1">
              {profile.active_contracts_count}
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">Approved by BOAT</div>
          </div>

          <div className="p-3 rounded-lg bg-card/60 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Building2 className="h-3.5 w-3.5 text-purple-400" />
              <span>Partner Industries</span>
            </div>
            <div className="text-xl font-bold text-foreground mt-1">
              {profile.partner_industries_count}
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">Empanelled Establishments</div>
          </div>

          <div className="p-3 rounded-lg bg-card/60 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Wallet className="h-3.5 w-3.5 text-emerald-400" />
              <span>DBT Disbursed</span>
            </div>
            <div className="text-xl font-bold text-emerald-400 mt-1">
              ₹{profile.total_dbt_disbursed_lakhs}L
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">Govt Direct Transfer</div>
          </div>

          <div className="p-3 rounded-lg bg-card/60 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5 text-cyan-400" />
              <span>Compliance Score</span>
            </div>
            <div className="text-xl font-bold text-cyan-400 mt-1">
              {profile.compliance_score}%
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">BOAT Audit Rating</div>
          </div>

          <div className="p-3 rounded-lg bg-card/60 border border-border/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Award className="h-3.5 w-3.5 text-amber-400" />
              <span>Category</span>
            </div>
            <div className="text-sm font-bold text-foreground mt-1 truncate">
              HEI Institute
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">NEP 2020 Embedded</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
