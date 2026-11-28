"use client";

import React, { useState } from "react";
import { NssRegularActivity, NssActivityCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  TreePine,
  Search,
  Droplets,
  HeartHandshake,
  Calendar,
  MapPin,
  Clock,
  Users,
  PlusCircle,
  Vote,
  Sparkles,
} from "lucide-react";

interface NssActivityLogCardProps {
  activities: NssRegularActivity[];
  onLogActivity?: () => void;
  onSelectActivity?: (activity: NssRegularActivity) => void;
}

export function NssActivityLogCard({
  activities,
  onLogActivity,
  onSelectActivity,
}: NssActivityLogCardProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered = activities.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.activity_code.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || a.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategoryBadge = (cat: NssActivityCategory) => {
    switch (cat) {
      case "Swachh Bharat Cleanliness":
        return "bg-amber-500/15 text-amber-500 border-amber-500/30";
      case "Tree Plantation Drive":
        return "bg-emerald-500/15 text-emerald-500 border-emerald-500/30";
      case "Blood Donation Camp":
        return "bg-red-500/15 text-red-500 border-red-500/30";
      case "Health & Hygiene Awareness":
        return "bg-cyan-500/15 text-cyan-500 border-cyan-500/30";
      case "Disaster Relief & Aid":
        return "bg-rose-500/15 text-rose-500 border-rose-500/30";
      case "Voter Awareness & Democracy":
        return "bg-purple-500/15 text-purple-500 border-purple-500/30";
      case "National Integration & EBSB":
        return "bg-blue-500/15 text-blue-500 border-blue-500/30";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="border-border/60">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <TreePine className="h-5 w-5 text-emerald-500" />
              NSS Regular Activities & Community Impact Log
            </CardTitle>
            <CardDescription className="text-sm">
              Community projects including Swachh Bharat, Harit Vriksharopan, Voluntary Blood Donation & EBSB exchanges
            </CardDescription>
          </div>
          {onLogActivity && (
            <Button
              onClick={onLogActivity}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0"
            >
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Log New Activity
            </Button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activity by title, code, or location..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="h-10 px-3 rounded-md border border-input bg-background text-sm"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Activity Categories</option>
            <option value="Swachh Bharat Cleanliness">Swachh Bharat Cleanliness</option>
            <option value="Tree Plantation Drive">Tree Plantation Drive</option>
            <option value="Blood Donation Camp">Blood Donation Camp</option>
            <option value="Health & Hygiene Awareness">Health & Hygiene Awareness</option>
            <option value="Disaster Relief & Aid">Disaster Relief & Aid</option>
            <option value="Voter Awareness & Democracy">Voter Awareness & Democracy</option>
            <option value="National Integration & EBSB">National Integration & EBSB</option>
          </select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((act) => (
            <div
              key={act.id || act.activity_code}
              className="p-5 rounded-xl border border-border/50 bg-background/50 hover:bg-muted/30 transition-all flex flex-col justify-between space-y-4"
              onClick={() => onSelectActivity && onSelectActivity(act)}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`${getCategoryBadge(act.category)} text-xs px-2.5 py-0.5 font-medium`}
                  >
                    {act.category}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {act.activity_code}
                  </span>
                </div>

                <h4 className="font-semibold text-lg text-foreground mt-2">
                  {act.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {act.description}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                    <span>{new Date(act.activity_date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-red-500" />
                    <span className="truncate">{act.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border/40 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded bg-muted/40">
                  <div className="font-bold text-foreground">
                    {act.service_hours_awarded} hrs
                  </div>
                  <div className="text-[10px] text-muted-foreground">Hours Awarded</div>
                </div>
                <div className="p-2 rounded bg-muted/40">
                  <div className="font-bold text-foreground">
                    {act.volunteers_participated}
                  </div>
                  <div className="text-[10px] text-muted-foreground">Volunteers</div>
                </div>
                <div className="p-2 rounded bg-muted/40">
                  <div className="font-bold text-foreground">
                    {act.saplings_planted > 0
                      ? `${act.saplings_planted} Trees`
                      : act.blood_units_collected > 0
                      ? `${act.blood_units_collected} Units`
                      : `${act.beneficiaries_served} Served`}
                  </div>
                  <div className="text-[10px] text-muted-foreground">Impact Metric</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            No regular activities found matching your search.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
