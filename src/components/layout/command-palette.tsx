"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  LayoutDashboard,
  Compass,
  MapPin,
  CalendarDays,
  BellRing,
  Sparkles,
  Users,
  School,
  Building2,
  ShieldAlert,
  Bot,
  LifeBuoy,
  Bookmark,
  User,
  ArrowRight,
  Command,
  X,
  ExternalLink,
  CalendarCheck,
  GraduationCap,
  Briefcase,
  CreditCard,
  BookOpen,
  Bed,
  Utensils,
  HeartPulse,
  Siren,
  Trophy,
  Bus,
  Lightbulb,
  Globe,
  Leaf,
  Scale,
  Dumbbell,
  Rocket,
  ShieldCheck,
  Cpu,
  FlaskConical,
  Atom,
  ScrollText,
  UtensilsCrossed,
  Theater,
  Award,
  Vote,
  Printer,
  HeartHandshake,
  UserPlus,
  UserCheck,
  FileText,
  Landmark,
  FileSpreadsheet,
  Server,
  Sprout,
} from "lucide-react";
import {
  MOCK_LOCATIONS,
  MOCK_FACULTY,
  MOCK_NOTICES,
  MOCK_EVENTS,
} from "@/lib/supabase/queries";
import { Badge } from "@/components/ui/badge";
import { cn } from "cn";

