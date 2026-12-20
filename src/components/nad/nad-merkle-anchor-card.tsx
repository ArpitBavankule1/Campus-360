"use client";

import React, { useState } from "react";
import { NadMerkleAnchor } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  KeyRound,
  QrCode,
  ShieldCheck,
  Calendar,
  PlusCircle,
} from "lucide-react";

interface NadMerkleAnchorCardProps {
  anchors: NadMerkleAnchor[];
  onCreateAnchor?: () => void;
}

export function NadMerkleAnchorCard({
  anchors,
  onCreateAnchor,
}: NadMerkleAnchorCardProps) {
  const [activeAnchorModal, setActiveAnchorModal] = useState<NadMerkleAnchor | null>(null);

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-sky-400" />
              NIC Vishwasya Blockchain Merkle Root Anchors
            </CardTitle>
            <CardDescription className="text-xs">
              Immutable batch notarizations anchoring pushed DigiLocker credentials to national blockchain nodes
            </CardDescription>
          </div>
          {onCreateAnchor && (
            <Button
              onClick={onCreateAnchor}
              size="sm"
              className="bg-sky-600 hover:bg-sky-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Seal Batch
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {anchors.map((a) => (
            <div
              key={a.id}
              className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                      {a.anchor_code}
                    </span>
                    <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">
                      {a.status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground mt-2">
                    {a.merkle_batch_id} ({a.records_count} Awards)
                  </h4>
                  <p className="text-xs text-muted-foreground">{a.anchor_network}</p>
                </div>

                <div className="p-2 rounded bg-muted/60 border border-border/40 shrink-0">
                  <QrCode className="h-9 w-9 text-foreground/80" />
                </div>
              </div>

              <div className="pt-2 border-t border-border/30 space-y-1 text-[11px] text-muted-foreground">
                <div className="truncate font-mono text-[10px]">Root: {a.merkle_root_hash}</div>
                <div className="flex items-center justify-between">
                  <span>Signed By: {a.sealed_by_officer}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(a.sealed_at).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-border/30 flex items-center justify-between">
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Immutable Vishwasya Seal
                </span>
                <Button
                  onClick={() => setActiveAnchorModal(a)}
                  size="sm"
                  variant="ghost"
                  className="text-xs h-7 px-2 text-sky-400 hover:text-sky-300 hover:bg-sky-500/10"
                >
                  Inspect Merkle QR →
                </Button>
              </div>
            </div>
          ))}
        </div>

        {activeAnchorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-md rounded-xl border border-border/70 bg-card p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-sky-400" />
                  <h3 className="text-sm font-bold text-foreground">
                    Merkle Batch Proof Verification
                  </h3>
                </div>
                <button
                  onClick={() => setActiveAnchorModal(null)}
                  className="text-muted-foreground hover:text-foreground text-xs"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col items-center py-4 space-y-3">
                <div className="p-4 bg-white rounded-lg shadow-sm border border-border/40">
                  <QrCode className="h-32 w-32 text-black" />
                </div>
                <div className="text-center space-y-1">
                  <div className="font-mono text-xs font-bold text-sky-400">
                    {activeAnchorModal.anchor_code}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {activeAnchorModal.merkle_batch_id}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {activeAnchorModal.anchor_network}
                  </div>
                </div>
              </div>

              <div className="bg-muted/40 rounded-lg p-3 text-xs space-y-1 font-mono break-all text-muted-foreground">
                <span className="font-semibold text-foreground text-[10px] block uppercase">
                  Merkle Root Payload:
                </span>
                {activeAnchorModal.qr_payload}
              </div>

              <Button
                onClick={() => setActiveAnchorModal(null)}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white text-xs h-9"
              >
                Close Proof
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
