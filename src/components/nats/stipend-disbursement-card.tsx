"use client";

import React from "react";
import { NatsStipendDisbursement } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Wallet,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  CreditCard,
  User,
} from "lucide-react";

interface StipendDisbursementCardProps {
  disbursement: NatsStipendDisbursement;
  onSelect?: (disbursement: NatsStipendDisbursement) => void;
}

export function StipendDisbursementCard({
  disbursement,
  onSelect,
}: StipendDisbursementCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "DBT_Credited":
        return (
          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[11px] font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            DBT Direct Credited
          </Badge>
        );
      case "Industry_Credited":
        return (
          <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[11px] font-semibold flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" />
            Industry Share Paid
          </Badge>
        );
      default:
        return (
          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[11px] font-semibold flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Pending Approval
          </Badge>
        );
    }
  };

  return (
    <Card
      onClick={() => onSelect && onSelect(disbursement)}
      className="border-border/60 bg-card hover:bg-accent/10 transition-colors shadow-sm flex flex-col justify-between cursor-pointer group"
    >
      <CardContent className="p-5 space-y-4">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {disbursement.disbursement_code}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {disbursement.pay_month_year}
              </span>
            </div>
            <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors flex items-center gap-1.5">
              <User className="h-4 w-4 text-primary shrink-0" />
              {disbursement.student_name || "Apprentice Scholar"}
            </h3>
          </div>
          <div>{getStatusBadge(disbursement.disbursement_status)}</div>
        </div>

        {/* Establishment & Attendance */}
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 text-blue-400" />
              Establishment:
            </span>
            <span className="font-medium text-foreground">{disbursement.establishment_name}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              Verified Attendance:
            </span>
            <span className="font-medium text-foreground">{disbursement.attendance_days} Days (100% Present)</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <CreditCard className="h-3.5 w-3.5 text-purple-400" />
              PFMS Batch Ref:
            </span>
            <span className="font-mono text-foreground text-[11px]">{disbursement.pfms_batch_ref}</span>
          </div>
        </div>

        {/* Stipend Breakdown Box */}
        <div className="p-2.5 rounded-md bg-accent/20 border border-border/40 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-1">
              <Wallet className="h-3 w-3 text-emerald-400" />
              Total Stipend Claimed:
            </span>
            <span className="font-bold text-foreground">₹{disbursement.total_stipend_claimed.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/30">
            <span>Industry Paid: ₹{disbursement.industry_share_paid.toLocaleString()}</span>
            <span className="text-emerald-400 font-medium">DBT Subsidy: ₹{disbursement.dbt_govt_subsidy.toLocaleString()}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground/80">
          <span>Processed Date: {disbursement.processed_date}</span>
          <span className="font-mono text-[10px] text-muted-foreground">Ref: {disbursement.contract_code}</span>
        </div>
      </CardContent>
    </Card>
  );
}
