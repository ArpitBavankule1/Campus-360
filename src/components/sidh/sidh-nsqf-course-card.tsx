"use client";

import React, { useState } from "react";
import { SidhNsqfCourse } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Layers, Clock, Award, Search, Users } from "lucide-react";

interface SidhNsqfCourseCardProps {
  courses: SidhNsqfCourse[];
}

export function SidhNsqfCourseCard({ courses }: SidhNsqfCourseCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState("ALL");

  const filtered = courses.filter((c) => {
    const matchesSearch =
      c.course_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.qp_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.sector_council.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === "ALL" || c.nsqf_level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  const statusColor = (status: SidhNsqfCourse["batch_status"]) => {
    switch (status) {
      case "Active Cohort":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Assessment Ready":
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
      case "Completed":
        return "bg-indigo-500/15 text-indigo-400 border-indigo-500/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-400" />
          <CardTitle className="text-base font-bold">
            NCVET Qualification Packs (QP) & NSQF Micro-Skill Courses
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-52">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Search QP or SSC..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs"
            />
          </div>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="h-8 text-xs rounded-md border border-border bg-background px-2 text-foreground"
          >
            <option value="ALL">All NSQF Levels</option>
            <option value="Level 5.0">Level 5.0</option>
            <option value="Level 5.5">Level 5.5</option>
            <option value="Level 6.0">Level 6.0</option>
            <option value="Level 6.5">Level 6.5</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No NSQF qualification packs match the current filter.
          </p>
        ) : (
          filtered.map((course) => (
            <div
              key={course.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 hover:bg-muted/20 transition-colors space-y-2.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      {course.qp_code}
                    </span>
                    <Badge className="text-[10px] bg-cyan-500/15 text-cyan-400 border-cyan-500/30">
                      NSQF {course.nsqf_level}
                    </Badge>
                    <Badge className={`text-[10px] ${statusColor(course.batch_status)}`}>
                      {course.batch_status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1.5">
                    {course.course_title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {course.sector_council} • {course.scheme_type}
                  </p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/25">
                    <Award className="h-3.5 w-3.5" />
                    {course.abc_credits} ABC Credits
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-cyan-400" />
                  <span>
                    {course.theory_hours}h Theory + {course.practical_ojt_hours}h OJT
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{course.enrolled_learners} Enrolled</span>
                </div>
                <div className="truncate text-right sm:text-left">
                  Trainer: <span className="text-foreground font-medium">{course.lead_trainer_name}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
