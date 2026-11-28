"use client";

import React, { useState } from "react";
import { NssVolunteerEnrollment, NssVolunteerStatus } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Users,
  Search,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Activity,
  PlusCircle,
  FileCheck,
  UserCheck,
} from "lucide-react";

interface NssVolunteerDirectoryCardProps {
  volunteers: NssVolunteerEnrollment[];
  onEnrollVolunteer?: () => void;
  onLogHours?: (volunteer: NssVolunteerEnrollment) => void;
  onViewCertificate?: (volunteer: NssVolunteerEnrollment) => void;
}

export function NssVolunteerDirectoryCard({
  volunteers,
  onEnrollVolunteer,
  onLogHours,
  onViewCertificate,
}: NssVolunteerDirectoryCardProps) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const filtered = volunteers.filter((v) => {
    const matchesSearch =
      v.full_name.toLowerCase().includes(search.toLowerCase()) ||
      v.volunteer_code.toLowerCase().includes(search.toLowerCase()) ||
      v.roll_number.toLowerCase().includes(search.toLowerCase()) ||
      v.department.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || v.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: NssVolunteerStatus) => {
    switch (status) {
      case "Completed 240h (Eligible for Certificate)":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
      case "Completed 120h":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
      case "Alumni Volunteer":
        return "bg-purple-500/15 text-purple-400 border-purple-500/30";
      default:
        return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    }
  };

  return (
    <Card className="border-border/60">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Users className="h-5 w-5 text-red-500" />
              NSS Volunteer Roster & Service Hours Ledger
            </CardTitle>
            <CardDescription className="text-sm">
              Enrolled student volunteers tracking 120h annual regular activities and 120h 7-day special camp service
            </CardDescription>
          </div>
          {onEnrollVolunteer && (
            <Button
              onClick={onEnrollVolunteer}
              size="sm"
              className="bg-red-600 hover:bg-red-700 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Enroll Volunteer
            </Button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, roll, code, or department..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="h-10 px-3 rounded-md border border-input bg-background text-sm"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Volunteer Statuses</option>
            <option value="Enrolled Active">Enrolled Active</option>
            <option value="Completed 120h">Completed 120h</option>
            <option value="Completed 240h (Eligible for Certificate)">
              Completed 240h (Certificate Eligible)
            </option>
            <option value="Alumni Volunteer">Alumni Volunteer</option>
          </select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((v) => {
            const progressPercent = Math.min(
              100,
              Math.round((v.total_service_hours / 240) * 100)
            );

            return (
              <div
                key={v.id || v.volunteer_code}
                className="p-4 rounded-xl border border-border/50 bg-background/50 hover:bg-muted/30 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-base text-foreground">
                        {v.full_name}
                      </h4>
                      <p className="text-xs text-muted-foreground font-mono">
                        {v.volunteer_code} • {v.roll_number}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="bg-red-500/10 text-red-500 border-red-500/20 text-[10px] font-bold"
                    >
                      {v.blood_group}
                    </Badge>
                  </div>

                  <div className="mt-2 text-xs text-muted-foreground space-y-1">
                    <p>
                      <span className="font-medium text-foreground">Dept:</span> {v.department} ({v.academic_year})
                    </p>
                    <p>
                      <span className="font-medium text-foreground">APAAR:</span>{" "}
                      <span className="font-mono text-[11px]">{v.apaar_id}</span>
                    </p>
                  </div>

                  {/* Hours Progress Bar */}
                  <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        Service Progress:
                      </span>
                      <span className="font-semibold font-mono text-foreground">
                        {v.total_service_hours} / 240 hrs ({progressPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          progressPercent >= 100
                            ? "bg-emerald-500"
                            : progressPercent >= 50
                            ? "bg-blue-500"
                            : "bg-amber-500"
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>Regular: {v.regular_hours_logged}h</span>
                      <span>
                        Special Camp: {v.special_camp_attended ? "Attended (120h)" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`${getStatusBadge(v.status)} text-[10px] px-2 py-0.5`}
                  >
                    {v.status}
                  </Badge>

                  <div className="flex items-center gap-1">
                    {onLogHours && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs px-2 text-blue-500 hover:text-blue-600"
                        onClick={() => onLogHours(v)}
                      >
                        Log Hours
                      </Button>
                    )}
                    {v.total_service_hours >= 240 && onViewCertificate && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs px-2 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/10"
                        onClick={() => onViewCertificate(v)}
                      >
                        <Award className="w-3 h-3 mr-1" />
                        Certificate
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            No volunteers found matching your query.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
