"use client";

import React, { useState } from "react";
import { EbsbBhashaTranslation } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Languages,
  Search,
  Users,
  PlusCircle,
  Volume2,
} from "lucide-react";

interface EbsbBhashaSangamCardProps {
  phrases: EbsbBhashaTranslation[];
  onAddPhrase?: () => void;
}

export function EbsbBhashaSangamCard({
  phrases,
  onAddPhrase,
}: EbsbBhashaSangamCardProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPhrases = phrases.filter((p) => {
    return (
      searchQuery.trim() === "" ||
      p.english_phrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.home_state_script.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.paired_state_script.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phonetic_pronunciation.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Languages className="h-5 w-5 text-emerald-500" />
              Bhasha Sangam: Mutual Odia–Marathi Phrasebook
            </CardTitle>
            <CardDescription className="text-xs">
              Interactive pair-state linguistic bridge featuring dual-script phrases, phonetics &amp; learner counters
            </CardDescription>
          </div>
          {onAddPhrase && (
            <Button
              onClick={onAddPhrase}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Add Phrase
            </Button>
          )}
        </div>

        <div className="pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search English phrase, Odia/Marathi script, or phonetics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredPhrases.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No Bhasha Sangam entries match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPhrases.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {item.entry_code}
                  </span>
                  <Badge variant="outline" className="text-[10px] border-border/60">
                    {item.category_tag}
                  </Badge>
                </div>

                <h4 className="text-sm font-bold text-foreground">{item.english_phrase}</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  <div className="bg-muted/40 rounded p-2 border border-border/40">
                    <span className="text-[10px] text-muted-foreground block">Home (Marathi)</span>
                    <span className="font-medium text-foreground">{item.home_state_script}</span>
                  </div>
                  <div className="bg-amber-500/10 rounded p-2 border border-amber-500/20">
                    <span className="text-[10px] text-amber-400 block">
                      Paired ({item.paired_language})
                    </span>
                    <span className="font-medium text-foreground">{item.paired_state_script}</span>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1 italic">
                    <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
                    “{item.phonetic_pronunciation}”
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <Users className="h-3 w-3" />
                    {item.verified_learners_count} learned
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
