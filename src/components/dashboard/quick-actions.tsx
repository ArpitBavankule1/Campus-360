"use client";

import Link from "next/link";
import {
  Compass,
  CalendarDays,
  BellRing,
  Sparkles,
  Bot,
  LifeBuoy,
  ArrowRight,
  CalendarCheck,
  GraduationCap,
  Briefcase,
  CreditCard,
  BookOpen,
  Bed,
  HeartPulse,
  Trophy,
  Bus,
  Lightbulb,
  Globe,
  Leaf,
  Scale,
  Dumbbell,
  Rocket,
  ShieldCheck,
  UtensilsCrossed,
  Theater,
  Award,
  Vote,
  Printer,
  HeartHandshake,
  UserPlus,
  UserCheck,
  FileText,
  Building2,
  Landmark,
  FileSpreadsheet,
  Server,
  Sprout,
  Cpu,
  FlaskConical,
  Atom,
  ScrollText,
} from "lucide-react";
import { cn } from "cn";

interface QuickActionItem {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  badge?: string;
  badgeBg?: string;
}

const actionItems: QuickActionItem[] = [
  {
    title: "Campus Explorer",
    description: "Navigate classrooms, research labs, auditoriums & amenities",
    href: "/explore",
    icon: Compass,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Class Timetable",
    description: "View today's lecture schedule, lab halls, and faculty rooms",
    href: "/timetable",
    icon: CalendarDays,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Facility Bookings",
    description: "Reserve smart study pods, GPU AI labs & campus sports arenas",
    href: "/bookings",
    icon: CalendarCheck,
    iconBg: "bg-teal-500/10 dark:bg-teal-500/20",
    iconColor: "text-teal-600 dark:text-teal-400",
    badge: "Phase 18",
    badgeBg: "bg-teal-500/15 text-teal-600 dark:text-teal-400 border-teal-500/30",
  },
  {
    title: "Exams & Hall Tickets",
    description: "Official admit card, seating matrix, transcripts & GPA planner",
    href: "/exams",
    icon: GraduationCap,
    iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    badge: "Phase 19",
    badgeBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  },
  {
    title: "Career & Placements",
    description: "Industry recruitment drives, CTC simulator & offer letter vault",
    href: "/placements",
    icon: Briefcase,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 20",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "Fee Portal & Payments",
    description: "Clear semester dues, download e-receipts & apply for aid",
    href: "/fees",
    icon: CreditCard,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 21",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Digital Library & Commons",
    description: "Search 150k+ book catalog, reserve holds & access IEEE e-resources",
    href: "/library",
    icon: BookOpen,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 22",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "Hostel, Residence & Mess",
    description: "Manage room allotments, dining menus, night out-passes & facility maintenance",
    href: "/hostel",
    icon: Bed,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 23",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "Health Center & Infirmary",
    description: "Doctor OPD appointments, emergency medical SOS & attendance leaves",
    href: "/health",
    icon: HeartPulse,
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
    badge: "Phase 24",
    badgeBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  },
  {
    title: "Student Clubs & Societies",
    description: "Join tech & cultural societies, reserve hackathon passes & track merit points",
    href: "/clubs",
    icon: Trophy,
    iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    badge: "Phase 25",
    badgeBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  },
  {
    title: "Alumni & Mentorship",
    description: "Book 1-on-1 industry mentorships, job referrals & campus giving",
    href: "/alumni",
    icon: GraduationCap,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 26",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "Smart Campus Transport & EV",
    description: "Live EV shuttle radar, digital QR bus passes & parking bay occupancy",
    href: "/transport",
    icon: Bus,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 27",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Research & Innovation Hub",
    description: "Indexed journals, sponsored DST grants, patent filing & startup incubator",
    href: "/research",
    icon: Lightbulb,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 28",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "International & Global Mobility",
    description: "ETH & NUS exchange slots, global scholarships & credit transfer ledger",
    href: "/international",
    icon: Globe,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 29",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "Campus Sustainability & Solar",
    description: "Real-time solar PV generation, rainwater reserves & zero-waste audits",
    href: "/sustainability",
    icon: Leaf,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 30",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Grievance & Student Ombudsman",
    description: "Confidential zero-knowledge grievance filing, anti-ragging & binding orders",
    href: "/ombudsman",
    icon: Scale,
    iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    badge: "Phase 31",
    badgeBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  },
  {
    title: "Sports Arena & Athletics",
    description: "Olympic courts booking, varsity leagues & biometric gym passes",
    href: "/sports",
    icon: Dumbbell,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 32",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Startup Accelerator & Maker Space",
    description: "Seed grant funding, rapid 3D prototyping & angel demo days",
    href: "/incubation",
    icon: Rocket,
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    badge: "Phase 33",
    badgeBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
  },
  {
    title: "Security & Visitor Command Hub",
    description: "Digital visitor gate QR passes, turnstiles & AI lost and found",
    href: "/security-hub",
    icon: ShieldCheck,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 34",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "Cafeteria & Dining Wallets",
    description: "Contactless food pre-orders, dining smart wallet balance & meal tokens",
    href: "/cafeteria",
    icon: UtensilsCrossed,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 35",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "Auditorium & Event Ticketing",
    description: "Convention hall reservations, acoustic stage riders & digital tickets",
    href: "/auditorium",
    icon: Theater,
    iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    badge: "Phase 36",
    badgeBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  },
  {
    title: "Scholarships & Financial Aid",
    description: "Corporate CSR grants, institutional merit waivers & DBT tranches",
    href: "/scholarships",
    icon: Award,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 37",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "Convocation & Degree Credentials",
    description: "Verifiable digital degrees, convocation regalia & employer verification gateway",
    href: "/convocation",
    icon: GraduationCap,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 38",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "Student Elections & E-Voting",
    description: "Gymkhana council candidate manifestos, anonymous ZKP voting & turnout telemetry",
    href: "/elections",
    icon: Vote,
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    badge: "Phase 39",
    badgeBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
  },
  {
    title: "Cloud Printing & Thesis Binding",
    description: "Distributed campus kiosk print spooler, 500-page semester quota & hardcover binding",
    href: "/printing",
    icon: Printer,
    iconBg: "bg-cyan-500/10 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    badge: "Phase 40",
    badgeBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
  },
  {
    title: "Counseling & Mental Health",
    description: "Confidential 1-on-1 psychological tele-therapy, anonymous peer support circles & mood check-in",
    href: "/counseling",
    icon: HeartHandshake,
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    badge: "Phase 41",
    badgeBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
  },
  {
    title: "Admissions & Merit Enrollment",
    description: "Academic program application pipeline, merit counseling rounds & seat allotment dockets",
    href: "/admissions",
    icon: UserPlus,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 42",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "Parent & Guardian Connect",
    description: "Ward attendance telemetry, out-pass approvals, PTM booking & proctor advisory",
    href: "/parents",
    icon: UserCheck,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 43",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Teaching Assistantships & Fellowships",
    description: "Departmental TA/RA openings, weekly duty timesheet logging & monthly stipend DBT ledger",
    href: "/fellowships",
    icon: FileText,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 44",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "Industry MoUs & Research Partnerships",
    description: "Corporate alliances, sponsored research grant dockets, joint labs & technology licensing",
    href: "/partnerships",
    icon: Building2,
    iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    badge: "Phase 45",
    badgeBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  },
  {
    title: "Continuing Education & Executive MDPs",
    description: "Executive MDP cohorts, AICTE-ATAL faculty tracks, micro-credentials & corporate nominations",
    href: "/continuing-ed",
    icon: GraduationCap,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 46",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "IQAC & Institutional Accreditation",
    description: "NAAC 7 criteria self-study dossiers, AQAR annual returns, AAA audits & NIRF rankings",
    href: "/iqac",
    icon: Award,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 47",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "NIRF Rankings & Institutional Intelligence",
    description: "Ministry of Education 5 parameters telemetry, peer benchmarking matrix & audited ranking dossiers",
    href: "/nirf",
    icon: Trophy,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 48",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "NBA & OBE Accreditation",
    description: "Washington Accord Tier-1 graduate attributes (PO1–PO12), CO attainment & SAR peer review",
    href: "/nba",
    icon: Award,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 49",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "QS & THE World Rankings",
    description: "Quacquarelli Symonds global standing (#242), Times Higher Education WUR & UN SDG 1-17 Impact",
    href: "/world-rankings",
    icon: Globe,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 50",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "Academic Bank of Credits & APAAR",
    description: "Automated Permanent Academic Account Registry, credit ledger, SWAYAM transfer & DigiLocker NAD",
    href: "/academic-credits",
    icon: CreditCard,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 51",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "AICTE Regulatory Compliance",
    description: "Extension of Approval (EoA) returns, FSR 1:15 compliance, cadre ratio & mandatory disclosure",
    href: "/aicte",
    icon: Scale,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 52",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "UGC Autonomous College Governance",
    description: "Statutory councils, curriculum autonomy, 10-year autonomy reviews & 2(f)/12(B) recognition",
    href: "/ugc",
    icon: Landmark,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 53",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "MoE Innovation Council (IIC)",
    description: "5-Star MIC rating, NISP 2026 policy, YUKTI repository dockets & ARIIA rankings",
    href: "/iic",
    icon: Lightbulb,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 54",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "AISHE MoE Survey Gateway",
    description: "Data Capture Format (DCF), Gross Enrolment Ratio, Gender Parity & Financial Telemetry",
    href: "/aishe",
    icon: FileSpreadsheet,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 55",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "SWAYAM-NPTEL Gateway",
    description: "MOOCs, IIT/IISc certifications, AICTE FDPs & NEP 2020 Academic Bank of Credits",
    href: "/swayam",
    icon: GraduationCap,
    iconBg: "bg-teal-500/10 dark:bg-teal-500/20",
    iconColor: "text-teal-600 dark:text-teal-400",
    badge: "Phase 56",
    badgeBg: "bg-teal-500/15 text-teal-600 dark:text-teal-400 border-teal-500/30",
  },
  {
    title: "SAMARTH ERP Gateway",
    description: "MoE SAMARTH microservices, CAS promotion e-dossiers & student lifecycle SSO",
    href: "/samarth",
    icon: Server,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 57",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "PM-USHA Grants Gateway",
    description: "National higher education funding, MERU upgrades, PFMS allocations & GFR 12-A",
    href: "/pm-usha",
    icon: Landmark,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 58",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "UBA Rural Gateway",
    description: "Gram Panchayat village cluster adoption, household baseline surveys & SEG tech interventions",
    href: "/uba",
    icon: Sprout,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 59",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "NATS Internship Gateway",
    description: "BOAT graduate & diploma apprenticeships, OJT contracts, DBT stipend claims & NAC credentials",
    href: "/nats",
    icon: Briefcase,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 60",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "NDLI Digital Library Club",
    description: "MoE & IIT-KGP 100M+ e-resources, national reading challenges, patron passports & verified credentials",
    href: "/ndli",
    icon: BookOpen,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 61",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Smart India Hackathon (SIH 2026)",
    description: "MoE MIC national innovation challenge, institutional SPOC nomination, jury evaluation & Grand Finale vault",
    href: "/sih",
    icon: Trophy,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 62",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "National Service Scheme (NSS)",
    description: "Ministry of Youth Affairs volunteer units, 120/240h community service, 7-day special residential camps & blood drives",
    href: "/nss",
    icon: HeartHandshake,
    iconBg: "bg-red-500/10 dark:bg-red-500/20",
    iconColor: "text-red-600 dark:text-red-400",
    badge: "Phase 63",
    badgeBg: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
  },
  {
    title: "National Scholarship Portal (NSP)",
    description: "NSP 2.0 Central & AICTE scholarships, Pragati/Saksham/Swanath/CSSS, FaceRD verification & PFMS DBT disbursements",
    href: "/nsp",
    icon: GraduationCap,
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "Phase 64",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  },
  {
    title: "National Cadet Corps (NCC)",
    description: "Ministry of Defence Army/Naval/Air Wing company, .22 Rifle firing drills, RDC Delhi camps & B/C-Certificate vault",
    href: "/ncc",
    icon: ShieldCheck,
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "Phase 65",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Skill India Digital (SIDH)",
    description: "MSDE & NCVET NSQF micro-skill courses, Sector Skill Council assessments, APAAR credit banking & Skill Passports",
    href: "/sidh",
    icon: Cpu,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 66",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "Virtual Labs (VLABS)",
    description: "MoE NMEICT & IIT Consortium remote simulation labs, WebGL/SPICE sandboxes, outreach bootcamps & mastery certificates",
    href: "/vlabs",
    icon: FlaskConical,
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    badge: "Phase 67",
    badgeBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
  },
  {
    title: "ANRF & PMRF Research",
    description: "DST Anusandhan National Research Foundation PAIR/MAHA grants, PMRF doctoral fellowships & SATHI mega-instrumentation",
    href: "/anrf",
    icon: Atom,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Phase 68",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  {
    title: "Indian Knowledge (IKS)",
    description: "MoE & AICTE IKS Division NEP heritage credit courses, research internships, digitized manuscripts & certificates",
    href: "/iks",
    icon: ScrollText,
    iconBg: "bg-orange-500/10 dark:bg-orange-500/20",
    iconColor: "text-orange-600 dark:text-orange-400",
    badge: "Phase 69",
    badgeBg: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
  },
  {
    title: "One Nation Subscription (ONOS)",
    description: "MoE & INFLIBNET IEEE/Elsevier/Springer/ACM global journals consortia, INFED remote SSO & Q1 APC reimbursements",
    href: "/onos",
    icon: Globe,
    iconBg: "bg-cyan-500/10 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    badge: "Phase 70",
    badgeBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
  },
  {
    title: "Ek Bharat Shreshtha (EBSB)",
    description: "MoE & AICTE Yuva Sangam pair-state exchange (Maharashtra ↔ Odisha), 5-P cultural immersion & Bhasha Sangam",
    href: "/ebsb",
    icon: Theater,
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
    badge: "Phase 71",
    badgeBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  },
  {
    title: "Malaviya Mission (MMTTP)",
    description: "UGC & MoE NEP 2020 faculty orientation, Guru-Dakshta induction, Refresher Courses, pedagogy capstones & CAS credits",
    href: "/mmttp",
    icon: UserCheck,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    badge: "Phase 72",
    badgeBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  },
  {
    title: "DigiLocker NAD Vault",
    description: "MoE & MeitY National Academic Depository degree pushes, APAAR URI syncing, NIC Vishwasya Merkle anchors & audits",
    href: "/nad",
    icon: FileText,
    iconBg: "bg-sky-500/10 dark:bg-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-400",
    badge: "Phase 73",
    badgeBg: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  },
  {
    title: "INDIAai & NSM Hub",
    description: "MeitY INDIAai DataLab, AIRAWAT & PARAM GPU quotas, AIKosh sovereign datasets & YUVAi fellows",
    href: "/indiaai",
    icon: Cpu,
    iconBg: "bg-cyan-500/10 dark:bg-cyan-500/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    badge: "Phase 74",
    badgeBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
  },
  {
    title: "Notices & Circulars",
    description: "Official notifications, examination routines & circulars",
    href: "/notices",
    icon: BellRing,
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "Urgent",
    badgeBg: "bg-destructive/10 text-destructive border-destructive/20",
  },
  {
    title: "Campus Events",
    description: "Upcoming hackathons, technical symposiums & fests",
    href: "/events",
    icon: Sparkles,
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    title: "Campus AI Assistant",
    description: "Ask questions about classrooms, policies, or faculty timings",
    href: "/ai-assistant",
    icon: Bot,
    iconBg: "bg-primary/10 dark:bg-primary/20",
    iconColor: "text-primary",
    badge: "AI Powered",
    badgeBg: "bg-primary/15 text-primary border-primary/30",
  },
  {
    title: "Help Desk Portal",
    description: "Raise academic, facility or hostel queries with campus staff",
    href: "/help-desk",
    icon: LifeBuoy,
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
];

export function QuickActions() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            Quick Actions
          </h2>
          <p className="text-xs text-muted-foreground">
            Frequently accessed portals and instant utilities
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {actionItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="group relative flex flex-col justify-between p-5 rounded-2xl bg-card border border-border/70 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-primary/40 overflow-hidden"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110",
                      item.iconBg,
                      item.iconColor
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
                        item.badgeBg
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                <span>Access module</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
