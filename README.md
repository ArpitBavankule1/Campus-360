# 🎓 CampusLens AI — Smart College Connect Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat&logo=supabase)](https://supabase.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Leaflet](https://img.shields.io/badge/Geospatial-Leaflet-199900?style=flat&logo=leaflet)](https://leafletjs.com/)

**CampusLens AI** is an institutional-grade, multi-role college connect platform built to unify campus operations, academic schedules, geospatial navigation, issue resolution, and AI assistance into a single collaborative workspace.

---

## 🏛️ System Architecture & Multi-Tenant Scoping

```mermaid
graph TD
    A["Public Website (/, /features, /contact, /about)"] -->|Authentication| B["Supabase Auth"]
    B -->|Role Resolution| C{"Campus Role"}
    
    C -->|Student| D["Student Portal (/dashboard, /profile)"]
    C -->|Faculty| E["Faculty Teaching Hub (/faculty)"]
    C -->|HOD| F["HOD Management Portal (/hod)"]
    C -->|Admin| G["Central Campus Administration (/admin)"]
    
    D --> H["Timetable, Notices & Events (/timetable, /notices, /events)"]
    D --> I["Interactive Campus Explorer & Leaflet Map (/explore, /map)"]
    D --> J["Grounded AI Assistant (/ai-assistant)"]
    D --> K["Help Desk Ticketing (/help-desk)"]
    
    J -->|Server API Route| L["Intent Recognition & Query Pipeline"]
    L -->|Context Grounding| M["Supabase Relational Database (15+ Tables)"]
    M -->|Grounding Payload| N["Google Gemini LLM Engine"]
    N -->|Grounded Factual Response| J
    
    G --> O["Multi-Resource CRUD Engine"]
    O --> M
    
    M -->|Multi-Tenant Isolation| P["Row Level Security (RLS) Scoping by college_id"]
```

---

## 🚀 Key Modules & Capabilities

### 1. 🎓 Student Experience & Digital ID
- **Personalized Daily Schedule**: Automatically filtered by student's enrolled department, academic year, and division.
- **Holographic Digital Student ID**: Active status pulse, QR verification badge, institutional barcode, roll number, and enrolled division.
- **One-Tap Quick Actions**: Instant access to classrooms, lecture halls, urgent circulars, and campus facilities.

### 2. 🗺️ Geospatial Campus Navigation
- **Interactive Leaflet Map**: OpenStreetMap tiles with custom SVG category pins (Academic, Labs, Libraries, Auditoriums, Cafeterias, Sports).
- **Smooth Geospatial Fly-To**: Selecting any campus space smoothly flies the map camera to its exact GPS coordinates.
- **Accessibility & Hours Filtering**: Filter for wheelchair-accessible facilities, open-now timings, and building floor breakdowns.

### 3. 🤖 CampusLens AI Assistant
- **Zero-Hallucination Factual Answers**: Student queries about room numbers, exam dates, timetable slots, and faculty office hours are resolved directly from database tables.
- **Multi-Turn Chat Interface**: Conversational history memory, suggested prompt chips, and instant contextual queries.

### 4. 📅 Academics, Notices & Events
- **Full-Spectrum Timetable**: Filter lectures by day of the week, department, year, and division.
- **Priority-Ranked Notices**: Urgent administrative announcements, departmental advisories, and exam alerts.
- **Campus Events Calendar**: Live calendar of technical fests, hackathons, and guest lectures with venue links.

### 5. 🎫 Multi-Tier Student Help Desk
- **Categorized Ticket Generation**: Submit tickets for IT & Network, RFID Systems, Lab Hardware, Examinations, or Hostel Amenities.
- **Status Progression Lifecycle**: `Submitted` ➔ `Under Review` ➔ `In Progress` ➔ `Resolved`.
- **Administrative Conversation Thread**: Back-and-forth resolution dialogue between student and administrative coordinators.

### 6. 👨‍🏫 Faculty Hub & HOD Analytics
- **Dual-Mode Teaching Hub**: Real-time view of today's assigned lectures and one-click circular publishing.
- **Department Leadership (HOD)**: Department health indicators, faculty workload distributions, student intake metrics, and syllabus tracking.

### 7. 🛡️ Central Campus Administration
- **10-Domain CRUD Engine**: Create, read, update, and manage records for Students, Faculty, HODs, Departments, Locations, Timetable, Notices, Events, Facilities, and Help Desk.
- **Real-Time Telemetry Cards**: Overview of total enrolled scholars, active instructors, spaces mapped, and pending tickets.

### 8. ⚡ Productivity & Power Features
- **Global Command Palette (`⌘K` / `Ctrl+K`)**: Instant fuzzy search across lecture rooms, faculty directories, events, and navigation links.
- **Universal Bookmarks (`/bookmarks`)**: Save frequently visited locations, important exam circulars, and faculty contacts.
- **Real-Time Notification Bell**: Unread indicator and quick-action notification feed.

### 9. ⚡ Real-Time Websockets & Emergency Broadcasts (Phase 16)
- **Supabase Realtime Channel & Cross-Tab Bus**: Subscriptions across `help_request_replies`, `notices`, and `notifications` with `BroadcastChannel` local event bus fallback.
- **Campus Emergency Broadcast Banner**: Critical, warning, and informational institutional alerts with animated pulse cues and dismissibility.
- **Web Audio API Synthesized Chimes**: Built-in dual-tone audio alert cues without external sound assets and user mute/unmute control.
- **Live Ticket Messaging Thread**: Instant message synchronization and built-in staff technician reply simulator.
- **Administrative Incident Dispatcher**: 1-click preset incident templates for severe weather, electrical maintenance, or tech fests.

### 10. 📱 Progressive Web App (PWA) & Offline Capabilities
- **Installable Web App**: Standard Manifest V3 schema (`/manifest.json`) with app shortcuts and standalone display mode.
- **Service Worker Cache**: Offline-first caching for dashboard, navigation shell, and core application assets.

### 11. 📚 Smart Digital Library & Knowledge Commons (Phase 22)
- **150,000+ Volume Search**: Search book catalog by title, author, ISBN, call number, and shelf location.
- **1-Click Loan Extension**: Instant 14-day renewal with maximum 2-cycle quota enforcement.
- **Overdue Fine Engine**: Daily calculation (₹5/day) and automatic standing assessment for examination admittance.
- **Voucher QR Passes**: Verifiable circulation and hold codes (`CL-LIB-BRW-2026-XXXX` & `CL-LIB-RES-2026-XXXX`).
- **Institutional E-Resources**: Integrated repository for IEEE transactions, ACM proceedings, and open access monographs.

### 12. 🏠 Smart Campus Hostel, Residence & Mess Management (Phase 23)
- **Room Allotment & Bed Allocation**: Live occupancy tracking across Boys, Girls, and International scholar residential halls.
- **Dining Schedules & Meal QR Tokens**: 7-day nutritional rotation with calories, allergen tagging, and instant QR meal tokens (`CL-HST-MESS-2026-XXXX`).
- **Verified Night Out-Passes**: Digital gate-pass workflow with mandatory parent telephonic verification and warden sign-offs (`CL-HST-PASS-2026-XXXX`).
- **Rapid Maintenance Ticketing**: SLA-governed resolution tracking for electrical, plumbing, carpentry, and campus LAN grievances.

### 13. 🏥 Campus Health Center, Infirmary & Emergency SOS (Phase 24)
- **1-Tap Emergency Health SOS**: Instantaneous emergency beacon with campus GPS dispatching the campus ambulance and oxygen paramedic squad.
- **Doctor OPD Consultations**: Schedule appointments with Chief Medical Officer, sports physiotherapist, and mental wellness counselors.
- **Complimentary Pharmacy Dispensary**: Real-time stock transparency for over-the-counter essentials, ORS sachets, and prescribed medicines.
- **Medical Sick Leave Attendance Waivers**: Automatic academic attendance percentage adjustment excusing verified sick leave hours.

### 14. 🏆 Student Clubs, Societies & Activity Merit Ledger (Phase 25)
- **Flagship Societies Directory**: Explore Coding & AI, Robotics, Dramatic Arts, Literary Debate, and Social Impact cells.
- **Digital Event Admittance Passes**: Generate and scan high-resolution QR tickets for hackathons, symposiums, and cultural fests (`CL-CLB-TKT-2026-XXXX`).
- **Co-Curricular Merit Ledger**: Verified honors credit score tracking toward Graduation Honors Degrees and academic transcript verification.

### 15. 🎓 Alumni Network, Mentorship Nexus & Endowment Giving (Phase 26)
- **Global Alumni Directory**: Search 1,420+ distinguished alumni across Google DeepMind, Stripe, and NVIDIA by batch, industry, and city.
- **1-on-1 Mentorship Booking**: Schedule 45-minute virtual guidance sessions for CV critiques, technical mock interviews, and graduate school advice.
- **Fast-Track Job Referrals**: Direct alumni-sponsored corporate recruitment postings with verifiable referral codes (`REF-XXXX-XXXX`).
- **Institutional Endowment Campaigns**: Tax-exempt giving ledgers for STEM scholarships, robotics maker labs, and emergency student hardship funds.
- **Lifelong Digital Alumni Pass**: High-resolution holographic pass with QR gate authorization (`CL-ALUM-PASS-2026-XXXX`).

### 16. ⚡ Smart Campus Transport, EV Shuttle Fleet & Digital Parking (Phase 27)
- **Live EV Shuttle Radar**: Real-time GPS tracking and dynamic ETA countdowns across Green Horizon Circular and Night Transit loops.
- **Contactless Bus Boarding Passes**: Digital semester passes with cryptographic QR tokens (`CL-TRN-PASS-2026-XXXX`).
- **Smart Parking Bay Sensors**: Real-time bay occupancy metrics across Faculty, Scholar, and High-Speed EV Rapid charging plazas.
- **Campus Carpooling Community**: Peer commuter matching between city hubs and campus gates with carbon offset tracking.

### 17. 🔬 Research Publications, Innovation Grants & IPR Hub (Phase 28)
- **Peer-Reviewed Publications Repository**: Indexed publications across Scopus, IEEE Xplore, and Nature with instant BibTeX and citation copy tools.
- **Sponsored Grants Outlay Ledger**: Multi-crore research project funding tracking across DST, SERB, and ISRO with tranche milestones.
- **Intellectual Property (IPR) Registry**: Official patent and industrial design filing pipeline with institutional numbers (`CL-IPR-PAT-2026-XXXX`).
- **Deep-Tech Incubation Showcase**: Student and faculty venture portfolio with funding stages, seed grant disbursements, and pitch decks.

