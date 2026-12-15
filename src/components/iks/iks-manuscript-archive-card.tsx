"use client";

import React from "react";
import { IksManuscriptArchive } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Library, FileText, ScanLine } from "lucide-react";

interface IksManuscriptArchiveCardProps {
  archives: IksManuscriptArchive[];
}

export function IksManuscriptArchiveCard({ archives }: IksManuscriptArchiveCardProps) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Library className="h-5 w-5 text-emerald-400" />
          <CardTitle className="text-base font-bold">
            Digitized Rare Manuscripts & Palm-Leaf Archives
          </CardTitle>
        </div>
        <Badge variant="outline" className="text-[11px]">
          {archives.length} Codices
        </Badge>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {archives.map((ms) => (
          <div
            key={ms.id}
            className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">
                    {ms.archive_code}
                  </span>
                  <Badge className="text-[10px] bg-orange-500/15 text-orange-400 border-orange-500/30">
                    {ms.era_century}
                  </Badge>
                  <Badge className="text-[10px] bg-sky-500/15 text-sky-400 border-sky-500/30">
                    {ms.access_status}
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-foreground mt-1">{ms.manuscript_title}</h4>
                <p className="text-xs text-muted-foreground">
                  {ms.script_language} • {ms.subject_discipline}
                </p>
              </div>
              <div className="text-right text-xs">
                <div className="font-bold text-emerald-400">{ms.ocr_transcribed_pct}% OCR</div>
                <div className="text-muted-foreground">{ms.digitization_dpi} DPI Scan</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/30">
              <span className="flex items-center gap-1">
                <FileText className="h-3.5 w-3.5 text-amber-400" /> {ms.folio_count} Folios Preserved
              </span>
              <span className="flex items-center gap-1 text-sky-400">
                <ScanLine className="h-3.5 w-3.5" /> High-Res Sanskrit OCR
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
