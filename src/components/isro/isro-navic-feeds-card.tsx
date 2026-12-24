"use client";

import React from "react";
import { IsroNavicBhuvanFeed, IsroFeedStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Radio, Plus, ShieldCheck } from "lucide-react";

interface Props {
  feeds: IsroNavicBhuvanFeed[];
  onRegisterClick?: () => void;
  onUpdateStatus?: (feedCode: string, status: IsroFeedStatus) => void;
}

export function IsroNavicFeedsCard({ feeds, onRegisterClick, onUpdateStatus }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Radio className="w-4 h-4 text-sky-500" />
            NavIC (IRNSS) &amp; NRSC Bhuvan Geospatial Feeds
          </CardTitle>
          <CardDescription>
            Dual-frequency L5/S-Band campus GNSS receivers, Bhuvan GIS layers &amp; MOSDAC telemetry
          </CardDescription>
        </div>
        {onRegisterClick && (
          <Button size="sm" onClick={onRegisterClick} className="bg-sky-600 hover:bg-sky-700 text-white">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add NavIC Feed
          </Button>
        )}
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {feeds.map((feed) => (
          <div
            key={feed.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-sky-500">
                {feed.feed_code}
              </span>
              <Badge
                className={`text-[11px] ${
                  feed.feed_status === "NavIC Lock Synchronized"
                    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                    : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                }`}
              >
                <ShieldCheck className="w-3 h-3 mr-1 inline" />
                {feed.feed_status}
              </Badge>
            </div>

            <div className="font-medium text-sm">{feed.station_name}</div>
            <div className="text-xs text-muted-foreground">{feed.geospatial_stream}</div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-1">
              <span className="text-sky-400 font-medium">
                SNR: {feed.carrier_snr_dbhz} dB-Hz
              </span>
              <span>Resolution: {feed.spatial_resolution_m} m</span>
              <span>Uptime: {feed.uptime_pct}%</span>
            </div>

            {onUpdateStatus && feed.feed_status !== "NavIC Lock Synchronized" && (
              <div className="pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onUpdateStatus(feed.feed_code, "NavIC Lock Synchronized")}
                >
                  Lock NavIC Receiver
                </Button>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
