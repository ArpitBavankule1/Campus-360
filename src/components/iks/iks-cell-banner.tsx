"use client";

import React from "react";
import { IksInstitutionalCell } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ScrollText,
  Award,
  ShieldCheck,
  BookOpen,
  Sparkles,
  PlusCircle,
  Users,
  CheckCircle2,
  Library,
} from "lucide-react";

interface IksCellBannerProps {
  cell: IksInstitutionalCell;
  onOpenAddCourse?: () => void;
  onOpenEnrollIntern?: () => void;
  onOpenAddArchive?: () => void;
}

export function IksCellBanner({
  cell,
  onOpenAddCourse,
  onOpenEnrollIntern,
  onOpenAddArchive,
}: IksCellBannerProps) {
  return (
    <Card className="border-border/60 bg-gradient-to-r from-orange-950/30 via-background to-amber-950/25 shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-orange-600/15 text-orange-400 border-orange-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                MoE & AICTE • Indian Knowledge Systems (IKS) — NEP 2020 Heritage Cell
              </Badge>
              <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <Award className="h-3.5 w-3.5" />
                {cell.iks_tier}
              </Badge>
              <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-xs px-2.5 py-0.5 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {cell.cell_status}
              </Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
                <ScrollText className="h-7 w-7 text-orange-400" />
                {cell.college_name}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-foreground/80 bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {cell.cell_code}
                </span>
                <span>•</span>
                <span>AISHE {cell.aishe_code}</span>
                <span>•</span>
                <span className="text-orange-400 font-medium">
                  {cell.manuscripts_digitized_count} Digitized Rare Manuscripts
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4 text-orange-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">IKS Nodal Coordinator:</span>{" "}
                  {cell.coordinator_name}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <BookOpen className="h-4 w-4 text-amber-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">NEP IKS Courses:</span>{" "}
                  {cell.iks_courses_offered} Active Electives
                </div>
              </div>
              <div className="flex items-center gap-2 bg-background/50 border border-border/40 rounded-lg p-2.5">
                <Users className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-foreground">Enrolled Scholars:</span>{" "}
                  {cell.enrolled_scholars_count} Students
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <Button
              onClick={onOpenAddCourse}
              className="bg-orange-600 hover:bg-orange-700 text-white shadow-sm flex items-center gap-2 text-xs font-semibold h-9 px-4"
            >
              <PlusCircle className="h-4 w-4" />
              Launch IKS Course
            </Button>
            <Button
              onClick={onOpenEnrollIntern}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Users className="h-4 w-4 text-amber-400" />
              Enroll IKS Intern
            </Button>
            <Button
              onClick={onOpenAddArchive}
              variant="outline"
              className="border-border/60 hover:bg-accent text-xs font-medium h-9 px-4 flex items-center gap-2"
            >
              <Library className="h-4 w-4 text-emerald-400" />
              Catalog Manuscript
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