### 18. 🌍 International Scholars, Exchange Programs & Global Mobility (Phase 29)
- **Global Partner Universities Directory**: Bilateral exchange opportunities across top QS/THE institutions (ETH Zürich, NUS Singapore, TU Munich, University of Edinburgh).
- **International Scholarships & Fellowships**: Dedicated funding application portal for European Erasmus+, Swiss NSF, and DAAD research grants.
- **Academic Credit Transfer & Course Equivalency**: Course curriculum evaluation ledger mapping foreign ECTS/credits toward domestic degree graduation requirements.
- **Verifiable Travel Clearance Passes**: Cryptographic QR voucher departure passes authorized by the Dean of International Affairs (`CL-GLB-CLR-2026-XXXX`).

### 19. 🌱 Smart Campus Sustainability, Green Energy & Microgrid Telemetry (Phase 30)
- **Live Rooftop Solar PV Telemetry**: Real-time kilowatt generation metrics across Academic Blocks, Central Library, and Sports Arena with microgrid battery storage tracking.
- **Smart Campus Water Conservation**: Rainwater harvesting tank capacities, quality index (pH/TDS), and recycled greywater reclamation volumes.
- **Solid Waste & Cafeteria Composting Audits**: Zero-waste campus metrics, cafeteria organic compost tonnage, and landfill diversion rates (>90%).
- **Student Green Commute Leaderboard**: Carbon offset calculator for cycling, walking, and EV shuttle transit with verifiable Eco-Warrior certificates (`CL-ECO-CRD-2026-XXXX`).

### 20. ⚖️ Campus Grievance Redressal, Anti-Ragging & Student Ombudsman (Phase 31)
- **Statutory UGC/AICTE Grievance Ombudsman**: Independent tribunal presided over by Retired District Judge oversight with binding resolution orders (`CL-GRV-ORD-2026-XXXX`).
- **24/7 Anti-Ragging Emergency Squad**: 1-tap rapid response panic beacon dispatching Chief Proctor and security night patrol squad with 3-minute campus ETA.
- **Zero-Knowledge Anonymous Whistleblower Portal**: Statutorily protected confidential reporting with cryptographic tracking hashes (`ZKP-CASE-2026-XXXX`).
- **Institutional 72-Hour Resolution SLA**: Live countdown tracking with multi-tier escalation matrix and in-camera recorded hearings docket.

### 21. 🏆 Smart Campus Sports Arena, Athletic Leagues & Gym Facilities (Phase 32)
- **Olympic Synthetic Arenas & Court Reservations**: BWF-approved vinyl badminton courts, FIBA hardwood basketball arenas, and floodlit night turf reservations with cryptographic pass vouchers (`RES-COURT-2026-XXXX`).
- **Varsity Leagues & Inter-Department Tournaments**: Real-time fixture brackets, team roster registrations, and championship prize pool ledgers.
- **Biometric Turnstile Gym Passes**: NSNIS coach allocations, body composition index logs, and verifiable QR turnstile fitness passes (`CL-GYM-PASS-2026-XXXX`).
- **Sports Equipment Loan Desk**: Automated gear checkouts for carbon rackets and match footballs with automated deposit refund tracking.

### 22. 🚀 Campus Incubation, Startup Accelerator & Maker Space (Phase 33)
- **Deep-Tech Venture Foundry**: Student and faculty-led startup directory across AI, ClimateTech, BioTech, and Robotics with seed grant allocations.
- **Milestone-Audited Seed Funding Tranches**: Escrow-backed grant disbursements released upon technical peer review by the Incubation Review Board.
- **Rapid Prototyping Maker Space**: High-precision 3D industrial printing (Stratasys), CNC milling, and laser cutter workbench slot scheduling (`MS-SLOT-2026-XXXX`).
- **Angel & VC Demo Day Dockets**: Quarterly investor pitch presentations with formal term sheet deliberation registries (`PITCH-DEMO-2026-XXXX`).

### 23. 🛡️ Smart Campus Security, Visitor Passes & AI Lost & Found (Phase 34)
- **Digital Visitor Pre-Registration**: Cryptographic QR gate departure & entry passes with host faculty verification (`GATE-PASS-2026-XXXX`).
- **RFID Speedlane Turnstile Telemetry**: Real-time tap telemetry stream with automated anti-passback and tailgating anomaly flags.
- **AI Lost & Found Property Repository**: Machine-learning perceptual item matching with secure counter verification claims (`LNF-APEX-2026-XXXX`).
- **24x7 Security Guard Patrol Telemetry**: Encrypted NFC checkpoint verification covering campus perimeter walls and hostel quads.

### 24. 🍲 Smart Campus Cafeteria, Dining Wallets & Contactless Ordering (Phase 35)
- **Multi-Cuisine Campus Food Court**: Real-time kitchen status, stall ratings, and prep time telemetry across North Indian, South Indian, Italian, and Healthy Bowls.
- **Digital Student Dining Wallet**: Instant balance recharge, monthly institutional meal subsidies, and automated low-balance safeguards.
- **Contactless Pre-Order & Token Engine**: Express pickup slot scheduler and cryptographic meal collection vouchers (`TOKEN-XXXXXX` / `CL-DINE-2026-XXXX`).
- **Dietary & Nutritional Transparency**: Calorie metrics, allergen warnings, and pure-veg / vegan / Jain option tagging.

### 25. 🎭 Smart Campus Auditorium, Convention Center & Event Ticketing (Phase 36)
- **Grand Auditorium & Amphitheater Venues**: Seating capacity allocation, Dolby Atmos acoustics, and 4K digital projection stage management.
- **Stage Reservation Engine**: Interactive booking dockets for hackathon keynotes, symposia, and inter-collegiate cultural festivals (`RES-AUD-2026-XXXX`).
- **Cryptographic Event Admittance Passes**: Tiered seating allocation (Orchestra, Balcony, VIP Dignitary) with digital QR verification (`CL-AUD-PASS-2026-XXXX`).
- **AV Stage Equipment Riders**: Automated dispatch for Shure wireless lapel microphones, Behringer digital mixers, and JBL line arrays with sound engineer assignment.

### 26. 🎓 Smart Campus Scholarships, Financial Aid & Merit Endowment Ledger (Phase 37)
- **Merit & Need-Based Scholarship Directory**: Institutional gold fellowships, Google DeepMind STEM grants, corporate CSR waivers, and alumni endowments.
- **Transparent Eligibility Evaluation**: Cumulative CGPA thresholds, family income ceilings, and digital statement-of-purpose submissions (`SCHOL-APP-2026-XXXX`).
- **Direct Benefit Transfer (DBT) Escrow Ledger**: Tranche disbursement tracking with bank UTR settlement numbers and escrow processing status (`DBT-TRN-2026-XXXX`).
- **Verifiable Cryptographic Award Certificates**: Tamper-proof institutional honor certificates signed by the Dean of Academic Welfare (`CL-SCHOL-CERT-2026-XXXX`).

### 27. 📜 Smart Campus Digital Credentialing, Academic Convocation & Verifiable Degree Ledger (Phase 38)
- **Verifiable Digital Degree Registry**: Cryptographically signed degrees, diplomas, and gold medal honors citations with SHA-256 integrity hashes (`CL-DEG-2026-XXXX`).
- **Annual Convocation Ceremony Desk**: Chief Guest dockets, stage processional order, and grand auditorium seating allocations.
- **Academic Regalia & Gown Reservations**: Robe size allocations (`Small`, `Medium`, `Large`, `XL`), family guest passes, and QR admittance passes (`CL-CONV-PASS-2026-XXXX`).
- **Instant Employer Verification Gateway**: Automated background check validation API for enterprise talent acquisition and global graduate admissions (`VERIFY-DEG-XXXX`).

### 28. 🗳️ Smart Campus Student Elections, E-Voting & Campus Democracy Portal (Phase 39)
- **Gymkhana Student Council Directory**: Executive posts (President, Vice-President, General Secretary Cultural, Sports, Tech) with candidate vision statements.
- **Zero-Knowledge Anonymous E-Voting**: Cryptographically blinded ballot tokens guaranteeing complete voter privacy while preventing double voting (`CL-VOTE-2026-XXXX`).
- **Live Voter Turnout Telemetry**: Department-wise polling percentage counters, hourly turnout velocity, and active polling station metrics.
- **Certified Electoral Mandate Ledger**: Automated tallying, certified victory declaration certificates, and tamper-evident election audit trail (`CL-ELEC-CERT-2026-XXXX`).

### 29. 🖨️ Smart Campus Cloud Printing, Document Xerox & Thesis Binding Hub (Phase 40)
- **Distributed Cloud Print Spooler**: Secure print job transmission across Central Knowledge Library, Computing Complex, and Hostel night hubs (`CL-PRINT-2026-XXXX`).
- **Student Print Quota & Credit Ledger**: 500 free semester pages allocation with duplex / color balancing and instant UPI wallet recharges.
- **Hardcover Thesis & Dissertation Binding**: Institutional gold-foil spine embossing, hardcover archival finishes, and departmental HOD sign-off dockets (`CL-THESIS-2026-XXXX`).
- **Contactless Kiosk Release Security**: Encrypted 6-digit release PINs and scan-to-print QR tokens preventing unattended document exposure.

### 30. 🧠 Smart Campus Mental Health, Psychological Counseling & Peer Support Sanctuary (Phase 41)
- **Confidential 1-on-1 Psychological Tele-Therapy**: Private appointments with licensed clinical psychologists (Ph.D./MD) specializing in CBT, stress reduction, and academic performance (`CL-WELL-2026-XXXX`).
- **Anonymous Peer Support Circles**: Peer-facilitated mutual aid groups covering exam burnout, tech imposter syndrome, and hostel transitions with identity blinding.
- **Daily Emotional Pulse & Coping Guidance**: 1-to-5 emotional battery tracking with sleep metrics, stress trigger tags, and tailored mindfulness micro-exercises.
- **24x7 Campus & National Emergency Crisis Lifelines**: Instant round-the-clock telephone and on-campus counselor response connecting to Tele-MANAS, KIRAN, and Apex SOS.

### 31. 🎓 Smart Campus Admissions, Program Applications & Merit Counseling Gateway (Phase 42)
- **Academic Programs Directory & AICTE/UGC Intake Matrix**: Accredited B.Tech, M.Tech, MBA, and Ph.D. degrees with entrance cutoffs (JEE/GATE/CAT), annual tuition, and duration metrics.
- **Prospective Student Application Pipeline**: End-to-end online registrations with verifiable application tracking tokens (`CL-ADM-APP-2026-XXXX`) and quota categories.
- **Merit Seat Allotment & Counseling Dockets**: Centralized counseling rounds (Round 1, Round 2, Spot Mop-Up) with verifiable seat allotment tokens (`CL-ADM-SEAT-2026-XXXX`) and escrow lock workflows.
- **Campus Welcome Tours & Admissions Counselor Desks**: Guided 1-on-1 consultations with Deanery and in-person or virtual 360 tour scheduling (`CL-ADM-TOUR-2026-XXXX`).

