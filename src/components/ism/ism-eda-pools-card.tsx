"use client";

import React from "react";
import { IsmEdaLicensePool, IsmLicensePoolStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, Activity, Plus, CheckCircle2 } from "lucide-react";

interface Props {
  pools: IsmEdaLicensePool[];
  onProvisionClick?: () => void;
  onUpdateStatus?: (poolCode: string, status: IsmLicensePoolStatus) => void;
}

export function IsmEdaPoolsCard({ pools, onProvisionClick, onUpdateStatus }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-500" />
            ChipIN Center EDA Software License Pools
          </CardTitle>
          <CardDescription>
            Synopsys, Cadence, Siemens Calibre &amp; OpenLane Sky130 PDK floating license telemetry
          </CardDescription>
        </div>
        {onProvisionClick && (
          <Button size="sm" onClick={onProvisionClick} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Provision EDA Pool
          </Button>
        )}
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {pools.map((pool) => {
          const pct =
            pool.seats_licensed > 0
              ? Math.min(100, Math.round((pool.seats_in_use / pool.seats_licensed) * 100))
              : 0;

          return (
            <div
              key={pool.id}
              className="rounded-lg border border-border/70 bg-muted/30 p-3.5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-emerald-500">
                  {pool.pool_code}
                </span>
                <Badge
                  className={`text-[11px] ${
                    pool.pool_status === "License Server Online"
                      ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                      : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                  }`}
                >
                  <Activity className="w-3 h-3 mr-1 inline" />
                  {pool.pool_status}
                </Badge>
              </div>

              <div className="font-medium text-sm">{pool.tool_suite_name}</div>
              <div className="text-xs text-muted-foreground">
                {pool.eda_vendor} · {pool.target_process_node}
              </div>
              <div className="text-[11px] font-mono text-muted-foreground truncate">
                Daemon: {pool.license_server_uri}
              </div>

              <div className="pt-1">
                <div className="flex justify-between text-[11px] text-muted-foreground mb-1">
                  <span>Floating Seats</span>
                  <span>
                    {pool.seats_in_use} / {pool.seats_licensed} seats ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {onUpdateStatus && pool.pool_status !== "License Server Online" && (
                <div className="pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onUpdateStatus(pool.pool_code, "License Server Online")}
                  >
                    <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-500" />
                    Bring Online
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
