"use client";

import React, { useState } from "react";
import { NspPfmsDbtDisbursement, NspPfmsStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DollarSign,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Landmark,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Building2,
  PlusCircle,
  Receipt,
} from "lucide-react";

interface NspPfmsDisbursementCardProps {
  disbursements: NspPfmsDbtDisbursement[];
  onNewDisbursement?: () => void;
}

const STATUSES: { label: string; value: NspPfmsStatus | "ALL" }[] = [
  { label: "All Disbursements", value: "ALL" },
  { label: "Credited (APBS)", value: "Credited via PFMS DBT" },
  { label: "Payment Initiated", value: "Payment Initiated" },
  { label: "Seeding Failure", value: "Aadhaar Seeding Failure" },
];

export function NspPfmsDisbursementCard({
  disbursements,
  onNewDisbursement,
}: NspPfmsDisbursementCardProps) {
  const [selectedStatus, setSelectedStatus] = useState<NspPfmsStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDisbursements = disbursements.filter((d) => {
    const matchesStatus =
      selectedStatus === "ALL" || d.pfms_status === selectedStatus;
    const matchesSearch =
      searchQuery.trim() === "" ||
      d.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.transaction_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.utr_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.application_id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalDisbursed = filteredDisbursements.reduce(
    (acc, d) => acc + (d.pfms_status === "Credited via PFMS DBT" ? d.disbursed_amount : 0),
    0
  );
  const totalCentral = filteredDisbursements.reduce((acc, d) => acc + d.central_share_amount, 0);
  const totalState = filteredDisbursements.reduce((acc, d) => acc + d.state_share_amount, 0);

  const getStatusBadge = (status: NspPfmsStatus) => {
    switch (status) {
      case "Credited via PFMS DBT":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">Credited (APBS)</Badge>;
      case "Payment Initiated":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">Initiated</Badge>;
      default:
        return <Badge className="bg-red-500/15 text-red-400 border-red-500/30 text-[10px]">Seeding Failure</Badge>;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Receipt className="h-5 w-5 text-emerald-500" />
              PFMS Direct Benefit Transfer (DBT) Tracker
            </CardTitle>
            <CardDescription className="text-xs">
              Real-time Public Financial Management System (PFMS) settlement logs with Aadhaar Payment Bridge (APBS)
            </CardDescription>
          </div>
          <Button
            onClick={onNewDisbursement}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Simulate PFMS Credit
          </Button>
        </div>

        {/* Financial KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
            <span className="text-[10px] uppercase font-semibold text-emerald-500 tracking-wider block">
              Total Successfully Credited
            </span>
            <span className="text-lg font-bold text-foreground">
              {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalDisbursed)}
            </span>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
            <span className="text-[10px] uppercase font-semibold text-blue-400 tracking-wider block">
              Central Govt Share (60%)
            </span>
            <span className="text-lg font-bold text-foreground">
              {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalCentral)}
            </span>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
            <span className="text-[10px] uppercase font-semibold text-purple-400 tracking-wider block">
              State Govt Share (40%)
            </span>
            <span className="text-lg font-bold text-foreground">
              {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(totalState)}
            </span>
          </div>
        </div>

        {/* Search & Status Filters */}
        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search student, transaction ID, UTR number, or application ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {STATUSES.map((st) => (
              <button
                key={st.value}
                onClick={() => setSelectedStatus(st.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedStatus === st.value
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredDisbursements.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No PFMS disbursements found matching your filter criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredDisbursements.map((d) => {
              const formattedDisbursed = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(d.disbursed_amount);

              const formattedCentral = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(d.central_share_amount);

              const formattedState = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(d.state_share_amount);

              return (
                <div
                  key={d.id}
                  className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-foreground">
                          {d.student_name}
                        </span>
                        <span className="font-mono text-[11px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                          {d.application_id}
                        </span>
                        {getStatusBadge(d.pfms_status)}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground pt-0.5">
                        <span className="font-mono text-foreground/80">Txn: {d.transaction_id}</span>
                        <span>•</span>
                        <span className="font-mono text-emerald-400 font-semibold">UTR: {d.utr_number}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-base font-bold text-foreground flex items-center justify-end">
                        <TrendingUp className="h-4 w-4 mr-1 text-emerald-500" />
                        {formattedDisbursed}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        Central: {formattedCentral} | State: {formattedState}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                      PFMS Settlement (APBS Mode)
                    </span>
                    <span>
                      Credited Date: {new Date(d.disbursement_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </span>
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