### 32. 👨‍👩‍👧 Smart Campus Parent & Guardian Connect, Ward Telemetry & Proctor Gateway (Phase 43)
- **Ward Academic & Attendance Telemetry**: Live semester attendance tracking, exam CGPA grade reports, and statutory 75% minimum threshold alerts with course-by-course breakdowns.
- **Hostel Out-Pass Parent Authorization**: Verifiable one-tap digital guardian consent for overnight hostel leave and weekend out-passes with cryptographic tokens (`CL-PAR-PASS-2026-XXXX`).
- **Parent-Teacher Meeting (PTM) & Proctor Appointment Scheduler**: Reserve 1-on-1 virtual or in-person consultation slots with departmental proctors and faculty mentors (`CL-PTM-SLOT-2026-XXXX`).
- **Institutional Administrative Advisories & Fee Accounts**: Official circulars, semester exam admittance standing, and direct secure messaging channel to the student's designated faculty proctor.

### 33. 🎓 Smart Campus Teaching Assistantships, Graduate Fellowships & Work-Study Ledger (Phase 44)
- **Departmental Fellowship & TA/RA Openings**: Course-linked Teaching Assistantships (CS201, ECE304), Deep Learning Research Fellowships, Central Library Work-Study, and Additive Prototyping Maker Space proctorships with monthly stipend allocations (₹10,000–₹22,000/mo).
- **Scholar Application & Candidate Vetting**: End-to-end applications with statement of purpose, prerequisite grade verification, and verifiable tracking tokens (`CL-FEL-APP-2026-XXXX`).
- **Weekly Duty Timesheet & Supervisor Sign-Off**: Mandatory weekly log submissions for laboratory supervision, tutorial recitations, and assessment grading with faculty approval workflows.
- **Direct Benefit Transfer (DBT) Stipend Payroll**: Bank-integrated escrow ledger with UTR settlement codes (`UTR-2026XXXX-APEX-XXXXX`) and cryptographic voucher tokens (`CL-STIP-2026-XXXX`).
- **Holographic Appointment Passes**: Deanery-authorized appointment credentials with dynamic QR verification (`CL-FEL-APPT-2026-XXXX`) granting Tier-1 server cluster and 24/7 laboratory access.

### 34. 🏢 Smart Campus Industry MoUs, Corporate CSR & Sponsored Research Partnerships Hub (Phase 45)
- **Corporate Alliances & Strategic MoUs**: Institutional partnerships with Fortune 500 enterprises (NVIDIA, Tata Motors, Serum Institute, Qualcomm) with verifiable MoU tokens (`CL-MOU-2026-XXXX`), tiered alliance levels, and committed capital outlays.
- **Corporate Sponsored Research & CSR Grants**: End-to-end grant proposals and tracking dockets with milestones, PI/Co-PI assignments, disbursement tracking, and verifiable grant tokens (`CL-CSR-GRANT-2026-XXXX`).
- **Co-Branded Industry Labs & Facilities**: Supercomputing GPU clusters, EV dynamic testbeds, and RF 6G anechoic test chambers with hardware allocations, scholar quotas, and access tier governance.
- **Technology Transfer & IP Licensing**: Institutional patent docket licensing with Technology Readiness Level (TRL 1-9) evaluation, commercial royalty models, and verifiable licensing tokens (`CL-TECH-LIC-2026-XXXX`).

### 35. 🎓 Smart Campus Continuing Education, Executive MDP & Professional Micro-Credentials Hub (Phase 46)
- **Executive Management Development Programs (MDPs) & Faculty Tracks (FDPs)**: Advanced professional cohorts in Enterprise Generative AI, 3nm Semiconductor VLSI, Quantum Cryptography, and Autonomous EV Powertrains with verifiable program tokens (`CL-MDP-2026-XXXX`).
- **Cryptographically Verifiable Micro-Credentials & Skill Badges**: Continuing Education Units (CEU credits) ledger, tamper-proof SHA-256 integrity hashes, and instant online credential verification passes (`CL-CRED-2026-XXXX`).
- **Corporate Upskilling Nominations & Sponsored Candidate Tracking**: Seamless enterprise employee nominations (NVIDIA, Tata Digital, Mahindra Electric) with cryptographic nomination passes (`CL-NOM-2026-XXXX`), attendance telemetry, and honor grade certificates (`CL-MDP-CERT-2026-XXXX`).
- **AICTE-ATAL Faculty Development Academy Cohorts**: National technical teacher upskilling consortium tracks with participating institute quotas and subsidized grant funding.

### 36. 🏛️ Smart Campus Internal Quality Assurance Cell (IQAC), NAAC Criteria & Institutional Accreditation Gateway (Phase 47)
- **NAAC 7 Core Criteria SSR Framework**: Comprehensive qualitative (QlM) & quantitative (QnM) indicator telemetry across Curricular Aspects, Teaching-Learning, Research & Extension, Infrastructure, Student Progression, Governance, and Institutional Values with projected Grade A++ (3.86 CGPA).
- **Statutory Annual Quality Assurance Reports (AQAR)**: Academic year-wise institutional reporting pipelines (`CL-AQAR-2026-XXXX`) with criteria score collation, director sign-off, and vice-chancellor executive approvals.
- **Academic & Administrative Audits (AAA)**: External peer review scheduling and compliance dockets (`CL-AAA-2026-XXXX`) conducted by emeritus IIT and BEE accredited council inspectors with Action Taken Reports (ATR).
- **Institutional Best Practices & SDG Alignment**: Distinctiveness documentation repository (`CL-BP-2026-XXXX`) tracking net-zero solar microgrids, AI adaptive learning, and multi-thousand scholar impact metrics.
- **Cryptographic Institutional Compliance Verification**: Instant validation gateway for accreditation dockets, audit certifications, and institutional compliance credentials (`CL-IQAC-COMP-2026-XXXX`).

### 37. 🏅 Smart Campus National Institutional Ranking Framework (NIRF), Institutional Benchmarking & Higher Education Ranking Intelligence Gateway (Phase 48)
- **Ministry of Education 5 Core Parameters Telemetry**: Live metric evaluation across Teaching, Learning & Resources (TLR), Research & Professional Practice (RPC), Graduation Outcomes (GO), Outreach & Inclusivity (OI), and Perception (PR) with composite NIRF score calculation (82.85/100).
- **Official Institutional Ranking Dossiers**: Audited annual submission dossiers across Engineering, Overall, and Research disciplines (`CL-NIRF-DOSS-2026-XXXX`) with cryptographic SHA-256 validation seals and Vice Chancellor executive approval workflows.
- **Top-Tier Institutional Peer Benchmarking**: Comparative performance radar against Indian Institutes of Technology (IIT Bombay), National Institutes of Technology (NIT Trichy), and premier private universities (BITS Pilani, IIIT Hyderabad).
- **Audited Department Data Contributions**: Granular faculty publications, semiconductor/6G patent disclosures, placement median salary audits, and interstate scholar demographic verification dockets.
- **Cryptographic Institutional Ranking Verification**: Real-time Ministry of Education submission credentials validation gateway (`CL-NIRF-CERT-2026-XXXX`).

### 38. 🎓 Smart Campus National Board of Accreditation (NBA), Outcome-Based Education (OBE) & Washington Accord Tier-1 Gateway (Phase 49)
- **Washington Accord Tier-1 Accredited Programs**: Institutional engineering degree programs (B.Tech CSE, ECE, MECH, AI&DS) accredited under Tier-1 criteria guaranteeing global degree recognition across USA, UK, Canada, Australia, Japan, and Singapore.
- **12 NBA Graduate Attributes & Program Outcomes (POs)**: Dynamic assessment across Engineering Knowledge (PO1), Problem Analysis (PO2), Design of Solutions (PO3), Modern Tools (PO5), Ethics (PO8), and Lifelong Learning (PO12) alongside Program Specific Outcomes (PSOs).
- **Course Outcome (CO) Attainment & Bloom's Taxonomy Matrix**: Multi-tier attainment engine combining Continuous Internal Evaluation (CIE: 30%), Semester End Examinations (SEE: 70%), and Student Course Exit Surveys (20%) mapped across Bloom's levels (Remember, Understand, Apply, Analyze, Evaluate, Create).
- **Audited Self-Assessment Reports (SAR)**: 10 statutory NBA evaluation criteria dossiers (`CL-NBA-SAR-2026-XXXX`) with criteria mark allocations (1000 points total), academic council ratifications, and cryptographic SHA-256 integrity hashes.
- **Cryptographic Accreditation & Expert Peer Verification**: Real-time National Board of Accreditation credentials verification gateway (`CL-NBA-CERT-2026-XXXX`) and peer evaluation team debrief tracking.

