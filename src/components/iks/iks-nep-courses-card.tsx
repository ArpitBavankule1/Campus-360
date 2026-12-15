"use client";

import React, { useState } from "react";
import { IksNepCourse } from "@/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BookOpen, Search, Award, Users } from "lucide-react";

interface IksNepCoursesCardProps {
  courses: IksNepCourse[];
}

export function IksNepCoursesCard({ courses }: IksNepCoursesCardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [domainFilter, setDomainFilter] = useState("ALL");

  const filtered = courses.filter((c) => {
    const matchesSearch =
      c.course_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.course_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.faculty_lead.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = domainFilter === "ALL" || c.iks_domain === domainFilter;
    return matchesSearch && matchesDomain;
  });

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-orange-400" />
          <CardTitle className="text-base font-bold">
            NEP 2020 Mandatory IKS Credit Courses
          </CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-44">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="Search course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs"
            />
          </div>
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="h-8 text-xs rounded-md border border-border bg-background px-2 text-foreground max-w-[155px]"
          >
            <option value="ALL">All Domains</option>
            <option value="Computational Linguistics & Panini Grammar">Panini Grammar</option>
            <option value="Vedic Mathematics & Astronomy">Vedic Math</option>
            <option value="Ancient Metallurgy & Material Science">Metallurgy</option>
            <option value="Bharatiya Architecture & Vastu Shilpa">Architecture</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">
            No IKS courses match the current filter.
          </p>
        ) : (
          filtered.map((course) => (
            <div
              key={course.id}
              className="p-3.5 rounded-xl border border-border/50 bg-background/60 space-y-2"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                      {course.course_code}
                    </span>
                    <Badge className="text-[10px] bg-amber-500/15 text-amber-400 border-amber-500/30">
                      {course.nep_credit_category}
                    </Badge>
                    <Badge className="text-[10px] bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                      {course.course_status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mt-1.5">{course.course_title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {course.iks_domain} • {course.semester_offered}
                  </p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/25">
                    <Award className="h-3.5 w-3.5" />
                    {course.credits} Credits
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/30">
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3 text-orange-400" /> {course.enrolled_students} Scholars
                </span>
                <span>
                  Lead: <span className="text-foreground font-medium">{course.faculty_lead}</span>
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
