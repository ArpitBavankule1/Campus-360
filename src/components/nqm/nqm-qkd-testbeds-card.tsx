"use client";

import React from "react";
import { NqmQkdTestbedLink, NqmLinkStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Radio, Plus, ShieldCheck } from "lucide-react";

interface Props {
  links: NqmQkdTestbedLink[];
  onProvisionClick?: () => void;
  onUpdateStatus?: (linkCode: string, status: NqmLinkStatus) => void;
}

export function NqmQkdTestbedsCard({ links, onProvisionClick, onUpdateStatus }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-500" />
            Quantum Key Distribution (QKD) &amp; Entangled Link Testbeds
          </CardTitle>
          <CardDescription>
            BB84 decoy-state dark fiber, E91 entanglement relays &amp; ISRO-NQM optical security telemetry
          </CardDescription>
        </div>
        {onProvisionClick && (
          <Button size="sm" onClick={onProvisionClick} className="bg-cyan-600 hover:bg-cyan-700 text-white">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Provision QKD Link
          </Button>
        )}
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {links.map((link) => (
          <div
            key={link.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-cyan-500">
                {link.link_code}
              </span>
              <Badge
                className={`text-[11px] ${
                  link.link_status === "Entangled Link Locked"
                    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                    : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                }`}
              >
                <ShieldCheck className="w-3 h-3 mr-1 inline" />
                {link.link_status}
              </Badge>
            </div>

            <div className="font-medium text-sm">{link.corridor_name}</div>
            <div className="text-xs text-muted-foreground">{link.qkd_protocol}</div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-1">
              <span>Distance: {link.optical_distance_km} km</span>
              <span className="text-cyan-400 font-medium">
                Key Rate: {link.secret_key_rate_kbps} kbps
              </span>
              <span>QBER: {link.qber_pct}%</span>
            </div>

            {onUpdateStatus && link.link_status !== "Entangled Link Locked" && (
              <div className="pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onUpdateStatus(link.link_code, "Entangled Link Locked")}
                >
                  Lock Entangled Link
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