interface PaletteItem {
  id: string;
  title: string;
  subtitle?: string;
  category: "Navigation" | "Locations" | "Faculty" | "Notices" | "Actions";
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function CommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global Keyboard Listener for ⌘K / Ctrl+K and Custom Events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset selection when palette opens
      setSelectedIndex(0);
    } else {
       
      setQuery("");
    }
  }, [isOpen]);

  // Construct items
  const allItems: PaletteItem[] = [
    // Navigation
    { id: "p-dash", title: "Dashboard Overview", subtitle: "Today's timeline & schedule", category: "Navigation", href: "/dashboard", icon: LayoutDashboard },
    { id: "p-book", title: "Smart Facility Bookings", subtitle: "Study pods, AI labs & auditoriums", category: "Navigation", href: "/bookings", icon: CalendarCheck },
    { id: "p-exam", title: "Examinations & Hall Tickets", subtitle: "Admit cards, seating matrix & GPA planner", category: "Navigation", href: "/exams", icon: GraduationCap },
    { id: "p-place", title: "Career & Placement Drives", subtitle: "Industry job drives, CTC analytics & offer vault", category: "Navigation", href: "/placements", icon: Briefcase },
    { id: "p-fees", title: "Fee Portal & Digital Receipts", subtitle: "Semester dues, online payment & scholarships", category: "Navigation", href: "/fees", icon: CreditCard },
    { id: "p-library", title: "Digital Library & Knowledge Commons", subtitle: "150k+ book catalog, borrow pass & IEEE e-resources", category: "Navigation", href: "/library", icon: BookOpen },
    { id: "p-hostel", title: "Hostel & Residence Portal", subtitle: "Room allotments, mess dining menu & out-passes", category: "Navigation", href: "/hostel", icon: Bed },
    { id: "p-health", title: "Campus Health Center & SOS", subtitle: "Doctor OPD, emergency ambulance & medical leaves", category: "Navigation", href: "/health", icon: HeartPulse },
    { id: "p-clubs", title: "Student Clubs & Societies", subtitle: "Tech societies, hackathon passes & merit points", category: "Navigation", href: "/clubs", icon: Trophy },
    { id: "p-alumni", title: "Alumni Network & Mentorship", subtitle: "1-on-1 mentoring, referrals & endowment giving", category: "Navigation", href: "/alumni", icon: GraduationCap },
    { id: "p-transport", title: "Smart Campus Transport & EV", subtitle: "Shuttle live radar, QR bus passes & parking", category: "Navigation", href: "/transport", icon: Bus },
    { id: "p-research", title: "Research Publications & Innovation", subtitle: "Indexed journals, sponsored grants & patents", category: "Navigation", href: "/research", icon: Lightbulb },
    { id: "p-intl", title: "International Scholars & Global Mobility", subtitle: "ETH & NUS exchange slots, scholarships & credit transfer", category: "Navigation", href: "/international", icon: Globe },
    { id: "p-sustain", title: "Campus Sustainability & Solar Ledger", subtitle: "Rooftop solar PV generation, water reserves & eco credits", category: "Navigation", href: "/sustainability", icon: Leaf },
    { id: "p-ombuds", title: "Campus Grievance & Student Ombudsman", subtitle: "Zero-knowledge anonymous filing, anti-ragging & binding orders", category: "Navigation", href: "/ombudsman", icon: Scale },
    { id: "p-sports", title: "Sports Complex & Athletic Leagues", subtitle: "Olympic courts booking, varsity cups & gym passes", category: "Navigation", href: "/sports", icon: Dumbbell },
    { id: "p-incub", title: "Startup Foundry & Maker Accelerator", subtitle: "Seed grant funds, rapid prototyping labs & angel demo days", category: "Navigation", href: "/incubation", icon: Rocket },
    { id: "p-sec", title: "Campus Security & Command Hub", subtitle: "Visitor gate QR passes, turnstiles & AI lost and found", category: "Navigation", href: "/security-hub", icon: ShieldCheck },
    { id: "p-cafe", title: "Smart Cafeteria & Food Wallets", subtitle: "Contactless meal pre-orders & QR counter tokens", category: "Navigation", href: "/cafeteria", icon: UtensilsCrossed },
    { id: "p-aud", title: "Auditorium & Event Ticketing", subtitle: "Convention halls, stage reservations & passes", category: "Navigation", href: "/auditorium", icon: Theater },
    { id: "p-schol", title: "Scholarships & Financial Aid", subtitle: "CSR grants, merit waivers & DBT disbursement", category: "Navigation", href: "/scholarships", icon: Award },
    { id: "p-convoc", title: "Convocation & Degree Credentials", subtitle: "Verifiable degrees, convocation regalia & employer verification", category: "Navigation", href: "/convocation", icon: GraduationCap },
    { id: "p-elec", title: "Student Elections & E-Voting", subtitle: "Candidate manifestos, anonymous voting & turnout telemetry", category: "Navigation", href: "/elections", icon: Vote },
    { id: "p-print", title: "Cloud Printing & Thesis Binding", subtitle: "Campus print spooling, free page quota & hardcover binding", category: "Navigation", href: "/printing", icon: Printer },
    { id: "p-counsel", title: "Mental Health & Counseling", subtitle: "Confidential therapy, peer support circles & crisis SOS", category: "Navigation", href: "/counseling", icon: HeartHandshake },
    { id: "p-admissions", title: "Admissions & Merit Enrollment", subtitle: "Program applications, counseling rounds & seat allotment", category: "Navigation", href: "/admissions", icon: UserPlus },
    { id: "p-parents", title: "Parent & Guardian Connect", subtitle: "Ward attendance telemetry, out-pass approvals & PTM consultations", category: "Navigation", href: "/parents", icon: UserCheck },
    { id: "p-fellowships", title: "Fellowships & Teaching Assistantships", subtitle: "TA/RA openings, weekly duty timesheets & stipend DBT", category: "Navigation", href: "/fellowships", icon: FileText },
    { id: "p-partnerships", title: "Industry MoUs & Research Partnerships", subtitle: "Corporate alliances, sponsored research grants & tech licensing", category: "Navigation", href: "/partnerships", icon: Building2 },
    { id: "p-continuing-ed", title: "Continuing Education & Executive MDPs", subtitle: "Executive cohorts, ATAL faculty tracks & micro-credentials", category: "Navigation", href: "/continuing-ed", icon: GraduationCap },
    { id: "p-iqac", title: "IQAC & Institutional Accreditation", subtitle: "NAAC 7 criteria, AQAR annual reports, AAA audits & NIRF rankings", category: "Navigation", href: "/iqac", icon: Award },
    { id: "p-nirf", title: "NIRF Rankings & Institutional Intelligence", subtitle: "MoE parameters telemetry, peer benchmarking & ranking dossiers", category: "Navigation", href: "/nirf", icon: Trophy },
    { id: "p-nba", title: "NBA & Outcome-Based Education (OBE)", subtitle: "Tier-1 Washington Accord, graduate attributes & SAR peer reviews", category: "Navigation", href: "/nba", icon: Award },
    { id: "p-world-rankings", title: "QS & THE World University Rankings", subtitle: "Global standing (#242), peer benchmarking & UN SDG 1-17 impact", category: "Navigation", href: "/world-rankings", icon: Globe },
    { id: "p-abc", title: "Academic Bank of Credits & APAAR ID", subtitle: "NEP 2020 credit ledger, inter-university transfer & DigiLocker NAD", category: "Navigation", href: "/academic-credits", icon: CreditCard },
    { id: "p-aicte", title: "AICTE Approval Process Handbook & EoA", subtitle: "Statutory EoA returns, FSR norms, cadre ratios & mandatory disclosure", category: "Navigation", href: "/aicte", icon: Scale },
    { id: "p-ugc", title: "UGC Autonomous College Governance & 2(f)/12(B)", subtitle: "Statutory councils, curriculum autonomy, 10-year reviews & audited UC", category: "Navigation", href: "/ugc", icon: Landmark },
    { id: "p-iic", title: "MoE Institution's Innovation Council (IIC)", subtitle: "5-Star MIC rating, NISP 2026 policy, YUKTI repository & ARIIA", category: "Navigation", href: "/iic", icon: Lightbulb },
    { id: "p-aishe", title: "All India Survey on Higher Education (AISHE)", subtitle: "MoE DCF annual surveys, GER, Gender Parity Index & financial telemetry", category: "Navigation", href: "/aishe", icon: FileSpreadsheet },
    { id: "p-swayam", title: "SWAYAM-NPTEL MOOCs & Academic Credit Transfer", subtitle: "Curated IIT/IISc courses, Local Chapter LC-4109, FDPs & NEP 2020 credit ledger", category: "Navigation", href: "/swayam", icon: GraduationCap },
    { id: "p-samarth", title: "SAMARTH eGov Suite & Enterprise ERP", subtitle: "MoE SAMARTH ERP, CAS promotion dossiers, sync telemetry & student life cycle", category: "Navigation", href: "/samarth", icon: Server },
    { id: "p-pm-usha", title: "PM-USHA Grants & Institutional Development", subtitle: "National higher education funding, MERU upgrades, PFMS allocations & GFR 12-A", category: "Navigation", href: "/pm-usha", icon: Landmark },
    { id: "p-uba", title: "Unnat Bharat Abhiyan (UBA) Rural Gateway", subtitle: "Gram Panchayat adoption, baseline household surveys, SEG rural tech & VDP ledger", category: "Navigation", href: "/uba", icon: Sprout },
    { id: "p-nats", title: "NATS 2.0 Apprenticeship & Internship Gateway", subtitle: "BOAT regional apprenticeship contracts, DBT monthly stipends & National Apprenticeship Certificates", category: "Navigation", href: "/nats", icon: Briefcase },
    { id: "p-ndli", title: "National Digital Library of India (NDLI) Club", subtitle: "MoE & IIT-KGP 100M+ e-resources, national reading challenges, patron passports & verified credentials", category: "Navigation", href: "/ndli", icon: BookOpen },
    { id: "p-sih", title: "Smart India Hackathon (SIH 2026) Gateway", subtitle: "MoE MIC national innovation challenge, institutional SPOC nomination, jury evaluation & Grand Finale vault", category: "Navigation", href: "/sih", icon: Trophy },
    { id: "p-nss", title: "National Service Scheme (NSS) Youth Gateway", subtitle: "Ministry of Youth Affairs volunteer units, 120/240h community service, 7-day special camps & NAAC 3.6", category: "Navigation", href: "/nss", icon: HeartHandshake },
    { id: "p-nsp", title: "National Scholarship Portal (NSP 2.0) & DBT Gateway", subtitle: "Ministry of Education & AICTE welfare scholarships, Pragati/Saksham/Swanath/CSSS, FaceRD biometrics & PFMS DBT disbursements", category: "Navigation", href: "/nsp", icon: GraduationCap },
    { id: "p-ncc", title: "National Cadet Corps (NCC) & Defence Wing Gateway", subtitle: "Ministry of Defence Army/Naval/Air Wing battalion, parade drills, .22 firing, RDC camps & B/C-Certificates", category: "Navigation", href: "/ncc", icon: ShieldCheck },
    { id: "p-sidh", title: "Skill India Digital Hub (SIDH) & NSQF Gateway", subtitle: "MSDE & NCVET qualification packs, Sector Skill Council assessments, APAAR credit banking & Skill Passports", category: "Navigation", href: "/sidh", icon: Cpu },
    { id: "p-vlabs", title: "Virtual Labs (VLABS) & Remote Simulation Gateway", subtitle: "MoE NMEICT & IIT Consortium remote labs, WebGL/SPICE simulations, nodal bootcamps & mastery certificates", category: "Navigation", href: "/vlabs", icon: FlaskConical },
    { id: "p-anrf", title: "ANRF Research & PMRF Doctoral Gateway", subtitle: "DST Anusandhan National Research Foundation PAIR/MAHA grants, PMRF fellows & SATHI mega-instrumentation", category: "Navigation", href: "/anrf", icon: Atom },
    { id: "p-iks", title: "Indian Knowledge Systems (IKS) Heritage Gateway", subtitle: "MoE & AICTE IKS Division NEP credit courses, research internships, rare manuscript archives & certificates", category: "Navigation", href: "/iks", icon: ScrollText },
    { id: "p-onos", title: "One Nation One Subscription (ONOS) & APC Gateway", subtitle: "MoE INFLIBNET IEEE/Elsevier/Springer/ACM consortia, INFED remote SSO & central Open-Access APC grants", category: "Navigation", href: "/onos", icon: Globe },
    { id: "p-ebsb", title: "Ek Bharat Shreshtha Bharat (EBSB) & Yuva Sangam", subtitle: "MoE pair-state student cultural immersion, 5-P workshops, Bhasha Sangam glossary & national integration", category: "Navigation", href: "/ebsb", icon: Theater },
    { id: "p-mmttp", title: "Malaviya Mission Teacher Training (MMTTP) & CAS", subtitle: "UGC NEP 2020 faculty orientation, Guru-Dakshta FIP, Refresher Courses, pedagogy capstones & CAS seals", category: "Navigation", href: "/mmttp", icon: UserCheck },
    { id: "p-nad", title: "DigiLocker NAD & APAAR Credential Vault", subtitle: "MeitY NeGD degree pushes, XML schemas, NIC Vishwasya Merkle anchors & employer verification audits", category: "Navigation", href: "/nad", icon: FileText },
    { id: "p-indiaai", title: "INDIAai & PARAM Supercomputing Hub", subtitle: "MeitY AIRAWAT GPU quotas, INDIAai fellows, AIKosh sovereign datasets & NSM compute seals", category: "Navigation", href: "/indiaai", icon: Cpu },
    { id: "p-ism", title: "ISM & Chips-to-Startup (C2S) VLSI Hub", subtitle: "MeitY ChipIN EDA license pools, SCL Mohali 180nm MPW tape-outs, C2S scholars & silicon citations", category: "Navigation", href: "/ism", icon: Server },
    { id: "p-nqm", title: "National Quantum Mission (NQM) & QSim Hub", subtitle: "DST C-DAC QSim statevector circuits, BB84/E91 QKD testbeds, NQM fellows & quantum seals", category: "Navigation", href: "/nqm", icon: Atom },
    { id: "p-isro", title: "ISRO-RESPOND & IN-SPACe CubeSat Hub", subtitle: "S-TIC CubeSat & POEM orbital payloads, NavIC IRNSS & Bhuvan GIS streams, SpaceTech fellows & flight citations", category: "Navigation", href: "/isro", icon: Rocket },
    { id: "p-explore", title: "Campus Explorer", subtitle: "Directory of buildings & facilities", category: "Navigation", href: "/explore", icon: Compass },
    { id: "p-map", title: "Interactive 3D Campus Map", subtitle: "Real-time geographical pinpoints", category: "Navigation", href: "/map", icon: MapPin },
    { id: "p-time", title: "Class Timetable", subtitle: "Day-wise lecture routines", category: "Navigation", href: "/timetable", icon: CalendarDays },
    { id: "p-notices", title: "Notices & Circulars", subtitle: "Official university announcements", category: "Navigation", href: "/notices", icon: BellRing },
    { id: "p-events", title: "Campus Events & Festivals", subtitle: "Hackathons, symposiums, cultural fest", category: "Navigation", href: "/events", icon: Sparkles },
    { id: "p-fac", title: "Faculty Directory & Teaching Hub", subtitle: "Professor profiles & office hours", category: "Navigation", href: "/faculty", icon: Users },
    { id: "p-dept", title: "Academic Departments", subtitle: "CSE, IT, ECE, MECH overview", category: "Navigation", href: "/departments", icon: School },
    { id: "p-hod", title: "HOD Department Portal", subtitle: "Curriculum & faculty oversight", category: "Navigation", href: "/hod", icon: Building2 },
    { id: "p-admin", title: "Admin Management Console", subtitle: "Institutional CRUD & triage", category: "Navigation", href: "/admin", icon: ShieldAlert },
    { id: "p-ai", title: "CampusLens AI Assistant", subtitle: "24/7 intelligent grounded guide", category: "Navigation", href: "/ai-assistant", icon: Bot },
    { id: "p-help", title: "Student Help Desk", subtitle: "Raise tickets & track inquiries", category: "Navigation", href: "/help-desk", icon: LifeBuoy },
    { id: "p-bm", title: "My Saved Bookmarks", subtitle: "Personalized quick access items", category: "Navigation", href: "/bookmarks", icon: Bookmark },
    { id: "p-prof", title: "Digital Student ID & Profile", subtitle: "Holographic student badge & RFID", category: "Navigation", href: "/profile", icon: User },

    // Actions
    { id: "a-ticket", title: "Raise a Support Ticket", subtitle: "Submit IT, Hostel, or Exam inquiry", category: "Actions", href: "/help-desk/new", icon: LifeBuoy },
    { id: "a-ai", title: "Ask AI Campus Assistant", subtitle: "Ask about room locations or exams", category: "Actions", href: "/ai-assistant", icon: Bot },
    { id: "a-library", title: "Search Book Catalog & Reserve Holds", subtitle: "Borrow physical textbooks or place reservation holds", category: "Actions", href: "/library", icon: BookOpen },
    { id: "a-outpass", title: "Request Night Out-Pass", subtitle: "Submit electronic hostel departure pass", category: "Actions", href: "/hostel", icon: Bed },
    { id: "a-sos", title: "Emergency Medical SOS Beacon", subtitle: "Broadcast immediate medical emergency alert & ambulance", category: "Actions", href: "/health", icon: Siren },

    // Locations
    ...MOCK_LOCATIONS.map((l) => ({
      id: `loc-${l.id}`,
      title: l.name,
      subtitle: `${l.building} (${l.floor || ""}) • ${l.category.toUpperCase()}`,
      category: "Locations" as const,
      href: `/explore/${l.id}`,
      icon: MapPin,
    })),

    // Faculty
    ...MOCK_FACULTY.map((f) => ({
      id: `fac-${f.id}`,
      title: `${f.name} — ${f.designation}`,
      subtitle: `Office: ${f.office_room} • ${f.specializations?.slice(0, 2).join(", ")}`,
      category: "Faculty" as const,
      href: "/faculty",
      icon: Users,
    })),
  ];

  const filteredItems = allItems.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle?.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  }).slice(0, 9); // limit to top 9 results

  const handleSelect = (item: PaletteItem) => {
    setIsOpen(false);
    router.push(item.href);
  };

  const handleKeyDownInInput = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-150">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={() => setIsOpen(false)} />

      {/* Palette Container */}
      <div className="relative w-full max-w-2xl bg-card border border-border/80 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-3.5 border-b flex items-center gap-3 bg-muted/20">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command, building name, notice, or professor..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDownInInput}
            className="w-full bg-transparent text-sm font-medium focus:outline-none placeholder:text-muted-foreground/70"
          />

          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-muted-foreground hover:text-foreground p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <div className="flex items-center gap-1.5 shrink-0 text-[10px] font-mono font-semibold text-muted-foreground bg-muted px-2 py-1 rounded-md border">
            <span>ESC to close</span>
          </div>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 space-y-1 flex-1">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-xs text-muted-foreground space-y-1">
              <Command className="w-6 h-6 mx-auto text-muted-foreground/40 mb-2" />
              <p className="font-semibold text-foreground">No matches found</p>
              <p>Try searching for &quot;Library&quot;, &quot;Timetable&quot;, &quot;Anita Desai&quot;, or &quot;Notices&quot;</p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;

              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    "p-3 rounded-xl flex items-center justify-between cursor-pointer transition-all text-xs select-none",
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                      : "hover:bg-muted/60 text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        "p-2 rounded-lg shrink-0",
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm truncate">{item.title}</span>
                        <Badge
                          variant={isSelected ? "outline" : "secondary"}
                          className={cn(
                            "text-[9px] px-1.5 py-0 h-4 capitalize",
                            isSelected && "border-white/30 text-white"
                          )}
                        >
                          {item.category}
                        </Badge>
                      </div>

                      {item.subtitle && (
                        <p
                          className={cn(
                            "text-[11px] truncate mt-0.5",
                            isSelected ? "text-white/80" : "text-muted-foreground"
                          )}
                        >
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <ArrowRight
                    className={cn(
                      "w-4 h-4 shrink-0 transition-transform",
                      isSelected ? "text-white translate-x-0.5" : "text-muted-foreground opacity-30"
                    )}
                  />
                </div>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="p-3 border-t bg-muted/40 flex items-center justify-between text-[11px] text-muted-foreground px-4">
          <div className="flex items-center gap-3">
            <span>
              Use <strong className="font-mono text-foreground">↑</strong>{" "}
              <strong className="font-mono text-foreground">↓</strong> to navigate
            </span>
            <span>•</span>
            <span>
              <strong className="font-mono text-foreground">Enter</strong> to select
            </span>
          </div>

          <span className="font-semibold text-primary">CampusLens Omnisearch</span>
        </div>
      </div>
    </div>
  );
}
