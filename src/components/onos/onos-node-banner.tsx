"use client";

import React from "react";
import { OnosInstitutionalNode } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Globe,
  BookOpen,
  ShieldCheck,
  Server,
  Award,
  Sparkles,
  PlusCircle,
  KeyRound,
  Receipt,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";

interface OnosNodeBannerProps {
  node: OnosInstitutionalNode;
  onOpenAddResearcher?: () => void;
  onOpenSubmitApc?: () => void;
  onOpenAddPublisher?: () => void;
}

export function OnosNodeBanner({
  node,
  onOpenAddResearcher,
  onOpenSubmitApc,
  onOpenAddPublisher,
}: OnosNodeBannerProps) {
  const formattedGrant = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(node.apc_grant_sanctioned || 0);

  return (
    <Card className="border-border/60 bg-gradient-to-r from-cyan-950/30 via-background to-indigo-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-cyan-600/15 text-cyan-400 border-cyan-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                MoE &amp; INFLIBNET Centre • One Nation One Subscription (ONOS)
              </Badge>
              <Badge className="bg-indigo-500/15 text-indigo-400 border-indigo-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Server className="h-3.5 w-3.5" />
                {node.node_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {node.node_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <Globe className="h-7 w-7 text-cyan-500" />
                {node.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {node.node_code}
                </span>
                <span>•</span>
                <span>AISHE: {node.aishe_code}</span>
                <span>•</span>
                <span className="font-mono text-xs text-cyan-400">
                  IP Pool: {node.inflibnet_ip_ranges}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-cyan-500 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Nodal Librarian:</span>{" "}
                  {node.nodal_librarian_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <BookOpen className="h-4 w-4 text-indigo-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Indexed Corpus:</span>{" "}
                  {node.subscribed_publishers_count} Publishers •{" "}
                  {node.total_journals_indexed.toLocaleString("en-IN")} Journals
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <IndianRupee className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">APC Central Pool:</span>{" "}
                  {formattedGrant} Sanctioned
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenAddResearcher}
              className="bg-cyan-600 hover:bg-cyan-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <KeyRound className="h-4 w-4" />
              Provision INFED Access
            </Button>
            <Button
              onClick={onOpenSubmitApc}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Receipt className="h-4 w-4 text-emerald-400" />
              Submit APC Grant Claim
            </Button>
            <Button
              onClick={onOpenAddPublisher}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <PlusCircle className="h-4 w-4 text-indigo-400" />
              Add Publisher Pack
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
