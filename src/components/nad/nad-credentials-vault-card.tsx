"use client";

import React, { useState } from "react";
import { NadPushedCredential, NadCredentialSyncStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Award,
  Search,
  CheckCircle2,
  PlusCircle,
  Hash,
} from "lucide-react";

interface NadCredentialsVaultCardProps {
  credentials: NadPushedCredential[];
  onPushCredential?: () => void;
  onSyncNow?: (nadUri: string) => void;
}

const STATUSES: { label: string; value: NadCredentialSyncStatus | "ALL" }[] = [
  { label: "All Records", value: "ALL" },
  { label: "Synced to DigiLocker", value: "Synced to DigiLocker Vault" },
  { label: "Queued Push", value: "Queued for Batch Push" },
];

export function NadCredentialsVaultCard({
  credentials,
  onPushCredential,
  onSyncNow,
}: NadCredentialsVaultCardProps) {
  const [selectedStatus, setSelectedStatus] = useState<NadCredentialSyncStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCreds = credentials.filter((c) => {
    const matchesStatus = selectedStatus === "ALL" || c.sync_status === selectedStatus;
    const matchesSearch =
      searchQuery.trim() === "" ||
      c.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nad_uri.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.roll_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.apaar_id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-emerald-400" />
              Pushed DigiLocker &amp; APAAR Student Credentials Vault
            </CardTitle>
            <CardDescription className="text-xs">
              Tamper-evident NAD URIs linked to student APAAR IDs and SHA-256 Merkle batches
            </CardDescription>
          </div>
          {onPushCredential && (
            <Button
              onClick={onPushCredential}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Push Award
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search student, NAD URI, roll number, or APAAR ID..."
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
        {filteredCreds.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No pushed NAD credentials match your filter criteria.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredCreds.map((c) => (
              <div
                key={c.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2.5"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{c.student_name}</span>
                      <span className="font-mono text-[11px] text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                        {c.nad_uri}
                      </span>
                      <Badge
                        className={`text-[10px] ${
                          c.sync_status === "Synced to DigiLocker Vault"
                            ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                        }`}
                      >
                        {c.sync_status}
                      </Badge>
                    </div>
                    <p className="text-xs text-foreground/90 font-medium">
                      {c.program_name} ({c.graduation_year}) • {c.cgpa_or_grade}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground">
                      <span>Roll: {c.roll_number}</span>
                      <span>•</span>
                      <span className="font-mono">APAAR: {c.apaar_id}</span>
                      <span>•</span>
                      <span>{c.merkle_batch_id}</span>
                    </div>
                  </div>

                  {onSyncNow && c.sync_status !== "Synced to DigiLocker Vault" && (
                    <Button
                      onClick={() => onSyncNow(c.nad_uri)}
                      size="sm"
                      className="bg-sky-600 hover:bg-sky-700 text-white text-xs h-8 px-3 shrink-0"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                      Sync Now
                    </Button>
                  )}
                </div>

                <div className="pt-2 border-t border-border/30 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span className="font-mono flex items-center gap-1">
                    <Hash className="h-2.5 w-2.5" />
                    SHA-256: {c.sha256_digest}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
