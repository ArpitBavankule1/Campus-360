"use client";

import React, { useState } from "react";
import { UbaTechnologyProject, UbaSegTheme } from "@/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Lightbulb,
  Droplets,
  Sun,
  Hammer,
  Shield,
  Sprout,
  Users,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

interface TechnologyProjectCardProps {
  projects: UbaTechnologyProject[];
}

const SEG_LABELS: Record<UbaSegTheme, { label: string; icon: React.ElementType; color: string }> = {
  SUSTAINABLE_AGRICULTURE: { label: "Sustainable Agriculture", icon: Sprout, color: "text-emerald-400" },
  WATER_RESOURCE_MANAGEMENT: { label: "Water Resource Mgmt", icon: Droplets, color: "text-cyan-400" },
  RENEWABLE_ENERGY: { label: "Renewable Energy", icon: Sun, color: "text-amber-400" },
  ARTISANS_RURAL_LIVELIHOOD: { label: "Artisans & Livelihood", icon: Hammer, color: "text-purple-400" },
  BASIC_AMENITIES_SANITATION: { label: "Basic Amenities", icon: Shield, color: "text-blue-400" },
};

export function TechnologyProjectCard({ projects }: TechnologyProjectCardProps) {
  const [selectedTheme, setSelectedTheme] = useState<string>("ALL");

  const filtered =
    selectedTheme === "ALL"
      ? projects
      : projects.filter((p) => p.seg_theme === selectedTheme);

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              Subject Expert Group (SEG) Rural Tech Interventions
            </CardTitle>
            <CardDescription>
              Customized grassroots technology deployments evaluated by MoE Subject Expert Groups and IIT mentors
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant={selectedTheme === "ALL" ? "default" : "outline"}
              onClick={() => setSelectedTheme("ALL")}
              className="text-xs h-7 px-2.5"
            >
              All Themes
            </Button>
            {Object.entries(SEG_LABELS).map(([themeKey, meta]) => (
              <Button
                key={themeKey}
                size="sm"
                variant={selectedTheme === themeKey ? "default" : "outline"}
                onClick={() => setSelectedTheme(themeKey)}
                className="text-xs h-7 px-2.5 gap-1"
              >
                <meta.icon className="h-3 w-3" />
                {meta.label.split(" ")[0]}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((proj) => {
            const meta = SEG_LABELS[proj.seg_theme] || {
              label: proj.seg_theme,
              icon: Lightbulb,
              color: "text-primary",
            };
            const Icon = meta.icon;

            return (
              <div
                key={proj.id}
                className="rounded-lg border border-border/60 bg-card/60 p-4 space-y-3 hover:border-amber-500/40 transition-colors shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-[10px] gap-1 font-semibold border-border/50">
                      <Icon className={`h-3 w-3 ${meta.color}`} />
                      {meta.label}
                    </Badge>
                    <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono">
                      {proj.project_code} • {proj.village_name}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      proj.implementation_status === "Deployed"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]"
                        : proj.implementation_status === "Field_Validated"
                        ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 text-[10px]"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30 text-[10px]"
                    }
                  >
                    <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
                    {proj.implementation_status.replace(/_/g, " ")}
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-3 bg-muted/20 p-2.5 rounded border border-border/40">
                  {proj.innovative_solution}
                </p>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  <div className="bg-muted/30 p-2 rounded">
                    <p className="text-[10px] text-muted-foreground uppercase">Sanctioned</p>
                    <p className="text-xs font-bold text-emerald-400">₹{proj.sanctioned_amount_lakhs.toFixed(2)}L</p>
                  </div>
                  <div className="bg-muted/30 p-2 rounded">
                    <p className="text-[10px] text-muted-foreground uppercase">Spent</p>
                    <p className="text-xs font-bold text-foreground">₹{proj.expenditure_lakhs.toFixed(2)}L</p>
                  </div>
                  <div className="bg-muted/30 p-2 rounded">
                    <p className="text-[10px] text-muted-foreground uppercase">Beneficiaries</p>
                    <p className="text-xs font-bold text-amber-400 flex items-center justify-center gap-0.5">
                      <Users className="h-3 w-3" />
                      {proj.target_beneficiary_families} Fam
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Approval Stage:</span>
                  <Badge variant="secondary" className="text-[10px] font-semibold">
                    {proj.approval_stage.replace(/_/g, " ")}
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
