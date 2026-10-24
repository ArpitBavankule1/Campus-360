"use client";

import React from "react";
import { UbaGrantAllocation } from "@/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Landmark,
  CheckCircle2,
  Calendar,
  FileCheck2,
  DollarSign,
  ArrowUpRight,
} from "lucide-react";

interface GrantAllocationCardProps {
  grants: UbaGrantAllocation[];
}

export function GrantAllocationCard({ grants }: GrantAllocationCardProps) {
  const totalDisbursed = grants.reduce((acc, g) => acc + g.disbursed_amount_lakhs, 0);
  const totalSpent = grants.reduce((acc, g) => acc + g.spent_amount_lakhs, 0);

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Landmark className="h-5 w-5 text-emerald-500" />
              UBA Grants & Central Seed Fund Allocations
            </CardTitle>
            <CardDescription>
              Disbursement ledger for baseline surveying grants, SEG tech development, and District Magistrate convergence
            </CardDescription>
          </div>
          <div className="flex items-center gap-4 bg-muted/30 border border-border/50 rounded-lg p-2.5 px-4 text-xs">
            <div>
              <p className="text-muted-foreground uppercase text-[10px]">Total Disbursed</p>
              <p className="font-bold text-emerald-400 text-sm">₹{totalDisbursed.toFixed(2)} Lakhs</p>
            </div>
            <div className="h-6 w-px bg-border/60" />
            <div>
              <p className="text-muted-foreground uppercase text-[10px]">Total Utilized</p>
              <p className="font-bold text-foreground text-sm">₹{totalSpent.toFixed(2)} Lakhs</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 text-muted-foreground bg-muted/20">
                <th className="py-2.5 px-3 font-semibold">Grant Code & Scheme Category</th>
                <th className="py-2.5 px-3 font-semibold">Sanction Order Ref</th>
                <th className="py-2.5 px-3 font-semibold">Sanction Date</th>
                <th className="py-2.5 px-3 font-semibold">Disbursed (₹ L)</th>
                <th className="py-2.5 px-3 font-semibold">Spent (₹ L)</th>
                <th className="py-2.5 px-3 font-semibold">PFMS Payment Ref</th>
                <th className="py-2.5 px-3 font-semibold text-right">GFR 12-A UC Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {grants.map((grant) => (
                <tr key={grant.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3">
                    <span className="font-semibold text-foreground font-mono">{grant.grant_code}</span>
                    <Badge variant="outline" className="text-[9px] block w-fit mt-1 border-border/50 font-medium">
                      {grant.scheme_category.replace(/_/g, " ")}
                    </Badge>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-muted-foreground font-mono text-[11px]">{grant.sanction_order_ref}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {grant.sanction_date}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-emerald-400">
                    ₹{grant.disbursed_amount_lakhs.toFixed(2)}L
                  </td>
                  <td className="py-3 px-3 font-medium text-foreground">
                    ₹{grant.spent_amount_lakhs.toFixed(2)}L
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-muted-foreground">
                    {grant.pfms_payment_ref}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Badge
                      variant="outline"
                      className={
                        grant.uc_submission_status === "Audited" || grant.uc_submission_status === "Accepted"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/30 text-[10px]"
                      }
                    >
                      <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
                      {grant.uc_submission_status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
