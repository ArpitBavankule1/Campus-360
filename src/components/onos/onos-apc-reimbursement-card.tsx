"use client";

import React, { useState } from "react";
import { OnosApcReimbursement, OnosApcDisbursementStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Receipt,
  Search,
  CheckCircle2,
  PlusCircle,
  ExternalLink,
  TrendingUp,
} from "lucide-react";

interface OnosApcReimbursementCardProps {
  reimbursements: OnosApcReimbursement[];
  onSubmitClaim?: () => void;
  onApproveClaim?: (claimCode: string) => void;
}

const STATUSES: { label: string; value: OnosApcDisbursementStatus | "ALL" }[] = [
  { label: "All Claims", value: "ALL" },
  { label: "Paid via Central Pool", value: "Approved & Paid via ONOS Central Pool" },
  { label: "Under INFLIBNET Audit", value: "Under INFLIBNET Audit" },
  { label: "Submitted", value: "Submitted by Author" },
];

export function OnosApcReimbursementCard({
  reimbursements,
  onSubmitClaim,
  onApproveClaim,
}: OnosApcReimbursementCardProps) {
  const [selectedStatus, setSelectedStatus] = useState<OnosApcDisbursementStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClaims = reimbursements.filter((c) => {
    const matchesStatus =
      selectedStatus === "ALL" || c.disbursement_status === selectedStatus;
    const matchesSearch =
      searchQuery.trim() === "" ||
      c.paper_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.apc_claim_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.journal_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.doi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: OnosApcDisbursementStatus) => {
    switch (status) {
      case "Approved & Paid via ONOS Central Pool":
        return (
          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
            Central Pool Paid
          </Badge>
        );
      case "Under INFLIBNET Audit":
        return (
          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">
            INFLIBNET Audit
          </Badge>
        );
      default:
        return (
          <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">
            Submitted
          </Badge>
        );
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Receipt className="h-5 w-5 text-emerald-500" />
              Open-Access Article Processing Charge (APC) Central Pool Ledger
            </CardTitle>
            <CardDescription className="text-xs">
              Government of India ONOS APC reimbursement tracking for Q1 Scopus / Nature / IEEE Gold Open-Access publications
            </CardDescription>
          </div>
          {onSubmitClaim && (
            <Button
              onClick={onSubmitClaim}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Submit APC Claim
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search paper title, author, DOI, journal, or claim code..."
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
        {filteredClaims.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No APC reimbursement claims match your filters.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredClaims.map((claim) => {
              const formattedApc = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(claim.apc_amount_inr);

              return (
                <div
                  key={claim.id}
                  className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2.5"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          {claim.apc_claim_code}
                        </span>
                        {claim.q1_quartile_verified && (
                          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">
                            Q1 Quartile Verified
                          </Badge>
                        )}
                        {getStatusBadge(claim.disbursement_status)}
                      </div>

                      <h4 className="text-sm font-semibold text-foreground">{claim.paper_title}</h4>
                      <p className="text-xs text-cyan-400 font-medium">
                        {claim.journal_name} ({claim.publisher_name})
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                        <span>Lead Author: {claim.author_name}</span>
                        <span>•</span>
                        <span className="font-mono flex items-center gap-1 text-foreground/80">
                          DOI: {claim.doi}
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="text-base font-bold text-foreground flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1 text-emerald-500" />
                        {formattedApc}
                      </div>
                      {onApproveClaim &&
                        claim.disbursement_status !== "Approved & Paid via ONOS Central Pool" && (
                          <Button
                            onClick={() => onApproveClaim(claim.apc_claim_code)}
                            size="sm"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-7 px-2.5"
                          >
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Approve Central Disbursement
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
