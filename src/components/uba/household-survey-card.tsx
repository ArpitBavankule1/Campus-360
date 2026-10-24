"use client";

import React, { useState } from "react";
import { UbaHouseholdSurvey } from "@/types";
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
  ClipboardList,
  Search,
  CheckCircle2,
  Droplets,
  Flame,
  Briefcase,
  Users,
  Calendar,
  Sparkles,
} from "lucide-react";

interface HouseholdSurveyCardProps {
  surveys: UbaHouseholdSurvey[];
}

export function HouseholdSurveyCard({ surveys }: HouseholdSurveyCardProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = surveys.filter(
    (s) =>
      s.family_head_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.primary_occupation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.primary_community_need.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.village_name && s.village_name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-cyan-500" />
              Baseline Household Socio-Economic Surveys
            </CardTitle>
            <CardDescription>
              Digitized field surveys conducted by student volunteers mapping rural household needs and infrastructure gaps
            </CardDescription>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search family, occupation, or need..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 text-xs h-9 bg-background/50"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 text-muted-foreground bg-muted/20">
                <th className="py-2.5 px-3 font-semibold">Survey Ref & Family Head</th>
                <th className="py-2.5 px-3 font-semibold">Village & Size</th>
                <th className="py-2.5 px-3 font-semibold">Livelihood & Income</th>
                <th className="py-2.5 px-3 font-semibold">Water & Sanitation</th>
                <th className="py-2.5 px-3 font-semibold">Clean Energy</th>
                <th className="py-2.5 px-3 font-semibold">Primary Community Need</th>
                <th className="py-2.5 px-3 font-semibold text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filtered.map((survey) => (
                <tr key={survey.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3">
                    <p className="font-semibold text-foreground">{survey.family_head_name}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">{survey.survey_code}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Calendar className="h-2.5 w-2.5" />
                      {survey.survey_date} • {survey.surveyor_student_id}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-medium text-foreground">{survey.village_name || "Adopted GP"}</span>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      {survey.household_members_count} Members
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-medium text-foreground flex items-center gap-1">
                      <Briefcase className="h-3 w-3 text-emerald-500" />
                      {survey.primary_occupation}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{survey.annual_income_bracket}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 text-cyan-400 font-medium">
                      <Droplets className="h-3 w-3" />
                      {survey.drinking_water_source}
                    </div>
                    <Badge variant="outline" className="text-[9px] mt-1 text-muted-foreground border-border/50">
                      {survey.toilet_facility_status.replace(/_/g, " ")}
                    </Badge>
                  </td>
                  <td className="py-3 px-3">
                    <span className="flex items-center gap-1 text-amber-400 font-medium">
                      <Flame className="h-3 w-3" />
                      {survey.energy_source.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="py-3 px-3 max-w-[220px]">
                    <span className="font-medium text-foreground flex items-start gap-1">
                      <Sparkles className="h-3 w-3 text-primary shrink-0 mt-0.5" />
                      {survey.primary_community_need}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Badge
                      variant="outline"
                      className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-[10px]"
                    >
                      <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
                      {survey.verification_status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
