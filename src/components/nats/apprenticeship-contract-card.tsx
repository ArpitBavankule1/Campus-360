"use client";

import React from "react";
import { NatsApprenticeshipContract } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  Building2,
  Calendar,
  Wallet,
  CheckCircle2,
  Clock,
  ShieldAlert,
  UserCheck,
  FileCheck,
} from "lucide-react";

interface ApprenticeshipContractCardProps {
  contract: NatsApprenticeshipContract;
  onSelect?: (contract: NatsApprenticeshipContract) => void;
}

export function ApprenticeshipContractCard({
  contract,
  onSelect,
}: ApprenticeshipContractCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return (
          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[11px] font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Active OJT
          </Badge>
        );
      case "Approved_BOAT":
        return (
          <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[11px] font-semibold flex items-center gap-1">
            <FileCheck className="h-3 w-3" />
            Approved by BOAT
          </Badge>
        );
      case "Completed":
        return (
          <Badge className="bg-purple-500/15 text-purple-400 border-purple-500/30 text-[11px] font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Completed
          </Badge>
        );
      case "Terminated":
        return (
          <Badge className="bg-rose-500/15 text-rose-400 border-rose-500/30 text-[11px] font-semibold flex items-center gap-1">
            <ShieldAlert className="h-3 w-3" />
            Terminated
          </Badge>
        );
      default:
        return (
          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[11px] font-semibold flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Submitted to BOAT
          </Badge>
        );
    }
  };

  return (
    <Card
      onClick={() => onSelect && onSelect(contract)}
      className="border-border/60 bg-card hover:bg-accent/10 transition-colors shadow-sm flex flex-col justify-between cursor-pointer group"
    >
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                {contract.contract_code}
              </span>
              <span className="text-[11px] text-muted-foreground font-mono">
                {contract.establishment_reg_no}
              </span>
            </div>
            <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-primary shrink-0" />
              {contract.establishment_name}
            </h3>
          </div>
          <div>{getStatusBadge(contract.contract_status)}</div>
        </div>

        {/* Apprentice & Discipline */}
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5 text-blue-400" />
              Apprentice Student:
            </span>
            <span className="font-medium text-foreground">{contract.student_name || "Enrolled Candidate"}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 text-purple-400" />
              Training Discipline:
            </span>
            <span className="font-medium text-foreground text-right">{contract.training_discipline}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-amber-400" />
              Timeline:
            </span>
            <span className="font-medium text-foreground">
              {contract.start_date} → {contract.end_date} ({contract.duration_months} mo)
            </span>
          </div>
        </div>

        {/* Stipend Breakdown Pill */}
        <div className="p-2.5 rounded-md bg-accent/20 border border-border/40 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-1">
              <Wallet className="h-3 w-3 text-emerald-400" />
              Monthly Stipend:
            </span>
            <span className="font-bold text-foreground">₹{contract.total_stipend_monthly.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/30">
            <span>Industry: ₹{contract.industry_stipend_monthly.toLocaleString()}</span>
            <span className="text-emerald-400 font-medium">MoE DBT: ₹{contract.govt_dbt_share_monthly.toLocaleString()}</span>
          </div>
        </div>

        {/* Mentor & Approval Footnote */}
        <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground/80">
          <span className="truncate max-w-[200px]">Mentor: {contract.industry_mentor_name}</span>
          <span className="font-mono text-[10px]">{contract.boat_approval_ref}</span>
        </div>
      </CardContent>
    </Card>
  );
}
