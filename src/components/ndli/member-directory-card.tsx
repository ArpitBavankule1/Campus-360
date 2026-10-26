"use client";

import React, { useState } from "react";
import { NdliMemberRegistration, NdliMemberRole } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Users,
  Search,
  CheckCircle2,
  Clock,
  Download,
  Award,
  RefreshCw,
  Mail,
  Building2,
  Sparkles,
} from "lucide-react";

interface MemberDirectoryCardProps {
  members: NdliMemberRegistration[];
  onEnrollNew?: () => void;
}

export function MemberDirectoryCard({ members, onEnrollNew }: MemberDirectoryCardProps) {
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("All");

  const roles = ["All", "Student", "Faculty", "Research Scholar", "Alumni", "Executive Member"];

  const filteredMembers = members.filter((m) => {
    const matchesRole = selectedRole === "All" || m.member_role === selectedRole;
    const matchesSearch =
      m.full_name.toLowerCase().includes(search.toLowerCase()) ||
      m.ndli_user_id.toLowerCase().includes(search.toLowerCase()) ||
      m.department.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-emerald-400" />
              <span>NDLI Institutional Patron Directory</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              Verified scholars, faculty fellows, and executive officers synced with Central NDLI IIT-KGP
            </CardDescription>
          </div>
          {onEnrollNew && (
            <Button
              onClick={onEnrollNew}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
            >
              <Sparkles className="h-4 w-4 mr-1.5" />
              Enroll Patron
            </Button>
          )}
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, NDLI ID, department or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9 text-xs bg-background/60"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {roles.map((r) => (
              <Button
                key={r}
                variant={selectedRole === r ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedRole(r)}
                className={`h-8 text-xs px-2.5 ${
                  selectedRole === r
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                    : "border-border/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {r}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {filteredMembers.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-border/70 rounded-lg">
            <Users className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
            <p className="text-sm font-medium text-muted-foreground">No NDLI patrons match your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredMembers.map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-border/60 bg-background/50 hover:border-emerald-500/40 transition-colors p-4 space-y-3"
              >
                {/* Header: Name, Role Badge, Status */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-semibold text-foreground line-clamp-1">{m.full_name}</h4>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      <span className="truncate">{m.email}</span>
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[10px] shrink-0 font-medium ${
                      m.registration_status === "Verified Active"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                    }`}
                  >
                    {m.registration_status}
                  </Badge>
                </div>

                {/* Role & Department */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-normal">
                    {m.member_role}
                  </Badge>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground/90">
                    <Building2 className="h-3 w-3 text-muted-foreground" />
                    {m.department}
                  </span>
                </div>

                {/* NDLI Identifier */}
                <div className="rounded bg-muted/40 px-2.5 py-1.5 text-[11px] font-mono flex items-center justify-between border border-border/40">
                  <span className="text-muted-foreground">NDLI User ID:</span>
                  <span className="font-semibold text-emerald-400">{m.ndli_user_id}</span>
                </div>

                {/* Activity Progress: Reading Hours, Downloads, Events */}
                <div className="grid grid-cols-3 gap-1.5 pt-1 text-center border-t border-border/40 text-[11px]">
                  <div className="p-1.5 bg-background/60 rounded">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground text-[10px]">
                      <Clock className="h-2.5 w-2.5 text-teal-400" />
                      <span>Reading</span>
                    </div>
                    <div className="font-semibold text-foreground mt-0.5">{m.reading_hours}h</div>
                  </div>
                  <div className="p-1.5 bg-background/60 rounded">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground text-[10px]">
                      <Download className="h-2.5 w-2.5 text-blue-400" />
                      <span>Downloads</span>
                    </div>
                    <div className="font-semibold text-foreground mt-0.5">{m.downloads_count}</div>
                  </div>
                  <div className="p-1.5 bg-background/60 rounded">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground text-[10px]">
                      <Award className="h-2.5 w-2.5 text-amber-400" />
                      <span>Events</span>
                    </div>
                    <div className="font-semibold text-foreground mt-0.5">{m.club_events_attended}</div>
                  </div>
                </div>

                {/* Last synced timestamp */}
                <div className="flex items-center justify-between text-[10px] text-muted-foreground/75 pt-0.5">
                  <span className="flex items-center gap-1">
                    <RefreshCw className="h-2.5 w-2.5" />
                    Synced {new Date(m.last_synced_at).toLocaleDateString()}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground/60">{m.member_code}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
