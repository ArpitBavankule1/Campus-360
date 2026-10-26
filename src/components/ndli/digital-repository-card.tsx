"use client";

import React, { useState } from "react";
import { NdliDigitalResource, NdliDiscipline, NdliResourceType } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import {
  BookOpen,
  Search,
  ExternalLink,
  Download,
  FileText,
  Video,
  FlaskConical,
  Scroll,
  PlusCircle,
  Sparkles,
  Globe,
} from "lucide-react";

interface DigitalRepositoryCardProps {
  resources: NdliDigitalResource[];
  onCurateNew?: () => void;
}

export function DigitalRepositoryCard({ resources, onCurateNew }: DigitalRepositoryCardProps) {
  const [search, setSearch] = useState("");
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");

  const disciplines = [
    "All",
    "Computer Science & Engineering",
    "Electrical & Electronics",
    "Mechanical Engineering",
    "Biotechnology & Health",
    "Humanities & Social Sciences",
    "Management & Commerce",
  ];

  const resourceTypes = [
    "All",
    "Textbook",
    "Research Article",
    "Thesis & Dissertation",
    "Simulated Experiment",
    "Historical Manuscript",
    "Audio/Video Lecture",
  ];

  const getFormatIcon = (type: NdliResourceType) => {
    switch (type) {
      case "Textbook":
      case "Research Article":
        return <FileText className="h-4 w-4 text-emerald-400" />;
      case "Thesis & Dissertation":
        return <BookOpen className="h-4 w-4 text-purple-400" />;
      case "Audio/Video Lecture":
        return <Video className="h-4 w-4 text-blue-400" />;
      case "Simulated Experiment":
        return <FlaskConical className="h-4 w-4 text-amber-400" />;
      case "Historical Manuscript":
        return <Scroll className="h-4 w-4 text-teal-400" />;
      default:
        return <FileText className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const filteredResources = resources.filter((r) => {
    const matchesDiscipline = selectedDiscipline === "All" || r.discipline === selectedDiscipline;
    const matchesType = selectedType === "All" || r.resource_type === selectedType;
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.author.toLowerCase().includes(search.toLowerCase()) ||
      r.source_repository.toLowerCase().includes(search.toLowerCase());
    return matchesDiscipline && matchesType && matchesSearch;
  });

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-emerald-400" />
              <span>NDLI Central Digital Knowledge Commons</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              100M+ peer-reviewed e-resources, open courseware, and research manuscripts curated for campus scholars
            </CardDescription>
          </div>
          {onCurateNew && (
            <Button
              onClick={onCurateNew}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Curate Asset
            </Button>
          )}
        </div>

        {/* Search & Filter Bar */}
        <div className="space-y-3 pt-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, author, or source repository..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/60"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-[11px] font-semibold text-muted-foreground mr-1">Discipline:</span>
            {disciplines.map((d) => (
              <Button
                key={d}
                variant={selectedDiscipline === d ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDiscipline(d)}
                className={`h-7 text-[11px] px-2.5 ${
                  selectedDiscipline === d
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                    : "border-border/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {d === "All" ? "All Disciplines" : d}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-[11px] font-semibold text-muted-foreground mr-1">Resource Type:</span>
            {resourceTypes.map((t) => (
              <Button
                key={t}
                variant={selectedType === t ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(t)}
                className={`h-7 text-[11px] px-2.5 ${
                  selectedType === t
                    ? "bg-teal-600 hover:bg-teal-500 text-white"
                    : "border-border/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "All" ? "All Formats" : t}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {filteredResources.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border/70 rounded-lg">
            <BookOpen className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-sm font-medium text-muted-foreground">No digital resources match your filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredResources.map((r) => (
              <div
                key={r.id}
                className="rounded-lg border border-border/60 bg-background/50 hover:border-emerald-500/40 transition-colors p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {getFormatIcon(r.resource_type)}
                      <Badge variant="outline" className="text-[10px] px-2 py-0 border-emerald-500/30 text-emerald-400">
                        {r.resource_type}
                      </Badge>
                    </div>
                    {r.is_open_access && (
                      <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px] font-normal">
                        Open Access
                      </Badge>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-foreground line-clamp-2 leading-tight">
                      {r.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      By <strong className="text-foreground/90">{r.author}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground/80">
                    <span className="rounded bg-muted/50 px-2 py-0.5 text-[10px]">
                      {r.discipline}
                    </span>
                    <span className="rounded bg-muted/50 px-2 py-0.5 text-[10px] flex items-center gap-1">
                      <Globe className="h-2.5 w-2.5" />
                      {r.language}
                    </span>
                  </div>

                  <p className="text-[11px] text-muted-foreground font-mono bg-muted/30 p-2 rounded border border-border/30 line-clamp-1">
                    Repository: {r.source_repository}
                  </p>
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                    <Download className="h-3 w-3 text-blue-400" />
                    <span>{r.downloads_count.toLocaleString()} access hits</span>
                  </div>

                  <a
                    href={r.access_url}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "h-7 text-xs border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 flex items-center gap-1"
                    )}
                  >
                    <span>Access in NDLI</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
