"use client";

import React from "react";
import { NdliClubEvent, NdliEventCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Users,
  Trophy,
  Award,
  Sparkles,
  CheckCircle2,
  Clock,
  PlusCircle,
} from "lucide-react";

interface ClubEventCardProps {
  events: NdliClubEvent[];
  onHostNew?: () => void;
  onJoinEvent?: (event: NdliClubEvent) => void;
}

export function ClubEventCard({ events, onHostNew, onJoinEvent }: ClubEventCardProps) {
  const getCategoryColor = (cat: NdliEventCategory) => {
    switch (cat) {
      case "Reading Challenge":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "National Quiz":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Book Review Hackathon":
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
      case "Research Methodology Workshop":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
      default:
        return "bg-teal-500/15 text-teal-400 border-teal-500/30";
    }
  };

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" />
              <span>NDLI Club Activities & National Challenges</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              Reading marathons, pan-India academic quizzes, and scholarly literature review hackathons
            </CardDescription>
          </div>
          {onHostNew && (
            <Button
              onClick={onHostNew}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Host Activity
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {events.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border/70 rounded-lg">
            <Calendar className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-sm font-medium text-muted-foreground">No NDLI club activities recorded.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.map((e) => {
              const participationPct = Math.min(
                100,
                Math.round((e.registered_participants / e.max_capacity) * 100)
              );

              return (
                <div
                  key={e.id}
                  className="rounded-lg border border-border/60 bg-background/50 hover:border-amber-500/40 transition-colors p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <Badge className={`${getCategoryColor(e.event_category)} text-[10px] font-semibold px-2 py-0.5`}>
                        {e.event_category}
                      </Badge>
                      <div className="flex items-center gap-1.5">
                        {e.national_rank && (
                          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[10px] font-semibold flex items-center gap-1">
                            <Trophy className="h-2.5 w-2.5" />
                            AIR #{e.national_rank}
                          </Badge>
                        )}
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${
                            e.status === "Completed"
                              ? "bg-slate-500/10 text-slate-300 border-slate-500/30"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          }`}
                        >
                          {e.status}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-foreground leading-snug line-clamp-1">
                        {e.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                        {e.description}
                      </p>
                    </div>

                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                        <span>
                          {new Date(e.event_date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-blue-400" />
                        <span className="line-clamp-1">{e.venue}</span>
                      </div>
                    </div>

                    {/* Participation progress */}
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          Capacity Fill
                        </span>
                        <span className="font-semibold text-foreground">
                          {e.registered_participants} / {e.max_capacity} ({participationPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-muted/60 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${participationPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] text-muted-foreground/70">
                      {e.event_code}
                    </span>

                    {e.status !== "Completed" ? (
                      <Button
                        size="sm"
                        onClick={() => onJoinEvent?.(e)}
                        className="h-7 text-xs bg-emerald-600 hover:bg-emerald-500 text-white"
                      >
                        Register Scholar
                      </Button>
                    ) : (
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        Concluded
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
