"use client";

import React from "react";
import { IndiaAiAikoshDataset } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database, Globe, Download, Plus, Languages } from "lucide-react";

interface Props {
  datasets: IndiaAiAikoshDataset[];
  onPublishClick?: () => void;
}

export function IndiaAiAikoshDatasetsCard({ datasets, onPublishClick }: Props) {
  return (
    <Card className="border-slate-800/80 bg-card/80 backdrop-blur">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-500" />
            AIKosh Sovereign Dataset &amp; Bhashini Corpus Registry
          </CardTitle>
          <CardDescription>
            Institutional open datasets licensed under India Open Government License (IODL) for Indic NLP &amp; Vision
          </CardDescription>
        </div>
        {onPublishClick && (
          <Button size="sm" onClick={onPublishClick} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Publish to AIKosh
          </Button>
        )}
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {datasets.map((ds) => (
          <div
            key={ds.id}
            className="rounded-lg border border-border/70 bg-muted/30 p-3.5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-emerald-500">
                {ds.dataset_code}
              </span>
              <Badge
                className={`text-[11px] ${
                  ds.registry_status === "Published on AIKosh"
                    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                    : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                }`}
              >
                <Globe className="w-3 h-3 mr-1 inline" />
                {ds.registry_status}
              </Badge>
            </div>

            <div className="font-medium text-sm">{ds.title}</div>
            <div className="text-xs text-muted-foreground">{ds.domain_sector}</div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-1">
              <span className="flex items-center gap-1">
                <Languages className="w-3 h-3 text-cyan-400" />
                {ds.indic_languages_supported}
              </span>
              <span>{ds.records_count.toLocaleString()} records</span>
              <span className="flex items-center gap-1">
                <Download className="w-3 h-3 text-indigo-400" />
                {ds.downloads_count.toLocaleString()} pulls
              </span>
            </div>
            <div className="text-[11px] font-mono text-muted-foreground">{ds.license_type}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
