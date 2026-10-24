"use client";

import React, { useState } from "react";
import { UbaAdoptedVillage } from "@/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Home,
  MapPin,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Phone,
  FileText,
  Building,
} from "lucide-react";

interface AdoptedVillageCardProps {
  villages: UbaAdoptedVillage[];
}

export function AdoptedVillageCard({ villages }: AdoptedVillageCardProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = villages.filter(
    (v) =>
      v.village_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.gram_panchayat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.sarpanch_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Home className="h-5 w-5 text-emerald-500" />
              Adopted Gram Panchayats & Village Clusters
            </CardTitle>
            <CardDescription>
              Cluster of 5 rural habitations adopted under UBA 2.0 guidelines for baseline surveying & VDP formulation
            </CardDescription>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search village, GP, or Sarpanch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 text-xs h-9 bg-background/50"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((vil) => {
            const surveyPct =
              vil.total_households > 0
                ? Math.round((vil.surveyed_households / vil.total_households) * 100)
                : 0;

            return (
              <div
                key={vil.id}
                className="rounded-lg border border-border/60 bg-card/60 p-4 space-y-3 hover:border-emerald-500/40 transition-colors shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-foreground text-sm flex items-center gap-1.5">
                      {vil.village_name}
                    </h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {vil.sub_district_taluka}, {vil.district}, {vil.state}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      vil.baseline_survey_status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]"
                        : vil.baseline_survey_status === "In_Progress"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/30 text-[10px]"
                        : "bg-muted/40 text-muted-foreground text-[10px]"
                    }
                  >
                    {vil.baseline_survey_status === "Completed" ? (
                      <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
                    ) : (
                      <Clock className="h-2.5 w-2.5 mr-1" />
                    )}
                    {vil.baseline_survey_status.replace("_", " ")}
                  </Badge>
                </div>

                {/* Census & Sarpanch */}
                <div className="bg-muted/30 rounded p-2 text-xs space-y-1">
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building className="h-3 w-3" /> Gram Panchayat:
                    </span>
                    <span className="font-medium text-foreground">{vil.gram_panchayat}</span>
                  </div>
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span>Census 2011 Code:</span>
                    <span className="font-mono text-[11px] text-foreground">{vil.census_code}</span>
                  </div>
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span>Sarpanch:</span>
                    <span className="font-medium text-foreground">{vil.sarpanch_name}</span>
                  </div>
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" /> Contact:
                    </span>
                    <span className="text-[11px] text-emerald-400 font-mono">{vil.sarpanch_phone}</span>
                  </div>
                </div>

                {/* Survey Progress */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Users className="h-3 w-3" /> Surveyed:
                    </span>
                    <span className="font-semibold text-foreground">
                      {vil.surveyed_households} / {vil.total_households} ({surveyPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-muted/60 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                      style={{ width: `${surveyPct}%` }}
                    />
                  </div>
                </div>

                {/* Village Development Plan Status */}
                <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <FileText className="h-3 w-3" /> VDP Status:
                  </span>
                  <Badge
                    variant="secondary"
                    className="text-[10px] font-semibold uppercase tracking-wider"
                  >
                    {vil.vdp_status.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