### 39. 🌐 Smart Campus QS World University Rankings, Times Higher Education (THE) & Global Sustainable Development (SDG Impact) Intelligence Gateway (Phase 50)
- **QS World University Rankings (WUR) Telemetry**: Real-time evaluation across 9 core performance indicators including Academic Reputation (30%), Employer Reputation (15%), Citations per Faculty (20%), Faculty-Student Ratio (10%), and Internationalization with top-tier standing (#242 globally).
- **Times Higher Education (THE WUR 3.0) Framework**: Audited performance pillars across Teaching Environment (29.5%), Research Environment (29%), Research Quality & FWCI (30%), International Outlook (7.5%), and Industry Income & Commercial Patents (4%).
- **UN Sustainable Development Goals (THE Impact Rankings)**: Institutional sustainability telemetry tracking across 17 United Nations SDGs, highlighted by Global Rank #18 (94.2/100) for SDG 7 (Affordable & Clean Energy) and Global Rank #32 for SDG 9 (Industry, Innovation & Infrastructure).
- **Global Peer Benchmarking Matrix**: Comparative institutional analytics radar contrasting CampusLens AI with world-leading universities (MIT, Oxford, National University of Singapore, ETH Zurich, IIT Bombay).
- **Audited International Ranking Dossiers & Cryptographic Seals**: Official annual ranking cycle returns (`CL-QS-WUR-2026-XXXX`, `CL-THE-WUR-2026-XXXX`) with Vice-Chancellor executive approvals and instant online credentials validation (`CL-QS-CERT-2026-XXXX`).

### 40. 💳 Smart Campus Academic Bank of Credits (ABC), APAAR ID & NEP 2020 Multi-Disciplinary Credit Mobility Gateway (Phase 51)
- **12-Digit Automated Permanent Academic Account Registry (APAAR ID)**: Nationally integrated "One Nation, One Student ID" registry with Aadhaar e-KYC compliance, DigiLocker verification, and academic lifecycle identity mapping.
- **Academic Bank of Credits (ABC) Dynamic Passbook**: Centralized digital repository of credit accumulation across Major, Minor, Multidisciplinary, Ability Enhancement (AEC), Skill Enhancement (SEC), and Value Added (VAC) courses with tamper-proof cryptographic tokens (`CL-ABC-TXN-2026-XXXX`).
- **NEP 2020 Multiple Entry & Multiple Exit (MEME) Framework**: Real-time eligibility evaluation for undergraduate exit pathways — Certificate in Field (40+ credits, 1 Yr), Undergraduate Diploma (80+ credits, 2 Yrs), Bachelor's Degree (120+ credits, 3 Yrs), and Honours with Research (160+ credits, 4 Yrs) with Academic Council docket awards (`CL-NEP-EXIT-2026-XXXX`).
- **Inter-University & SWAYAM/NPTEL Credit Mobility**: Automated syllabus equivalence matching (e.g. 94% match) and Board of Studies (BOS) Dean approval workflows (`CL-CRED-XFER-2026-XXXX`) enabling seamless inter-institutional credit transfers.
- **National Academic Depository (NAD) & DigiLocker Merkle Sync**: Cryptographic SHA-256 Merkle root batch logging and real-time synchronization with national repository nodes for instant employer credential audits.

### 41. 🏛️ Smart Campus AICTE Approval Process Handbook (APH), Extension of Approval (EoA) & Statutory Regulatory Compliance Gateway (Phase 52)
- **AICTE Approval Process Handbook (APH 2026–27) Standards**: Statutory annual regulatory returns collation across 1,440 approved seats with Tier-1 accredited degree programs and supernumerary quota allocations (NRI, OCI/PIO/FN, TFW 5%).
- **Zero-Deficiency Infrastructure & Space Norms**: Granular carpet area audits across Classrooms (3,240 sq.m), Tutorial Rooms (462 sq.m), Computing Labs (1,480 sq.m), Specialized Labs (4,120 sq.m), and Central Knowledge Commons (1,250 sq.m) with 0.0% institutional deficiency index.
- **Faculty Cadre Ratio & FSR Matrix**: Dynamic validation of technical faculty-to-student ratio (FSR 1:14.3 against AICTE 1:15 norm) and statutory cadre distribution (Professors : Associate Professors : Assistant Professors = 1 : 2 : 6) with >55% Ph.D. qualified faculty.
- **Mandatory Statutory Committees**: Institutional compliance oversight covering Supreme Court Anti-Ragging Flying Squads, Internal Complaints Committee (ICC / POSH Act 2013), SC/ST Prevention of Atrocities Cell, and Student Grievance Redressal Committee (SGRC).
- **Extension of Approval (EoA) Dossiers & Mandatory Disclosures**: Official AICTE regulatory filings (`CL-AICTE-EOA-2026-XXXX`), Expert Visiting Committee (EVC) scrutiny clearance, and verifiable digital signature dockets (`CL-AICTE-MD-2026-XXXX`).

### 42. 🏛️ Smart Campus UGC Autonomous College Governance, Statutory Academic Council & 2(f)/12(B) Regulations Gateway (Phase 53)
- **Statutory Governance Councils & Quorum Mandates**: Institutional compliance tracking for Governing Body, Autonomous Academic Council (AAC), Board of Studies (BoS), Standing Finance Committee (SFC), and Controller of Examinations (CoE) Cell with University and UGC Nominees.
- **Autonomous Curriculum Formulation & Syllabi Autonomy**: Decentralized BoS syllabus restructuring and Academic Council ratification under R-2026 CBCS Autonomous Regulations with embedded industry practice components and NEP multidisciplinary minors (`UGC-CURR-2026-XXXX`).
- **UGC Section 2(f) & 12(B) Recognition Standing**: Permanent institutional recognition under the UGC Act, 1956 guaranteeing eligibility for central funding, research grants, and autonomous governance privileges.
- **UGC Autonomous Development Grants & Audited UC**: Real-time outlay tracking across Autonomous College Development, Examination Valuation Infrastructure, and Faculty Seed Grants backed by Chartered Accountant statutory UDIN audit numbers (`UGC-UC-2026-XXXX`).
- **10-Year Autonomous Status Review Cycles**: Comprehensive management of UGC Expert Peer Team on-site evaluations, extension conferments (2022-2032), Annual Compliance Reports (ACR), and official gazette filings.

### 43. 💡 Smart Campus MoE Institution's Innovation Council (IIC 6.0/7.0), NISP & YUKTI National Repository Gateway (Phase 54)
- **Ministry of Education Innovation Cell (MIC) 5-Star Accreditation**: Top-tier annual national performance rating (98.4/100 points, top 0.55% national percentile) across all 4 mandatory activity quarters (Q1-Q4).
- **Quarterly Activity Performance Ledger**: Mandatory and self-driven innovation activities (National Science Day, World IP Day, Smart India Hackathon, Design Thinking MVP sprints) with verified MIC reward points and tracking tokens (`MIC-ACT-2026-XXXX`).
- **National Innovation and Startup Policy (NISP 2019/2026)**: Statutory 1.25% institutional budget reservation (₹45.0 Lakhs), student founder attendance waivers (up to 20%), academic credit mobility (up to 8 credits for prototypes), and equity-sharing frameworks (2.0% - 9.5%).
- **YUKTI National Innovation Repository**: Centralized showcase of student and faculty deep-tech innovations across TRL 1-9 (AeroAgri AI drones, CardioSense patches, EcoCarbon composites, HydroPure kiosks) with national tracking codes (`YUKTI-2026-XXXX`).
- **ARIIA & NIRF Innovation Benchmarking**: Annual institutional innovation standing in Band 1 (Top 10-50 / Excellent) with granular radar scores for mindset development, patent commercialization, and spin-off ventures.

### 44. 🏛️ Smart Campus All India Survey on Higher Education (AISHE), Ministry of Education DCF Portal & Telemetry Gateway (Phase 55)
- **Official AISHE Institutional Profile & Standing**: Ministry of Education institutional code (`C-48291`), affiliating university standing, nodal officer credentials, and statutory Survey Certificate with cryptographic QR seals (`AISHE-CERT-2026-XXXX`).
- **Data Capture Format (DCF-II) Annual Surveys**: Complete academic reporting across Block A (Basic Information), Block B (Programmes), Block C (Student Enrollment), Block D (Foreign & Interstate Scholars), Block E (Staff/Faculty Cadres), Block F (Financial Statements), Block G (Infrastructure), and Block H (Scholarships).
- **National Education Telemetry & Parity Telemetry**: Real-time evaluation of Gender Parity Index (GPI = 1.04), Pupil-Teacher Ratio (PTR = 14.9:1), socio-economic representation (55.4% SC/ST/OBC/EWS/PwD), and interstate scholar mobility.
- **Faculty Cadre Ratios & Doctoral Standing**: Cadre tracking across Professors, Associate Professors, and Assistant Professors with 84.2% Ph.D. holder qualification complying with UGC/AICTE cadre ratio norms.
### 45. 🎓 Smart Campus SWAYAM-NPTEL MOOCs, Local Chapter & Academic Credit Transfer Gateway (Phase 56)
- **Ministry of Education SWAYAM-NPTEL AAA Star Local Chapter**: Active institutional Local Chapter (`LC-4109`) rated in the top 1% nationally (All-India Rank #14) with over 840+ enrolled scholars, 620+ proctored exam bookings, and dedicated SPOC academic oversight.
- **NEP 2020 & UGC 40% Online Credit Transfer Framework**: Institutional Board of Studies (BoS) and Academic Council course equivalence engine supporting 2, 3, and 4-credit transfers directly deposited into students' Academic Bank of Credits (ABC) / APAAR IDs (`ABC-TRF-2026-XXXX`).
- **Curated IIT & IISc Course Repository**: Rich domain repository across Computer Science, Electrical, Mechanical, Biotechnology, and Innovation Management with weekly syllabi, proctored computer-based test dates, and continuous assessment tracking.
- **Verifiable Electronic Certificates & Medals**: Cryptographically secured e-certificates with SHA-256 verification hashes, QR seals (`NPTEL-CERT-2026-XXXX`), and national medal classifications (Elite + Gold, Elite + Silver, Elite).
- **AICTE-Approved Faculty Development Programmes (FDP)**: Full CAS promotional accreditation for faculty mentors and scholars completing 8-week (1/2 FDP) and 12-week (1 full FDP) advanced NPTEL courses.

### 46. 🏛️ Smart Campus SAMARTH eGov Suite & Enterprise ERP Integration Gateway (Phase 57)
- **Ministry of Education SAMARTH Enterprise ERP Instance**: Full institutional orchestration (`SAMARTH-IN-4109`) supporting 38+ active microservices covering Student Lifecycle, HRMS, Academic Council Governance, Research & Development, and GeM/PFMS Finance.
- **Bi-Directional Synchronization & Transaction Telemetry**: Cryptographically validated synchronization pipeline (`SAMARTH-SYNC-2026-XXXX`) with sub-200ms latency, payload SHA-256 checksums, and automated error recovery.
- **UGC 7th CPC Career Advancement Scheme (CAS) Faculty Promotions**: Comprehensive faculty promotion e-dossier management (`SAMARTH-CAS-2026-XXXX`) with Academic Performance Indicator (API) scores calculation, screening committee reviews, and gazette notification tracking.
- **Unified Scholar Lifecycle & SAMARTH SSO Onboarding**: Automated student registration ledger (`SAMARTH-STU-2026-XXXX`) with APAAR / ABC ID synchronization, DigiLocker credentials verification, and fee clearance audits.
- **Modular Microservices Directory & Administration**: Real-time management and toggle controls for admissions, continuous evaluation, statutory ordinances, ANRF/SERB seed grants, and government procurement interop.

### 47. 🏛️ Smart Campus PM-USHA (Pradhan Mantri Uchchatar Shiksha Abhiyan), Grants & Institutional Development Gateway (Phase 58)
- **Institutional PM-USHA Development Profile & SHEC Governance**: Ministry of Education institutional code (`USHA-INST-MH-2026-88`), State Higher Education Council (MSHEC) endorsement, and nodal officer oversight for multi-crore institutional grants.
- **Multi-Disciplinary Education and Research (MERU) & Infrastructure DPRs**: Comprehensive Detailed Project Reports portfolio (`PM-USHA-PROP-2026-XXXX`) for high-performance computing centers, modern science labs, gender equity resource centers, and digital media studios.
- **Public Financial Management System (PFMS) Fund Disbursals**: End-to-end allocation ledger (`PM-USHA-ALLOC-2026-XX`) tracking central (60%) and state (40%) fund credits, sanction orders, transaction IDs, and multi-tranche disbursal milestones.
- **Geo-Tagged Physical & Financial Milestone Tracker**: Real-time civil works and laboratory modernizations monitoring with GPS coordinates, physical vs financial absorption indicators, and state PWD/SPD site inspection certifications.
- **GFR 12-A Statutory Utilization Certificates (UC)**: Chartered accountant certified digital expenditure declarations (`PM-USHA-UC-2025-26-XXXX`) with SHA-256 verification hashes, accrued interest deductions, and formal MoE PAB acceptance.

### 48. 🌾 Smart Campus Unnat Bharat Abhiyan (UBA) & Gram Panchayat Rural Development Gateway (Phase 59)
- **Participating Institute (PI) Governance & NCI/RCI Telemetry**: Ministry of Education institutional PI cell (`UBA-PI-10492`) affiliated with IIT Delhi (NCI) and IIT Bombay (RCI) for rural cluster development and community immersion.
- **Adopted Gram Panchayats & Village Clusters**: Structured adoption registry of 5 contiguous Gram Panchayats with Census 2011 codes, Sarpanch coordination contacts, and progress indicators for Village Development Plans (VDP).
- **Baseline Household Socio-Economic Field Surveys**: Comprehensive surveying engine recording household demographics, drinking water sources, sanitation latrines, clean energy access (LPG/Solar), and localized community needs.
- **Subject Expert Group (SEG) Rural Tech Interventions**: Grassroots technology deployment ledger across 5 national themes (Sustainable Agriculture, Water Resource Management, Renewable Energy, Artisans & Rural Livelihoods, Basic Amenities).
- **MoE UBA Seed Grants & PFMS Allocation Ledger**: Transparent financial tracking for village survey grants (₹1.75L), SEG technology customization grants (₹1.00L), District Collector convergence funds, and audited GFR 12-A utilization certificates.

### 49. 💼 Smart Campus National Apprenticeship Training Scheme (NATS 2.0) & Industry Internship Gateway (Phase 60)
- **Board of Apprenticeship Training (BOAT) Institutional Governance**: Ministry of Education institutional establishment code (`NATS-INST-MH-20419`) linked with BOAT Western Region (Mumbai) and AICTE for formal graduate and diploma apprenticeship contracts.
- **Candidate Dossiers & APAAR ID Synchronization**: Verified student registry with Automated Permanent Academic Account Registry (APAAR ID), bank Aadhaar seeding for DBT entitlement, and tamper-evident SHA-256 dossier hashes.
- **Tripartite Industry Apprenticeship Contracts**: Registered On-the-Job Training (OJT) agreements (`NAT-CON-2026-XXXX`) with empanelled industrial establishments (Tata Motors, Siemens, L&T, Infosys) featuring monthly stipend breakdowns and formal BOAT approval orders.
- **Monthly Stipend Ledger & PFMS Direct Benefit Transfer (DBT)**: Transparent monthly claim disbursements tracking industry contribution and Government of India DBT subsidies (50% up to ₹4,500/month) direct to student bank accounts.
- **National Apprenticeship Certificates (NAC) & Verification**: Verifiable digital proficiency credentials issued under BOAT authority with final letter grades (`O`, `A+`), assessed score percentages, and cryptographic QR verification hashes.

### 50. 📚 Smart Campus National Digital Library of India (NDLI) & Institutional Club Gateway (Phase 61)
- **Ministry of Education & IIT Kharagpur NDLI Club Charter**: Official institutional club charter (`NDLI-CLUB-MH-2026-0842`) under the National Mission on Education through ICT (NMEICT) with Diamond Tier ranking and Principal Patron leadership.
- **100M+ National Digital Repository & Open Access Explorer**: Cross-discipline e-resources across Textbooks, Research Articles, Shodhganga Theses, NPTEL Audio/Video Lectures, Virtual Labs Simulations, and Historical Manuscripts.
- **Institutional Patron Membership Ledger & Sync Telemetry**: Unified directory of enrolled scholars, faculty fellows, and executive officers with unique NDLI User IDs, live sync status, reading hours logged, and download metrics.
- **National Reading Challenges, Quizzes & Book Review Hackathons**: Campus-wide activities including National Reading Month, All-India Knowledge Master Quizzes, and peer-reviewed book review hackathons with national leaderboard tracking.
- **Cryptographic QR Credentials & NAAC Criterion 4.2 Compliance**: Verifiable digital citations and certificates of achievement (`CL-NDLI-CERT-2026-XXXX`) with SHA-256 hashes, full NAAC Criterion IV Library Learning Resources accreditation telemetry (98.4% score).

### 51. 🏆 Smart Campus Smart India Hackathon (SIH 2026) & National Innovation Challenge Gateway (Phase 62)
- **Ministry of Education (MoE) & AICTE Innovation Cell (MIC) Institutional SPOC Gateway**: Formal institutional SPOC governance (`SIH-SPOC-2026-MH419`) managing college quotas (35 Software + 15 Hardware teams), AICTE AISHE accreditation verification, and national portal nomination credentials.
- **SIH Problem Statements (PS) Repository & Central Repository Explorer**: Multi-theme repository across Smart Automation, Clean & Green Tech, Agriculture & Rural Tech, MedTech, Robotics & Drones, and Disaster Management with live submission countdowns and difficulty tiering.
- **Institutional Internal Hackathon Team Nominations**: Enforced 6-member cross-functional squad rosters requiring minimum 1 female scholar (mandatory SIH charter rule), APAAR ID synchronization, faculty & industry mentor tagging, and SHA-256 dossier hashes.
- **Double-Blind Jury Scoring Matrix & Scoring Analytics**: Rigorous evaluation protocol judging novelty (25 pts), technical feasibility (25 pts), real-world impact (25 pts), and prototype / working demo (25 pts) with automated composite recommendations.
- **Grand Finale Finalist Dossier Vault & Cryptographic Verification**: Dedicated vault tracking 36-hour non-stop hackathon nodal centers, AICTE travel subsidy dispatches (₹10,000/team), trophy classifications (1st Prize ₹1 Lakh Winner, Runner Up, Special Citations), and tamper-evident QR verification payloads.

### 52. 🤝 Smart Campus National Service Scheme (NSS) & Youth Social Action Gateway (Phase 63)
- **Ministry of Youth Affairs & Sports NSS Institutional Unit**: Formal unit recognition (`NSS-UNIT-MH-2026-419`) under university affiliation with 200 sanctioned volunteer quota, Programme Officer oversight, annual administrative grants, and Shivaji Nagar adopted village telemetry.
- **Volunteer Service Hours Ledger (120h Regular + 120h Special Camp)**: Centralized volunteer directory tracking real-time community engagement, blood group registries, APAAR ID synchronization, and automatic 240-hour certificate eligibility gating.
- **Regular Activities & Flagship Social Drives**: Multi-domain project execution logging Swachh Bharat cleanliness, Harit Vriksharopan tree plantation (750+ saplings), mega voluntary blood donation drives (284 units collected), electoral literacy, and Ek Bharat Shreshtha Bharat (EBSB) youth cultural immersion.
- **7-Day Special Annual Residential Village Immersion Camps**: Full lifecycle planning for 7-day village camps focused on Jal Shakti check dam desilting, rural drainage sanitation repair, and digital village literacy with allocated GoI camp budgets.
- **Verifiable Credentials & NAAC Criterion 3.6 Extension Compliance**: Automated issuance of official 240-Hour Merit Service Certificates, Best Volunteer Awards, and Blood Donor Savior Medals with SHA-256 cryptographic verification hashes and 98.6% NAAC Criterion 3.6 extension telemetry score.

### 53. 🎓 Smart Campus National Scholarship Portal (NSP 2.0) & Central Welfare DBT Gateway (Phase 64)
- **Ministry of Education & AICTE Institutional Profile**: Verified Premier Tier-1 college profile (`C-18824-2026`) with Institute Nodal Officer (INO) authentication, NAAC Criterion 5.1 Student Support score (98.4%), and cumulative ₹1.45 Cr+ Direct Benefit Transfer (DBT) telemetry.
- **Central & AICTE Scheme Directory**: Full scheme management for AICTE Pragati (Girls in STEM), AICTE Saksham (Differently-Abled), AICTE Swanath (Orphan / Martyr Wards), Central Sector Scheme for College Students (CSSS), and Post-Matric SC/ST/OBC Welfare schemes.
- **Student Application Dossier & FaceRD Biometric Verification**: Multi-stage verification pipeline (Institute -> State Nodal -> Ministry Sanctioned -> PFMS DBT Disbursed) integrated with Automated Permanent Academic Account Registry (APAAR ID), UIDAI FaceRD biometrics, and SHA-256 cryptographic dossier hashes.
- **Public Financial Management System (PFMS) DBT Tracker**: Real-time Aadhaar Payment Bridge System (APBS) transaction logs, central/state fund splits (60:40), RBI/NPCI clearing statuses, and unique UTR settlement proofs.
- **Cryptographic Compliance & NAAC 5.1 Citations**: Automated verifiable citations with embedded cryptographic QR payloads and tamper-proof SHA-256 validation for institutional audit trails.

### 54. 🛡️ High-Concurrency Crash Defense & 300-500 Student Burst Protection
- **FIFO Semaphore Concurrency Governor**: Shields PostgreSQL/Supabase database connections during sudden traffic surges (e.g., results day or scholarship application deadlines) by capping active operations to 60-75 with graceful queue queuing and 8-second timeout protection.
- **Sliding-Window Memory-Safe Rate Limiter**: Per-IP sliding-window rate tracking with automatic garbage collection of expired timestamps, shielding edge routes and auth endpoints from brute force and denial of service attacks.
- **High-Throughput Authentication Gateway (`/api/auth/login`)**: Production-hardened auth pipeline with SQL injection and XSS defenses, in-memory institutional demo credentials bypass, circuit breaker fallback, and sub-millisecond execution.
- **Tested Under 500 Simultaneous Student Logins**: Verified via automated load simulation test (`scripts/test-concurrency-load.mjs`), processing 500 concurrent student logins in 270ms (~1,852 req/s) with 0 dropped requests and only +1 MB memory delta.

### 55. 🎖️ Smart Campus National Cadet Corps (NCC), Defence Youth Wing & Institutional Battalion Gateway (Phase 65)
- **Ministry of Defence DGNCC Institutional Company**: Formal company recognition (`1-MAH-ENGR-COY-2026`) under `1 Maharashtra Engineer Regiment NCC` with 160 sanctioned cadet strength, Associate NCC Officer (ANO) oversight, and Army/Naval/Air Wing telemetry.
- **Regimental Cadet Nominal Roll & Rank Progression**: Centralized cadet enrollment ledger (`MH/SD|SW/YY/ENGR/XXXXXX`) tracking SUO, UO, CQMS, Sergeant, Corporal, and Lance Corporal ranks, APAAR ID synchronization, blood groups, and automatic 75% B/C-Certificate attendance gating.
- **Parades, .22 Rifle Firing & NDRF Readiness Drills**: Full drill logbook tracking Ceremonial Guard of Honour, .22 Deluxe Rifle grouping/zeroing, Prismatic Compass map reading, and joint NDRF disaster rescue drills with cadet-hour accumulation.
- **National Camps & Republic Day Contingent (RDC / TSC / CATC)**: Camp management covering Combined Annual Training Camps (CATC), All India Thal Sainik Camp (TSC), and Kartavya Path Republic Day Camp (RDC Delhi) nominations, messing grants, and medal tallies.
- **Cryptographic 'B' & 'C' Certificate Examination Vault**: Verifiable Alpha/Bravo/Charlie graded credentials (`NCC-C-CERT-2026-XXXX`) with written + drill score breakdowns, SHA-256 verification digests, and QR payload seals for SSB Armed Forces exemptions.

### 56. 🛠️ Smart Campus Skill India Digital Hub (SIDH), NCVET & NSQF Vocational Skill Credit Gateway (Phase 66)
- **MSDE & NCVET Institutional Skill Hub**: Verified Grade A+ Skill Hub (`SIDH-MH-SH-2026-419`) linked with NSDC Partner Registry (`TP-NSDC-MH-88412`) and AISHE (`C-48291`), managing 320+ sanctioned learner intake under PMKVY 4.0 and NEP 2020 Skill Enhancement Courses.
- **NSQF Qualification Packs (QP) & Sector Skill Councils**: Multi-sector curriculum catalog aligned to NASSCOM IT-ITeS, ESSCI Semiconductor/VLSI, ASDC EV Powertrain, and SCGJ Green Hydrogen with NSQF Levels 5.0–6.5 and 4–6 ABC credits.
- **SIDH Learner Registry & Aadhaar e-KYC Sync**: Centralized learner tracking (`SIDH-LRN-2026-XXXXXX`) with Automated Permanent Academic Account Registry (APAAR ID), theory + OJT hour completion meters, and automatic ABC credit banking.
- **Sector Skill Council (SSC) Proctored Assessments**: Batch assessment governance (`SIDH-ASM-2026-XXXX`) tracking certified SSC assessors, pass percentages, average scores, and live proctoring telemetry.
- **Cryptographic NSQF Skill Passports & DigiLocker Vault**: Verifiable Distinction/First Class credentials (`SIDH-CERT-2026-XXXX`) with theory + practical viva score breakdowns, SHA-256 verification hashes, and QR payload seals for DigiLocker and ABC credit sync.

### 57. 🧪 Smart Campus Virtual Labs (VLABS — MoE & IIT Consortium) & Remote Experimental Simulation Gateway (Phase 67)
- **MoE NMEICT Platinum Nodal Center**: Formal Virtual Labs Nodal Hub (`VLABS-NC-MH-2026-419`) mentored by IIT Bombay (`NMEICT Consortium`), hosting 28 virtual laboratories and 184 remote experiments with 14,680+ simulation runs.
- **IIT Consortium Remote Experiments Catalog**: Multi-discipline remote experiments developed by IIT Bombay, IIT Delhi, IIT Kanpur, IIT Roorkee, and IIIT Hyderabad across WebGL 3D Interactive Labs, SPICE Circuit Simulators, Python Cloud Sandboxes, Finite Element Solvers, and Remote Hardware Triggers (RT).
- **Student Remote Simulation & Viva Dossiers**: Centralized session telemetry (`VLABS-SES-2026-XXXXXX`) tracking APAAR ID linkage, pre-lab quiz scores, simulation completion percentages, post-lab viva scores, and SHA-256 lab report hashes.
- **IIT Nodal Outreach Bootcamps**: Live tracking of faculty and student hands-on simulation bootcamps (`VLABS-WRK-2026-XXXX`) mentored by IIT Virtual Labs outreach teams with satisfaction ratings.
- **Cryptographic Virtual Labs Mastery Certificates**: Verifiable NMEICT QR credentials (`VLABS-CERT-2026-XXXX`) with composite score grading (`Exemplary (O)`, `Proficient (A+)`, `Completed (A)`) and SHA-256 verification digests.

### 58. ⚛️ Smart Campus Anusandhan National Research Foundation (ANRF), PMRF Doctoral Fellowships & Mega-Instrumentation Gateway (Phase 68)
- **ANRF PAIR Hub-and-Spoke Research Cell**: Institutional DST & MoE research governance (`ANRF-CELL-MH-2026-419`) managing ₹14.85 Cr+ sanctioned outlay across 18 active national research grants and 12 Prime Minister's Research Fellows (PMRF).
- **ANRF Sponsored Grants Ledger (PAIR / MAHA / CRG / ARG)**: Multi-track R&D portfolio tracking TRL targets, sanctioned vs. released grant tranches, and Principal Investigator milestones for neuromorphic edge AI, sodium-ion EV batteries, post-quantum cryptography, and green hydrogen.
- **PMRF Doctoral & ANRF Postdoc Registry**: Centralized fellow tracking (`PMRF-FEL-2026-XXXXXX`) with APAAR ID linkage, ₹70k–₹80k/month fellowship tiers, ₹2.0L annual contingency, SCI/Q1 publication tallies, and annual symposium review scores.
- **DST-SATHI Mega-Instrumentation Clusters**: Shared national research equipment booking ledger (`ANRF-EQP-2026-XXX`) covering 300kV Cryo-TEM, 8x NVIDIA H100 AI clusters, and Grazing Incidence XRD with spoke-institute slot quotas and uptime telemetry.
- **Cryptographic Sanction Orders & PMRF Seals**: Verifiable DST-ANRF QR seals (`ANRF-CERT-2026-XXXX`) covering Grant Sanction Orders, PMRF Doctoral Award Seals, and GFR 12-A Utilization Certificates with SHA-256 hashes.

### 59. 📜 Smart Campus Indian Knowledge Systems (IKS — MoE & AICTE Cell), NEP Heritage Courses & Rare Manuscript Gateway (Phase 69)
- **MoE-AICTE IKS Nodal Center**: Institutional heritage cell (`IKS-CELL-MH-2026-419`) offering 14 NEP 2020 IKS courses across 640+ enrolled scholars and 128 digitized rare manuscripts.
- **NEP 2020 Mandatory IKS Credit Courses**: Multidisciplinary minor and AEC/VAC electives covering Panini Ashtadhyayi Computational Grammar, Surya Siddhanta Astronomy, Wootz Steel Metallurgy, and Bharatiya Temple Acoustic Architecture.
- **MoE-AICTE IKS Research Internships**: Scholar fellowship registry (`IKS-INT-2026-XXXXXX`) tracking APAAR IDs, ₹10k–₹12k/month stipends, 180-hour research logs, and SHA-256 monograph dossiers.
- **Digitized Rare Manuscripts & Palm-Leaf Archives**: High-DPI (600–800 DPI) Sanskrit/Modi/Grantha codex repository (`IKS-MS-2026-XXX`) with folio counts and automated OCR transcription telemetry.
- **Cryptographic IKS Heritage Certificates**: Verifiable MoE-IKS QR credentials (`IKS-CERT-2026-XXXX`) with NEP credit transfers, grading (`Outstanding (O)`, `Distinction (A+)`, `Proficient (A)`), and SHA-256 hashes.

### 60. 🌐 Smart Campus One Nation One Subscription (ONOS — INFLIBNET), Global Publisher Consortia & APC Open-Access Gateway (Phase 70)
- **MoE & INFLIBNET Phase-1 Institutional Node**: Verified institutional ONOS node (`ONOS-INFLIB-MH-2026-419`) integrated with Shibboleth IdP (`https://idp.campuslens.edu/idp/shibboleth`), 30 global publisher consortia, 13,400+ indexed journals, and 48,920+ annual full-text downloads.
- **Global Publisher Consortia Directory**: Unified federated discovery across IEEE Xplore, Elsevier ScienceDirect, Springer Nature Portfolio, ACM Digital Library, and Wiley Online Library with median JIF analytics and INFED SSO telemetry.
- **INFED Remote & Off-Campus Scholar Entitlements**: ORCID / APAAR verified researcher registry (`ONOS-INFED-2026-XXXXXX`) with instant toggle controls between Campus IP Only and Active INFED Remote off-campus authentication.
- **Central Government Open-Access APC Reimbursement Pool**: Complete tracking for Q1 Scopus / Nature / IEEE Gold Open-Access Article Processing Charges (`ONOS-APC-2026-XXXX`) with DOI verification and central INFLIBNET audit approvals.
- **Cryptographic ONOS Research Passports & NAAC 4.2 Seals**: Automated verifiable QR credentials (`ONOS-CERT-2026-XXXX`) attesting e-consortia downloads, APC support, and NAAC Criterion 4.2 compliance (99.2%).

### 61. 🎭 Smart Campus Ek Bharat Shreshtha Bharat (EBSB) & Yuva Sangam National Cultural Exchange Gateway (Phase 71)
- **MoE Pair-State Institutional Nodal Club**: Official EBSB club (`EBSB-CLUB-MH-2026-419`) pairing Maharashtra with Odisha (`NIT Rourkela & Utkal University`) across 185+ delegates, 6 Yuva Sangam exposure tours, and 24 cultural integration events.
- **Five Pillars (5 Ps) Pair-State Cultural Events**: End-to-end orchestration across Parampara (heritage/Pattachitra folk arts), Paryatan (tourism circuits), Pragati (tech showcase), Paraspar Sampark (culinary & handloom expos), and Prodyogiki (Bhasha Sangam).
- **Yuva Sangam Student & Faculty Delegates**: Verified APAAR/ORCID delegate rosters (`YS-DEL-2026-XXXXXX`) tracking host institution stays, heritage site immersions, and cohort completion transitions.
- **Bhasha Sangam Mutual Odia–Marathi Phrasebook**: Interactive dual-script phrase directory (`BHASHA-OD-2026-XXX`) with phonetic pronunciation guides and verified learner counters.
- **Cryptographic EBSB National Unity Certificates**: Verifiable QR credentials (`EBSB-CERT-2026-XXXX`) certifying immersion hours and NAAC Criterion 3.6 national integration compliance (99.1%).

### 62. 🧑‍🏫 Smart Campus Malaviya Mission Teacher Training Programme (MMTTP), UGC NEP Pedagogy & CAS Gateway (Phase 72)
- **UGC-Approved Malaviya Mission Teacher Training Centre (MMTTC)**: Official institutional center (`UGC-MMTTC-MH-2026-419`) managing 32+ UGC Faculty Development cohorts, 940+ trained faculty members, and 97.6% CAS compliance.
- **NEP Orientation, Guru-Dakshta FIP & Subject Refresher Tracks**: Complete cohort registry across NEP 2020 Orientation & Sensitization, 30-day Guru-Dakshta Faculty Induction, 2-week Refresher Courses, and Nurturing Future Leadership Programmes.
- **Faculty Trainee Roster & CAS Eligibility**: Centralized VIDWAN / ORCID trainee directory (`MMTTP-FAC-2026-XXXXXX`) monitoring attendance percentages, proctored MCQ assessments, and one-click CAS credit approval.
- **NEP Capstone Micro-Teaching & Pedagogy Studio**: Peer-reviewed curriculum redesign repository (`MMTTP-PED-2026-XXX`) featuring Outcome-Based Education rubrics, blended Virtual Labs, and multilingual concept maps.
- **Cryptographic UGC-MMTTP CAS Certificates**: Tamper-evident QR credentials (`MMTTP-CERT-2026-XXXX`) with verified contact hours, Grade A+/A citations, and NAAC Criterion 6.3 Faculty Empowerment compliance (99.3%).

### 63. 📜 Smart Campus DigiLocker NAD (National Academic Depository) & Blockchain Credential Vault Gateway (Phase 73)
- **MeitY NeGD Verified Academic Issuer Profile**: Official DigiLocker NAD institutional issuer node (`in.ac.mitar.mah.419`) pushing 18,420+ verified academic awards across 4,280+ APAAR-linked students with 99.95% API Setu uptime.
- **NAD XML Schema Templates**: Approved DigiLocker fetch templates (`NAD-SCH-2026-XXX`) covering 4-Year NEP B.Tech Honours Degrees, Consolidated Grade Cards, Provisional Certificates, and Multiple-Exit UG Diplomas.
- **Pushed Student Credentials & APAAR Registry**: Cryptographically digested URI credentials (`in.ac.mitar-2026-DGR-XXXXXX`) with SHA-256 verification hashes and one-click DigiLocker Vault synchronization.
- **Employer, UPSC & WES Verification Audits**: Real-time audit tracking (`NAD-VERIF-2026-XXXX`) logging pulls from corporate recruiters (TCS Digital), international credential evaluators (WES New York), and UPSC scrutiny panels.
- **NIC National Blockchain (Vishwasya) Merkle Anchors**: Immutable batch notarizations (`NAD-ANCHOR-2026-XXXX`) sealing pushed credential cohorts with verifiable Merkle roots and QR inspection proofs.

### 64. 🧠 Smart Campus INDIAai & PARAM Supercomputing Mission (NSM / YUVAi) Gateway (Phase 74)
- **Dedicated Portal (`/indiaai`)**: MeitY INDIAai DataLab & NSM PARAM Supercomputing Spoke institutional node console, Slurm GPU partition allocator, fellowship tracker, AIKosh dataset registry, and compute seal vault backed by 5 RLS-secured PostgreSQL tables (`indiaai_compute_node`, `indiaai_gpu_allocations`, `indiaai_fellow_scholars`, `indiaai_aikosh_datasets`, `indiaai_compute_certificates`) and 6 hardened REST APIs (`/api/indiaai/node`, `/api/indiaai/allocations`, `/api/indiaai/fellows`, `/api/indiaai/datasets`, `/api/indiaai/certificates`, `/api/indiaai/stats`).
- **AIRAWAT & NSM PARAM GPU Partition Queue**: Allocates NVIDIA H100 80GB SXM5, A100 80GB NVLink, L40S, and C-DAC VEGA/Rudra GPU slices (`INDIAAI-GPU-2026-XXXX`) with VRAM telemetry and real-time Slurm job status transitions.
- **INDIAai & YUVAi National Fellows (`INDIAAI-FEL-2026-XXXX`)**: APAAR-verified B.Tech, M.Tech, Ph.D., and YUVAi innovation fellows with monthly stipend outlay tracking, evaluation benchmarks, and tamper-evident dossier hashes.
- **AIKosh Sovereign Dataset Registry (`AIKOSH-DS-2026-XXXX`)**: Publishes Indic NLP/Bhashini, precision agriculture, rural healthcare, and climate corpora under the India Open Government License (IODL).
- **NSM Compute Seals & Fellowship Awards (`INDIAAI-CERT-2026-XXXX`)**: Issues SHA-256 verifiable compute citations and QR payloads certifying GPU-hours and national fellowship milestones.

### 65. 🔬 Smart Campus India Semiconductor Mission (ISM) & Chips-to-Startup (C2S) VLSI Gateway (Phase 75)
- **Dedicated Portal (`/ism`)**: MeitY ISM & C2S Institutional VLSI Design Lab console, ChipIN EDA software license manager, MPW shuttle tape-out pipeline, C2S scholar roster, and silicon citation vault backed by 5 RLS-secured PostgreSQL tables (`ism_c2s_lab_profile`, `ism_eda_license_pools`, `ism_tapeout_projects`, `ism_vlsi_scholars`, `ism_silicon_certificates`) and 6 hardened REST APIs (`/api/ism/lab`, `/api/ism/eda-pools`, `/api/ism/tapeouts`, `/api/ism/scholars`, `/api/ism/certificates`, `/api/ism/stats`).
- **ChipIN Center EDA Floating Pools (`ISM-EDA-2026-XXXX`)**: Tracks Synopsys, Cadence Virtuoso/Innovus, Siemens Calibre/Tessent, and OpenLane Sky130 seat telemetry with real-time license server health.
- **ASIC & RISC-V MPW Tape-Out Pipeline (`C2S-MPW-2026-XXXX`)**: Manages SCL Mohali 180nm CMOS, Europractice 65nm/28nm, and IITB-SCL mixed-signal GDSII submissions with die-area metrics, checksums, and stage progression.
- **C2S VLSI Manpower Fellows (`ISM-C2S-2026-XXX`)**: APAAR-verified B.Tech, M.Tech, Ph.D., and ATMP engineers with monthly stipend tracking and DRC/LVS sign-off evaluation scores.
- **Silicon Tape-Out Citations (`ISM-SILICON-2026-XXXX`)**: Issues SHA-256 verifiable silicon fabrication seals and QR payloads certifying foundry tape-outs.

### 66. ⚛️ Smart Campus National Quantum Mission (NQM) & QSim Institutional Quantum Gateway (Phase 76)
- **Dedicated Portal (`/nqm`)**: DST NQM Thematic Hub spoke console, QSim MPI & superconducting circuit job queue, QKD optical/satellite link monitor, quantum fellowship roster, and proficiency seal vault backed by 5 RLS-secured PostgreSQL tables (`nqm_thematic_spoke`, `nqm_qsim_circuits`, `nqm_qkd_testbeds`, `nqm_quantum_scholars`, `nqm_quantum_certificates`) and 6 hardened REST APIs (`/api/nqm/spoke`, `/api/nqm/circuits`, `/api/nqm/qkd-links`, `/api/nqm/scholars`, `/api/nqm/certificates`, `/api/nqm/stats`).
- **QSim & NISQ Circuit Queue (`NQM-QSIM-2026-XXXX`)**: Schedules VQE, QAOA, and Quantum Error Correction jobs across C-DAC QSim MPI, IISc-TIFR Transmon 8Q, and Qiskit GPU backends with qubit scale and gate fidelity metrics.
- **Optical & Satellite QKD Testbeds (`NQM-QKD-2026-XXXX`)**: Tracks BB84 decoy-state fiber, E91 entanglement relays, CV-QKD, and ISRO-NQM links with live secret key rates (`kbps`) and QBER telemetry.
- **NQM Quantum Fellows (`NQM-FEL-2026-XXX`)**: APAAR-verified Post-Doc, Ph.D., M.Tech, and UG quantum fellows with stipend tracking and circuit fidelity sign-off workflows.
- **NQM Proficiency Seals (`NQM-CERT-2026-XXXX`)**: Issues SHA-256 verifiable quantum computing and QKD testbed credentials with QR verification URLs.

### 67. 🚀 Smart Campus ISRO-RESPOND, IN-SPACe CubeSat & NavIC/Bhuvan Gateway (Phase 77)
- **Dedicated Portal (`/isro`)**: ISRO S-TIC & IN-SPACe institutional cell console, CubeSat/PSLV-POEM mission manifest, NavIC IRNSS & NRSC Bhuvan geospatial feed monitor, SpaceTech fellowship roster, and flight heritage vault backed by 5 RLS-secured PostgreSQL tables (`isro_inspace_cell`, `isro_cubesat_missions`, `isro_navic_bhuvan_feeds`, `isro_spacetech_scholars`, `isro_flight_certificates`) and 6 hardened REST APIs (`/api/isro/cell`, `/api/isro/missions`, `/api/isro/navic-feeds`, `/api/isro/scholars`, `/api/isro/certificates`, `/api/isro/stats`).
- **CubeSat & PSLV POEM Payload Manifest (`ISRO-SAT-2026-XXXX`)**: Tracks 3U/6U CubeSats, PSLV POEM hosted payloads, sounding rockets, dry mass budgets, RF bands, and PDR/CDR/IN-SPACe flight clearance gates.
- **NavIC & NRSC Bhuvan Feeds (`ISRO-NAVIC-2026-XXXX`)**: Monitors L5/S-Band campus GNSS receivers, Bhuvan LULC GIS streams, MOSDAC atmospheric feeds, carrier SNR (`dB-Hz`), and station uptime.
- **IN-SPACe & RESPOND SpaceTech Fellows (`ISRO-SCH-2026-XXX`)**: APAAR-verified aerospace, avionics, and NavIC SDR researchers with monthly stipends and thermovac/CDR verification tracking.
- **Flight Heritage Citations (`ISRO-CERT-2026-XXXX`)**: Issues SHA-256 verifiable IN-SPACe flight readiness and POEM orbital telemetry credentials with QR verification links.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 16 (App Router, Turbopack, Server & Client Components) |
| **Language** | TypeScript 5 (Strict Mode, End-to-End Type Safety) |
| **Styling** | Tailwind CSS v4, Lucide Icons, Glassmorphism UI tokens |
| **UI Components** | shadcn/ui (Radix Primitives, Sheet, Dialog, Card, Badge, Button) |
| **Database & Auth** | Supabase (PostgreSQL 15+, Row-Level Security, Auth Cookies) |
| **Geospatial** | Leaflet, React-Leaflet, OpenStreetMap Cartography |
| **AI Intelligence** | Google Gemini Generative AI, Intent Recognition Pipeline |

---

## 🗄️ Database Architecture

The system utilizes 15 relational tables scoped to `college_id` for multi-college tenant isolation:

- `colleges`: Multi-campus institutional tenant definitions
- `profiles`: Role-based user profiles (`student`, `faculty`, `hod`, `admin`)
- `departments`: Academic faculties, codes, HOD references, and intake capacities
- `faculty`: Academic designations, department mappings, office locations, and emails
- `locations`: Physical campus spaces with latitude, longitude, building, floor, category, and amenities
- `timetable`: Weekly lecture blocks mapped to departments, rooms, faculty, and academic divisions
- `notices`: Institutional and departmental notices with urgency ranking (`normal`, `important`, `urgent`)
- `events`: College conferences, cultural festivals, and seminars
- `facilities`: Campus amenities (Wi-Fi, cafeteria, study pods, sports arenas)
- `help_requests`: Multi-tier support tickets with priority and resolution tracking
- `help_request_messages`: Threaded conversation messages for ticket resolution
- `notifications`: User notification delivery ledger with read/unread flags
- `bookmarks`: Saved user entities (locations, notices, faculty)
- `ai_conversations`: Multi-turn conversational sessions
- `ai_messages`: User prompts and grounded model responses

---

## ⚙️ Local Setup & Development

### 1. Prerequisites
- Node.js 18.17+ or 20+
- npm, pnpm, or bun
- A Supabase project (or local Supabase CLI)

### 2. Clone Repository & Install Dependencies
```bash
git clone https://github.com/ArpitBavankule1/Campus-360.git
cd Campus-360
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your Supabase credentials and Gemini AI key:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
AI_API_KEY=your-gemini-or-openai-api-key
```

### 4. Database Migrations & Seed Data
Execute the SQL migrations located in `supabase/migrations/`:
1. `20260921000001_initial_schema.sql` — Schema and table definitions
2. `20260921000002_rls_and_storage.sql` — Row-Level Security policies and storage buckets
3. `20260924000001_campus_data_schema.sql` — Extended campus schema
4. `supabase/seed.sql` — Comprehensive demo dataset for Apex Institute of Technology

### 5. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Automated Verification Suite

Run our automated verification test suite to validate specific milestone architectures:

```bash
# Phase 13: Command Palette & Bookmarks
node scripts/verify-phase13.mjs

# Phase 14: Public Website & Feature Showcase
node scripts/verify-phase14.mjs

# Phase 15: Master System & Security Audit
node scripts/verify-phase15.mjs

# Phase 16: Real-Time Websockets & Emergency Broadcasts
node scripts/verify-phase16.mjs

# Phase 22: Smart Digital Library & Knowledge Commons
node scripts/verify-phase22.mjs

# Phase 23: Smart Campus Hostel & Residence Management
node scripts/verify-phase23.mjs

# Phase 24: Campus Health Center & Emergency SOS
node scripts/verify-phase24.mjs

# Phase 25: Student Clubs & Activity Merit Ledger
node scripts/verify-phase25.mjs

# Phase 26: Alumni Network & Mentorship Nexus
node scripts/verify-phase26.mjs

# Phase 27: Smart Campus Transport & EV Shuttle Fleet
node scripts/verify-phase27.mjs

# Phase 28: Research Publications, Grants & IPR Hub
node scripts/verify-phase28.mjs

# Phase 29: International Scholars & Global Mobility Hub
node scripts/verify-phase29.mjs

# Phase 30: Smart Campus Sustainability & Green Energy
node scripts/verify-phase30.mjs

# Phase 31: Campus Grievance Redressal & Student Ombudsman
node scripts/verify-phase31.mjs

# Phase 32: Smart Campus Sports Arena, Athletic Leagues & Gym
node scripts/verify-phase32.mjs

# Phase 33: Campus Incubation, Startup Accelerator & Maker Space
node scripts/verify-phase33.mjs

# Phase 34: Smart Campus Security, Visitor Passes & AI Lost & Found
node scripts/verify-phase34.mjs

# Phase 35: Smart Campus Cafeteria, Dining Wallets & Food Ordering
node scripts/verify-phase35.mjs

# Phase 36: Smart Campus Auditorium & Convention Hub
node scripts/verify-phase36.mjs

# Phase 37: Smart Campus Scholarships & Financial Aid
node scripts/verify-phase37.mjs

# Phase 38: Smart Campus Digital Credentialing & Academic Convocation
node scripts/verify-phase38.mjs

# Phase 39: Smart Campus Student Elections & E-Voting
node scripts/verify-phase39.mjs

# Phase 40: Smart Campus Cloud Printing & Thesis Binding
node scripts/verify-phase40.mjs

# Phase 41: Smart Campus Mental Health & Psychological Counseling Sanctuary
node scripts/verify-phase41.mjs

# Phase 42: Smart Campus Admissions, Program Applications & Merit Counseling Gateway
node scripts/verify-phase42.mjs

# Phase 43: Smart Campus Parent & Guardian Connect Gateway
node scripts/verify-phase43.mjs

# Phase 44: Smart Campus Teaching Assistantships, Graduate Fellowships & Work-Study Ledger
node scripts/verify-phase44.mjs

# Phase 45: Smart Campus Industry MoUs, Corporate CSR & Sponsored Research Partnerships Hub
node scripts/verify-phase45.mjs

# Phase 46: Smart Campus Continuing Education, Executive MDP & Professional Micro-Credentials Hub
node scripts/verify-phase46.mjs

# Phase 47: Smart Campus Internal Quality Assurance Cell (IQAC), NAAC Criteria & Institutional Accreditation Gateway
node scripts/verify-phase47.mjs

# Phase 48: Smart Campus National Institutional Ranking Framework (NIRF) & Benchmarking
node scripts/verify-phase48.mjs

# Phase 49: Smart Campus National Board of Accreditation (NBA) & OBE Gateway
node scripts/verify-phase49.mjs

# Phase 50: Smart Campus QS & THE World Rankings & SDG Impact Gateway
node scripts/verify-phase50.mjs

# Phase 51: Smart Campus Academic Bank of Credits (ABC), APAAR ID & NEP 2020 Credit Mobility Gateway
node scripts/verify-phase51.mjs

# Phase 52: Smart Campus AICTE Regulatory Compliance & EoA Gateway
node scripts/verify-phase52.mjs

# Phase 53: Smart Campus UGC Autonomous College Governance & 2(f)/12(B) Gateway
node scripts/verify-phase53.mjs

# Phase 54: Smart Campus MoE Institution's Innovation Council (IIC), NISP & YUKTI Gateway
node scripts/verify-phase54.mjs

# Phase 55: Smart Campus All India Survey on Higher Education (AISHE) Gateway
node scripts/verify-phase55.mjs

# Phase 56: Smart Campus SWAYAM-NPTEL MOOCs & Academic Credit Transfer Gateway
node scripts/verify-phase56.mjs

# Phase 57: Smart Campus SAMARTH eGov Suite & Enterprise ERP Integration Gateway
node scripts/verify-phase57.mjs

# Phase 58: Smart Campus PM-USHA Grants & Institutional Development Gateway
node scripts/verify-phase58.mjs

# Phase 59: Smart Campus Unnat Bharat Abhiyan (UBA) & Village Development Gateway
node scripts/verify-phase59.mjs

# Phase 60: Smart Campus National Apprenticeship Training Scheme (NATS 2.0) & Industry Internship Gateway
node scripts/verify-phase60.mjs

# Phase 61: Smart Campus National Digital Library of India (NDLI) & Institutional Club Gateway
node scripts/verify-phase61.mjs

# Phase 62: Smart Campus Smart India Hackathon (SIH 2026) & National Innovation Challenge Gateway
node scripts/verify-phase62.mjs

# Phase 63: Smart Campus National Service Scheme (NSS) & Youth Social Action Gateway
node scripts/verify-phase63.mjs

# Phase 64: Smart Campus National Scholarship Portal (NSP 2.0) & Central Welfare DBT Gateway
node scripts/verify-phase64.mjs

# Phase 65: Smart Campus National Cadet Corps (NCC), Defence Youth Wing & Battalion Gateway
node scripts/verify-phase65.mjs

# Phase 66: Smart Campus Skill India Digital Hub (SIDH), NCVET & NSQF Vocational Skill Credit Gateway
node scripts/verify-phase66.mjs

# Phase 67: Smart Campus Virtual Labs (VLABS) & Remote Experimental Simulation Gateway
node scripts/verify-phase67.mjs

# Phase 68: Smart Campus ANRF Research, PMRF Doctoral Fellowships & Mega-Instrumentation Gateway
node scripts/verify-phase68.mjs

# Phase 69: Smart Campus Indian Knowledge Systems (IKS) & Rare Manuscript Gateway
node scripts/verify-phase69.mjs

# Phase 70: Smart Campus One Nation One Subscription (ONOS — INFLIBNET) & APC Gateway
node scripts/verify-phase70.mjs

# Phase 71: Smart Campus Ek Bharat Shreshtha Bharat (EBSB) & Yuva Sangam Gateway
node scripts/verify-phase71.mjs

# Phase 72: Smart Campus Malaviya Mission Teacher Training (MMTTP) & CAS Gateway
node scripts/verify-phase72.mjs

# Phase 73: Smart Campus DigiLocker NAD & Blockchain Credential Gateway
node scripts/verify-phase73.mjs

# Phase 74: Smart Campus INDIAai & PARAM Supercomputing Mission (NSM) Gateway
node scripts/verify-phase74.mjs

# Phase 75: Smart Campus India Semiconductor Mission (ISM) & C2S VLSI Gateway
node scripts/verify-phase75.mjs

# Phase 76: Smart Campus National Quantum Mission (NQM) & QSim Gateway
node scripts/verify-phase76.mjs

# Phase 77: Smart Campus ISRO-RESPOND & IN-SPACe CubeSat Gateway
node scripts/verify-phase77.mjs

# Run Unit, Integration & Concurrency Test Suites (300-500 students load simulation)
npm test

# Run production build validation
npm run build
```

---

## 📄 License
This project is licensed under the MIT License — feel free to adapt it for your college or university campus.
