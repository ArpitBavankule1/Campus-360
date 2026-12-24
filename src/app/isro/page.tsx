"use client";

import React, { useState, useEffect } from "react";
import {
  IsroSummaryStats,
  IsroOrbitClass,
  IsroMissionGate,
  IsroGeospatialStream,
  IsroFeedStatus,
  IsroScholarTrack,
  IsroScholarStatus,
  IsroCertificateType,
} from "@/types";
import {
  IsroCellBanner,
  IsroMissionsCard,
  IsroNavicFeedsCard,
  IsroScholarsCard,
  IsroCertificateVaultCard,
} from "@/components/isro";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Rocket,
  Radio,
  GraduationCap,
  Award,
  RefreshCw,
  Sparkles,
  Satellite,
} from "lucide-react";
import { getIsroSummaryStats } from "@/lib/isro/isro-engine";

export default function IsroPortalPage() {
  const [stats, setStats] = useState<IsroSummaryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "overview" | "missions" | "navic-feeds" | "scholars" | "certificates"
  >("overview");

  const [showMissionModal, setShowMissionModal] = useState(false);
  const [showFeedModal, setShowFeedModal] = useState(false);
  const [showScholarModal, setShowScholarModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const [missionForm, setMissionForm] = useState({
    mission_name: "",
    payload_architecture: "",
    orbit_class: "SSLV 3U / 6U Student CubeSat" as IsroOrbitClass,
    dry_mass_kg: 3.2,
    lead_engineer: "Prof. (Dr.) V. S. Krishnan",
  });

  const [feedForm, setFeedForm] = useState({
    station_name: "",
    geospatial_stream: "NavIC L5 / S-Band Dual-Freq GNSS Station" as IsroGeospatialStream,
    carrier_snr_dbhz: 47.0,
    spatial_resolution_m: 1.5,
  });

  const [scholarForm, setScholarForm] = useState({
    scholar_name: "",
    scholar_track: "IN-SPACe CubeSat GNC M.Tech Fellow" as IsroScholarTrack,
    department: "Aerospace & Orbital Mechanics",
    apaar_id: "APAAR-2026-",
    subsystem_focus: "",
    monthly_stipend_inr: 28000,
  });

  const [certForm, setCertForm] = useState({
    scholar_code: "ISRO-SCH-2026-401",
    recipient_name: "",
    apaar_id: "APAAR-2026-991042",
    certificate_type: "IN-SPACe CubeSat Flight Readiness Citation" as IsroCertificateType,
    mission_code_certified: "ISRO-SAT-2026-5201",
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/isro/stats");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          setStats(json.data);
          return;
        }
      }
      setStats(getIsroSummaryStats());
    } catch {
      setStats(getIsroSummaryStats());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleRegisterMission = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/isro/missions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(missionForm),
      });
      if (res.ok) {
        setShowMissionModal(false);
        setMissionForm((prev) => ({
          ...prev,
          mission_name: "",
          payload_architecture: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleAdvanceMissionGate = async (
    mission_code: string,
    mission_gate: IsroMissionGate
  ) => {
    try {
      const res = await fetch("/api/isro/missions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mission_code, mission_gate }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleRegisterFeed = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/isro/navic-feeds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedForm),
      });
      if (res.ok) {
        setShowFeedModal(false);
        setFeedForm((prev) => ({ ...prev, station_name: "" }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleUpdateFeedStatus = async (feed_code: string, feed_status: IsroFeedStatus) => {
    try {
      const res = await fetch("/api/isro/navic-feeds", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feed_code, feed_status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleEnrollScholar = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/isro/scholars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(scholarForm),
      });
      if (res.ok) {
        setShowScholarModal(false);
        setScholarForm((prev) => ({
          ...prev,
          scholar_name: "",
          subsystem_focus: "",
        }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const handleEvaluateScholar = async (
    scholar_code: string,
    status: IsroScholarStatus
  ) => {
    try {
      const res = await fetch("/api/isro/scholars", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scholar_code, status }),
      });
      if (res.ok) await fetchStats();
    } catch {
      // ignore
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/isro/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      if (res.ok) {
        setShowCertModal(false);
        setCertForm((prev) => ({ ...prev, recipient_name: "" }));
        await fetchStats();
      }
    } catch {
      // ignore
    }
  };

  const currentStats = stats || getIsroSummaryStats();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-500">
            <Rocket className="w-4 h-4" />
            Phase 77 · National SpaceTech &amp; NavIC Telemetry Gateway
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            ISRO-RESPOND &amp; IN-SPACe CubeSat Hub
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            S-TIC CubeSat / PSLV POEM missions, NavIC IRNSS &amp; NRSC Bhuvan feeds, APAAR-linked SpaceTech scholars &amp; flight heritage seals
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchStats} disabled={loading}>
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Sync IN-SPACe Telemetry
          </Button>
          <Button
            size="sm"
            className="bg-orange-600 hover:bg-orange-700 text-white"
            onClick={() => setShowMissionModal(true)}
          >
            <Rocket className="w-3.5 h-3.5 mr-1.5" />
            Register Payload
          </Button>
        </div>
      </div>

      <IsroCellBanner
        cell={currentStats.cell}
        avgNavicSnrDbhz={currentStats.avgNavicSnrDbhz}
        totalPayloadMassKg={currentStats.totalPayloadMassKg}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-orange-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Orbital Payloads</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.missions.length} Missions ({currentStats.totalPayloadMassKg} kg)
              </div>
              <div className="text-[11px] text-orange-500">
                {currentStats.flightReadyMissionsCount} Flight Cleared / Active
              </div>
            </div>
            <Satellite className="w-8 h-8 text-orange-500/60" />
          </CardContent>
        </Card>

        <Card className="border-sky-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">NavIC Mean SNR</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.avgNavicSnrDbhz} dB-Hz
              </div>
              <div className="text-[11px] text-sky-500">
                {currentStats.navicFeeds.length} NavIC &amp; Bhuvan Nodes
              </div>
            </div>
            <Radio className="w-8 h-8 text-sky-500/60" />
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">RESPOND Stipends</div>
              <div className="text-xl font-bold mt-1">
                ₹{currentStats.totalStipendMonthlyInr.toLocaleString("en-IN")}/mo
              </div>
              <div className="text-[11px] text-amber-500">
                {currentStats.spacetechScholarsCount} Active SpaceTech Fellows
              </div>
            </div>
            <GraduationCap className="w-8 h-8 text-amber-500/60" />
          </CardContent>
        </Card>

        <Card className="border-indigo-500/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">NAAC Space Research</div>
              <div className="text-xl font-bold mt-1">
                {currentStats.naacResearchScore}/100
              </div>
              <div className="text-[11px] text-indigo-400">
                {currentStats.certificates.length} Flight Citations Issued
              </div>
            </div>
            <Sparkles className="w-8 h-8 text-indigo-400/60" />
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-2">
        {(
          [
            { id: "overview", label: "Overview" },
            { id: "missions", label: "CubeSat Missions" },
            { id: "navic-feeds", label: "NavIC & Bhuvan" },
            { id: "scholars", label: "RESPOND Fellows" },
            { id: "certificates", label: "Flight Citations" },
          ] as const
        ).map((tab) => (
          <Button
            key={tab.id}
            size="sm"
            variant={activeTab === tab.id ? "default" : "ghost"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-6">
          <IsroMissionsCard
            missions={currentStats.missions}
            onRegisterClick={() => setShowMissionModal(true)}
            onAdvanceGate={handleAdvanceMissionGate}
          />
          <IsroNavicFeedsCard
            feeds={currentStats.navicFeeds}
            onRegisterClick={() => setShowFeedModal(true)}
            onUpdateStatus={handleUpdateFeedStatus}
          />
          <IsroScholarsCard
            scholars={currentStats.scholars}
            onEnrollClick={() => setShowScholarModal(true)}
            onEvaluateScholar={handleEvaluateScholar}
          />
          <IsroCertificateVaultCard
            certificates={currentStats.certificates}
            onIssueClick={() => setShowCertModal(true)}
          />
        </div>
      )}

      {activeTab === "missions" && (
        <IsroMissionsCard
          missions={currentStats.missions}
          onRegisterClick={() => setShowMissionModal(true)}
          onAdvanceGate={handleAdvanceMissionGate}
        />
      )}

      {activeTab === "navic-feeds" && (
        <IsroNavicFeedsCard
          feeds={currentStats.navicFeeds}
          onRegisterClick={() => setShowFeedModal(true)}
          onUpdateStatus={handleUpdateFeedStatus}
        />
      )}

      {activeTab === "scholars" && (
        <IsroScholarsCard
          scholars={currentStats.scholars}
          onEnrollClick={() => setShowScholarModal(true)}
          onEvaluateScholar={handleEvaluateScholar}
        />
      )}

      {activeTab === "certificates" && (
        <IsroCertificateVaultCard
          certificates={currentStats.certificates}
          onIssueClick={() => setShowCertModal(true)}
        />
      )}

      {/* Modal 1: Register CubeSat Mission */}
      {showMissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-orange-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Rocket className="w-4 h-4 text-orange-500" />
                Register CubeSat / POEM Payload Mission
              </h3>
              <form onSubmit={handleRegisterMission} className="space-y-3">
                <Input
                  placeholder="Mission Name (e.g., BhoomiSat-3U Soil Moisture Nanosat)"
                  value={missionForm.mission_name}
                  onChange={(e) =>
                    setMissionForm({ ...missionForm, mission_name: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Payload Architecture (e.g., 3U Bus + L-Band Radiometer)"
                  value={missionForm.payload_architecture}
                  onChange={(e) =>
                    setMissionForm({ ...missionForm, payload_architecture: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={missionForm.orbit_class}
                    onChange={(e) =>
                      setMissionForm({
                        ...missionForm,
                        orbit_class: e.target.value as IsroOrbitClass,
                      })
                    }
                  >
                    <option value="SSLV 3U / 6U Student CubeSat">
                      SSLV 3U / 6U Student CubeSat
                    </option>
                    <option value="PSLV POEM Hosted Orbital Payload">
                      PSLV POEM Hosted Orbital Payload
                    </option>
                    <option value="IN-SPACe Sub-Orbital Sounding Rocket">
                      IN-SPACe Sub-Orbital Sounding Rocket
                    </option>
                    <option value="High-Altitude Stratospheric CanSat">
                      High-Altitude Stratospheric CanSat
                    </option>
                  </select>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="Dry Mass (kg)"
                    value={missionForm.dry_mass_kg}
                    onChange={(e) =>
                      setMissionForm({ ...missionForm, dry_mass_kg: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowMissionModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white">
                    Register Mission
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 2: Add NavIC / Bhuvan Feed */}
      {showFeedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-sky-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Radio className="w-4 h-4 text-sky-500" />
                Register NavIC / NRSC Bhuvan Feed
              </h3>
              <form onSubmit={handleRegisterFeed} className="space-y-3">
                <Input
                  placeholder="Ground Station / Feed Name"
                  value={feedForm.station_name}
                  onChange={(e) => setFeedForm({ ...feedForm, station_name: e.target.value })}
                  required
                />
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={feedForm.geospatial_stream}
                  onChange={(e) =>
                    setFeedForm({
                      ...feedForm,
                      geospatial_stream: e.target.value as IsroGeospatialStream,
                    })
                  }
                >
                  <option value="NavIC L5 / S-Band Dual-Freq GNSS Station">
                    NavIC L5 / S-Band Dual-Freq GNSS Station
                  </option>
                  <option value="NRSC Bhuvan LULC & Crop GIS Feed">
                    NRSC Bhuvan LULC &amp; Crop GIS Feed
                  </option>
                  <option value="MOSDAC Cyclone & Atmospheric Telemetry">
                    MOSDAC Cyclone &amp; Atmospheric Telemetry
                  </option>
                  <option value="ISRO-Cartosat Campus Digital Elevation Sync">
                    ISRO-Cartosat Campus Digital Elevation Sync
                  </option>
                </select>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="Carrier SNR (dB-Hz)"
                    value={feedForm.carrier_snr_dbhz}
                    onChange={(e) =>
                      setFeedForm({ ...feedForm, carrier_snr_dbhz: Number(e.target.value) })
                    }
                  />
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="Resolution (m)"
                    value={feedForm.spatial_resolution_m}
                    onChange={(e) =>
                      setFeedForm({ ...feedForm, spatial_resolution_m: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowFeedModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white">
                    Add Feed
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 3: Enroll SpaceTech Fellow */}
      {showScholarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-amber-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-amber-500" />
                Enroll ISRO-RESPOND / IN-SPACe Fellow
              </h3>
              <form onSubmit={handleEnrollScholar} className="space-y-3">
                <Input
                  placeholder="Scholar Full Name"
                  value={scholarForm.scholar_name}
                  onChange={(e) =>
                    setScholarForm({ ...scholarForm, scholar_name: e.target.value })
                  }
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Department"
                    value={scholarForm.department}
                    onChange={(e) =>
                      setScholarForm({ ...scholarForm, department: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="APAAR ID"
                    value={scholarForm.apaar_id}
                    onChange={(e) =>
                      setScholarForm({ ...scholarForm, apaar_id: e.target.value })
                    }
                    required
                  />
                </div>
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={scholarForm.scholar_track}
                  onChange={(e) =>
                    setScholarForm({
                      ...scholarForm,
                      scholar_track: e.target.value as IsroScholarTrack,
                    })
                  }
                >
                  <option value="ISRO-RESPOND Doctoral Fellow">ISRO-RESPOND Doctoral Fellow</option>
                  <option value="IN-SPACe CubeSat GNC M.Tech Fellow">
                    IN-SPACe CubeSat GNC M.Tech Fellow
                  </option>
                  <option value="NavIC SDR & RF Payload Researcher">
                    NavIC SDR &amp; RF Payload Researcher
                  </option>
                  <option value="UG Orbital Systems Student Lead">
                    UG Orbital Systems Student Lead
                  </option>
                </select>
                <Input
                  placeholder="Subsystem Focus (e.g., CubeSat EPS & MPPT Control)"
                  value={scholarForm.subsystem_focus}
                  onChange={(e) =>
                    setScholarForm({ ...scholarForm, subsystem_focus: e.target.value })
                  }
                  required
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowScholarModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Enroll Scholar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal 4: Issue Flight Citation */}
      {showCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <Card className="w-full max-w-lg border-indigo-500/40">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" />
                Issue IN-SPACe Flight Heritage Citation
              </h3>
              <form onSubmit={handleIssueCertificate} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    placeholder="Scholar Code"
                    value={certForm.scholar_code}
                    onChange={(e) =>
                      setCertForm({ ...certForm, scholar_code: e.target.value })
                    }
                    required
                  />
                  <Input
                    placeholder="APAAR ID"
                    value={certForm.apaar_id}
                    onChange={(e) => setCertForm({ ...certForm, apaar_id: e.target.value })}
                    required
                  />
                </div>
                <Input
                  placeholder="Recipient Full Name"
                  value={certForm.recipient_name}
                  onChange={(e) =>
                    setCertForm({ ...certForm, recipient_name: e.target.value })
                  }
                  required
                />
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={certForm.certificate_type}
                  onChange={(e) =>
                    setCertForm({
                      ...certForm,
                      certificate_type: e.target.value as IsroCertificateType,
                    })
                  }
                >
                  <option value="IN-SPACe CubeSat Flight Readiness Citation">
                    IN-SPACe CubeSat Flight Readiness Citation
                  </option>
                  <option value="ISRO-RESPOND Space Research Investigator Seal">
                    ISRO-RESPOND Space Research Investigator Seal
                  </option>
                  <option value="NavIC Dual-Frequency Receiver Calibration Award">
                    NavIC Dual-Frequency Receiver Calibration Award
                  </option>
                  <option value="PSLV POEM Orbital Telemetry Contributor">
                    PSLV POEM Orbital Telemetry Contributor
                  </option>
                </select>
                <Input
                  placeholder="Certified Mission Code"
                  value={certForm.mission_code_certified}
                  onChange={(e) =>
                    setCertForm({ ...certForm, mission_code_certified: e.target.value })
                  }
                  required
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="ghost" onClick={() => setShowCertModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    Issue Citation
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
