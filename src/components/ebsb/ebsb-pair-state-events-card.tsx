"use client";

import React, { useState } from "react";
import { EbsbPairStateEvent, EbsbPillarCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Theater,
  Search,
  Calendar,
  MapPin,
  Users,
  Languages,
  PlusCircle,
} from "lucide-react";

interface EbsbPairStateEventsCardProps {
  events: EbsbPairStateEvent[];
  onCreateEvent?: () => void;
}

const PILLARS: { label: string; value: EbsbPillarCategory | "ALL" }[] = [
  { label: "All 5 Ps", value: "ALL" },
  { label: "Parampara (Heritage)", value: "Parampara (Cultural Heritage & Arts)" },
  { label: "Paryatan (Tourism)", value: "Paryatan (Tourism & Historical Immersion)" },
  { label: "Prodyogiki (Bhasha/Tech)", value: "Prodyogiki (Bhasha Sangam & Innovation)" },
  { label: "Paraspar Sampark", value: "Paraspar Sampark (People-to-People Connect)" },
];

export function EbsbPairStateEventsCard({
  events,
  onCreateEvent,
}: EbsbPairStateEventsCardProps) {
  const [selectedPillar, setSelectedPillar] = useState<EbsbPillarCategory | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter((ev) => {
    const matchesPillar = selectedPillar === "ALL" || ev.pillar_category === selectedPillar;
    const matchesSearch =
      searchQuery.trim() === "" ||
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.event_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPillar && matchesSearch;
  });

  const getStatusBadge = (status: EbsbPairStateEvent["event_status"]) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[10px]">Completed</Badge>;
      case "Ongoing":
        return <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px]">Ongoing</Badge>;
      default:
        return <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[10px]">Scheduled</Badge>;
    }
  };

  return (
    <Card className="border-border/60 shadow-sm bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Theater className="h-5 w-5 text-rose-500" />
              Pair-State Cultural Immersion &amp; Five Pillars (5 Ps) Events
            </CardTitle>
            <CardDescription className="text-xs">
              Maharashtra–Odisha cultural workshops, handloom expos, culinary festivals &amp; heritage circuits
            </CardDescription>
          </div>
          {onCreateEvent && (
            <Button
              onClick={onCreateEvent}
              size="sm"
              className="bg-rose-600 hover:bg-rose-700 text-white text-xs h-8 px-3 font-medium flex items-center gap-1.5"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Schedule Event
            </Button>
          )}
        </div>

        <div className="pt-3 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cultural event, code, or venue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/50 border-border/60"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {PILLARS.map((p) => (
              <button
                key={p.value}
                onClick={() => setSelectedPillar(p.value)}
                className={`text-xs px-2.5 py-1 rounded-md transition-colors font-medium border ${
                  selectedPillar === p.value
                    ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                    : "bg-muted/40 text-muted-foreground hover:bg-muted/70 border-border/40"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-2">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground text-xs">
            No EBSB pair-state events match your filter criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="rounded-lg border border-border/50 bg-background/40 hover:bg-background/80 transition-all p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                        {ev.event_code}
                      </span>
                      {getStatusBadge(ev.event_status)}
                    </div>
                    <h4 className="text-sm font-semibold text-foreground">{ev.title}</h4>
                    <p className="text-[11px] text-amber-400 font-medium">{ev.pillar_category}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/30 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-blue-400" />
                    {ev.participants_count} Scholars
                  </span>
                  <span className="flex items-center gap-1">
                    <Languages className="h-3.5 w-3.5 text-emerald-400" />
                    {ev.language_phrases_taught} Phrases
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-rose-400" />
                    {ev.venue}
                  </span>
                </div>

                <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(ev.event_date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                  {" • "}
                  Focus State: {ev.paired_state_focus}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
