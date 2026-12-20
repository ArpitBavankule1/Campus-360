"use client";

import React from "react";
import { NadAwardTemplate } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, CheckCircle2, PlusCircle } from "lucide-react";

interface NadAwardTemplatesCardProps {
  templates: NadAwardTemplate[];
  onCreateTemplate?: () => void;
}

export function NadAwardTemplatesCard({
  templates,
  onCreateTemplate,
}: NadAwardTemplatesCardProps) {
  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <FileText className="h-5 w-5 text-sky-400" />
              NAD XML Award Schemas &amp; DigiLocker Document Types
            </CardTitle>
            <CardDescription className="text-xs">
              Approved DigiLocker fetch templates across Degrees, Consolidated Marksheets, and NEP Exit Diplomas
            </CardDescription>
          </div>
          {onCreateTemplate && (
            <Button
              onClick={onCreateTemplate}
              size="sm"
              className="bg-sky-600 hover:bg-sky-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Add Schema
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  {tpl.schema_code}
                </span>
                <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                  {tpl.template_status}
                </Badge>
              </div>
              <h4 className="text-sm font-semibold text-foreground line-clamp-2">
                {tpl.award_title}
              </h4>
              <p className="text-[11px] text-muted-foreground">{tpl.doc_type_category}</p>
              <div className="pt-2 border-t border-border/30 flex items-center justify-between text-[11px]">
                <span className="font-mono text-foreground/80">{tpl.xml_schema_version}</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  {tpl.total_issued_count.toLocaleString("en-IN")} pushed
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
