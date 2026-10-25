"use client";

import React from "react";
import { NatsStudentEnrollment } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  User,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Briefcase,
  Hash,
  CreditCard,
} from "lucide-react";

interface StudentEnrollmentCardProps {
  student: NatsStudentEnrollment;
  onSelect?: (student: NatsStudentEnrollment) => void;
}

export function StudentEnrollmentCard({
  student,
  onSelect,
}: StudentEnrollmentCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Contracted":
        return (
          <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30 text-[11px] font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Contracted
          </Badge>
        );
      case "Verified":
        return (
          <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-[11px] font-semibold flex items-center gap-1">
            <ShieldCheck className="h-3 w-3" />
            Verified Dossier
          </Badge>
        );
      case "Completed":
        return (
          <Badge className="bg-purple-500/15 text-purple-400 border-purple-500/30 text-[11px] font-semibold flex items-center gap-1">
            <GraduationCap className="h-3 w-3" />
            Completed (NAC)
          </Badge>
        );
      default:
        return (
          <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 text-[11px] font-semibold flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Pending Verification
          </Badge>
        );
    }
  };

  return (
    <Card
      onClick={() => onSelect && onSelect(student)}
      className="border-border/60 bg-card hover:bg-accent/10 transition-colors shadow-sm flex flex-col justify-between cursor-pointer group"
    >
      <CardContent className="p-5 space-y-4">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                {student.student_nats_id}
              </span>
              <span className="text-xs text-muted-foreground">Roll: {student.enrollment_roll}</span>
            </div>
            <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors flex items-center gap-1.5">
              <User className="h-4 w-4 text-primary shrink-0" />
              {student.student_name}
            </h3>
          </div>
          <div>{getStatusBadge(student.dossier_status)}</div>
        </div>

        {/* Discipline & Tier */}
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
              Discipline:
            </span>
            <span className="font-medium text-foreground text-right">{student.discipline}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
              Apprentice Tier:
            </span>
            <span className="font-medium text-foreground">{student.qualification_tier}</span>
          </div>

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1">
              <CreditCard className="h-3.5 w-3.5 text-emerald-400" />
              APAAR ID:
            </span>
            <span className="font-mono text-foreground">{student.apaar_id}</span>
          </div>
        </div>

        {/* Aadhaar & Hash Details Footer */}
        <div className="pt-3 border-t border-border/40 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1">
            {student.bank_aadhaar_seeded ? (
              <span className="text-emerald-400 flex items-center gap-1 font-medium">
                <CheckCircle2 className="h-3 w-3" /> Aadhaar Seeded
              </span>
            ) : (
              <span className="text-amber-400 flex items-center gap-1 font-medium">
                <Clock className="h-3 w-3" /> Bank Seeding Req.
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-muted-foreground/80 font-mono text-[10px]">
            <Hash className="h-3 w-3 text-muted-foreground" />
            <span className="truncate max-w-[120px]">{student.dossier_hash}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
