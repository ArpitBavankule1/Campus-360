"use client";

import React, { useState } from "react";
import { NadEmployerVerification } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ShieldCheck,
  Search,
  Calendar,
  PlusCircle,
} from "lucide-react";

interface NadEmployerVerificationsCardProps {
  verifications: NadEmployerVerification[];
  onRecordVerification?: () => void;
}

export function NadEmployerVerificationsCard({
  verifications,
  onRecordVerification,
}: NadEmployerVerificationsCardProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVerifs = verifications.filter((v) => {
    return (
      searchQuery.trim() === "" ||
      v.verifier_organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.nad_uri.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.audit_code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-400" />
              Employer, UPSC &amp; WES Credential Verification Audits
            </CardTitle>
            <CardDescription className="text-xs">
              Real-time API Setu pull logs from recruiters, statutory commissions &amp; international evaluators
            </CardDescription>
          </div>
          {onRecordVerification && (
            <Button
              onClick={onRecordVerification}
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Run Audit
            </Button>
          )}
        </div>

        <div className="pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search organization, student name, or NAD URI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredVerifs.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No verification audit logs found.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredVerifs.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {v.audit_code}
                    </span>
                    <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                      {v.verification_result}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(v.verified_at).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-foreground">{v.verifier_organization}</h4>
                <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-2">
                  <span>Scholar: {v.student_name}</span>
                  <span>•</span>
                  <span className="font-mono text-sky-400">{v.nad_uri}</span>
                  <span>•</span>
                  <span>{v.verification_channel}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
