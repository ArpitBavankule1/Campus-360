// ===========================================
// CampusLens AI — TypeScript Type Definitions
// ===========================================

// --- Database Entity Types ---

export type UserRole = "student" | "faculty" | "hod" | "admin";

export type NoticePriority = "normal" | "important" | "urgent";

export type HelpRequestStatus =
  | "submitted"
  | "under_review"
  | "in_progress"
  | "resolved";

export type HelpRequestCategory =
  | "academic_query"
  | "technical_issue"
  | "campus_facility"
  | "general_question"
  | "complaint";

export type NotificationType =
  | "notice"
  | "event"
  | "schedule_change"
  | "query_update"
  | "announcement";

export type LocationCategory =
  | "department"
  | "classroom"
  | "laboratory"
  | "library"
  | "auditorium"
  | "cafeteria"
  | "sports"
  | "parking"
  | "administrative"
  | "medical"
  | "hostel"
  | "computer_center"
  | "other";

// --- Core Models ---

export interface College {
  id: string;
  name: string;
  code: string;
  description: string | null;
  logo_url: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  website: string | null;
  created_at: string;
}

export interface Profile {
  id: string;
  college_id: string;
  full_name: string;
  email: string;
  student_id: string | null;
  department_id: string | null;
  year: number | null;
  division: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
}

export interface Department {
  id: string;
  college_id: string;
  name: string;
  code: string;
  description: string | null;
  hod_id: string | null;
  building: string | null;
  room_number: string | null;
  contact_email: string | null;
  created_at: string;
}

export interface Faculty {
  id: string;
  college_id: string;
  department_id: string;
  name: string;
  email: string;
  designation: string | null;
  room_number: string | null;
  subjects: string[] | null;
  photo_url: string | null;
  created_at: string;
}

export interface Location {
  id: string;
  college_id: string;
  name: string;
  category: LocationCategory;
  building: string | null;
  floor: string | null;
  room_number: string | null;
  description: string | null;
  latitude: number | null;
  longitude: number | null;
  image_url: string | null;
  opening_hours: string | null;
  contact: string | null;
  created_at: string;
}

export interface TimetableEntry {
  id: string;
  college_id: string;
  department_id: string;
  year: number;
  division: string;
  day: string;
  start_time: string;
  end_time: string;
  subject: string;
  faculty_id: string | null;
  room_number: string | null;
}

export interface Event {
  id: string;
  college_id: string;
  department_id: string | null;
  title: string;
  description: string | null;
  event_date: string;
  start_time: string | null;
  end_time: string | null;
  location_id: string | null;
  organizer: string | null;
  image_url: string | null;
  registration_url: string | null;
  created_at: string;
}

export interface Notice {
  id: string;
  college_id: string;
  department_id: string | null;
  title: string;
  description: string;
  priority: NoticePriority;
  attachment_url: string | null;
  published_by: string | null;
  published_at: string;
  created_at: string;
}

export interface Facility {
  id: string;
  college_id: string;
  name: string;
  description: string | null;
  location_id: string | null;
  opening_hours: string | null;
  contact: string | null;
  image_url: string | null;
}

export interface HelpRequest {
  id: string;
  college_id: string;
  student_id: string;
  category: HelpRequestCategory;
  subject: string;
  description: string;
  attachment_url: string | null;
  priority: NoticePriority;
  status: HelpRequestStatus;
  assigned_to: string | null;
  response: string | null;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  college_id: string;
  user_id: string;
  title: string;
  message: string;
  type: NotificationType;
  is_read: boolean;
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  location_id: string;
  created_at: string;
}

export interface AIConversation {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
}

export interface AIMessage {
  id: string;
  conversation_id: string;
  role: "user" | "assistant";
  message: string;
  created_at: string;
}

// --- Joined / Extended Types ---

export interface TimetableWithFaculty extends TimetableEntry {
  faculty?: Faculty;
}

export interface NoticeWithDepartment extends Notice {
  department?: Department;
}

export interface EventWithLocation extends Event {
  location?: Location;
  department?: Department;
}

export interface HelpRequestWithProfile extends HelpRequest {
  profile?: Profile;
}

// --- Navigation ---

export interface NavItem {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: NavItem[];
}

// --- Phase 18: Campus Facility & Resource Booking Types ---

export type FacilityBookingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled"
  | "completed";

export interface FacilityBooking {
  id: string;
  college_id: string;
  facility_id: string;
  user_id: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  purpose: string;
  attendees_count: number;
  status: FacilityBookingStatus;
  booking_pass_code: string;
  approved_by?: string | null;
  rejection_reason?: string | null;
  created_at: string;
  updated_at: string;
  facility?: Facility;
  user_name?: string;
  user_email?: string;
  user_role?: UserRole;
}

export interface FacilityBookingSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  bookingId?: string;
  purpose?: string;
}

// --- Phase 19: Academic Examinations & Grade Analytics Types ---

export type ExamType = "mid_term" | "end_sem" | "practical" | "viva";
export type LetterGrade = "O" | "A+" | "A" | "B+" | "B" | "C" | "F";
export type GradeRecordStatus = "passed" | "failed" | "under_revaluation";

export interface ExamSchedule {
  id: string;
  college_id: string;
  department_id?: string | null;
  semester: string;
  subject_code: string;
  subject_name: string;
  exam_date: string;
  start_time: string;
  end_time: string;
  room_number: string;
  building_name: string;
  total_marks: number;
  exam_type: ExamType;
  created_at?: string;
}

export interface ExamHallTicket {
  id: string;
  college_id: string;
  student_id: string;
  student_name: string;
  roll_number: string;
  enrolled_program: string;
  semester: string;
  hall_ticket_number: string;
  is_eligible: boolean;
  attendance_percentage: number;
  fee_clearance: boolean;
  qr_verification_code: string;
  exam_center: string;
  schedules: ExamSchedule[];
  instructions: string[];
}

export interface ExamSeating {
  id: string;
  exam_schedule_id: string;
  student_id: string;
  roll_number: string;
  student_name: string;
  subject_code: string;
  subject_name: string;
  room_number: string;
  building_name: string;
  floor: string;
  bench_number: string;
  exam_date: string;
  start_time: string;
  end_time: string;
}

export interface StudentGradeRecord {
  id: string;
  student_id: string;
  semester: string;
  subject_code: string;
  subject_name: string;
  credits: number;
  internal_marks: number;
  endsem_marks: number;
  total_marks: number;
  grade: LetterGrade;
  grade_point: number;
  status: GradeRecordStatus;
}

export interface SemesterTranscriptSummary {
  semester: string;
  totalCredits: number;
  creditsEarned: number;
  sgpa: number;
  cgpa: number;
  totalMarksScored: number;
  maxMarks: number;
  percentage: number;
  records: StudentGradeRecord[];
}

// --- Phase 20: Campus Placements & Career Ecosystem Types ---

export type DriveType = "full_time" | "internship" | "intern_to_fte";
export type DriveStatus = "upcoming" | "ongoing" | "completed" | "cancelled";
export type ApplicationStatus =
  | "applied"
  | "shortlisted"
  | "assessment_scheduled"
  | "interview_scheduled"
  | "offered"
  | "rejected"
  | "withdrawn";
export type InterviewRoundStatus = "scheduled" | "cleared" | "failed" | "rescheduled";
export type OfferAcceptanceStatus = "pending" | "accepted" | "declined";

export interface PlacementDrive {
  id: string;
  college_id: string;
  company_name: string;
  company_logo_url?: string | null;
  role_title: string;
  drive_type: DriveType;
  ctc_lpa: number;
  stipend_monthly?: number;
  location: string;
  eligibility_min_cgpa: number;
  allowed_departments: string[];
  max_active_backlogs: number;
  application_deadline: string;
  drive_date: string;
  status: DriveStatus;
  job_description: string;
  skills_required: string[];
  created_at?: string;
  total_applicants?: number;
}

export interface PlacementApplication {
  id: string;
  drive_id: string;
  student_id: string;
  college_id: string;
  resume_url?: string | null;
  current_cgpa: number;
  status: ApplicationStatus;
  applied_at: string;
  notes?: string | null;
  drive?: PlacementDrive;
}

export interface PlacementInterviewRound {
  id: string;
  application_id: string;
  drive_id: string;
  round_number: number;
  round_name: string;
  scheduled_at: string;
  duration_minutes: number;
  mode: "online" | "on_campus";
  venue_or_link: string;
  status: InterviewRoundStatus;
  feedback?: string | null;
  company_name?: string;
  role_title?: string;
}

export interface PlacementOffer {
  id: string;
  application_id: string;
  student_id: string;
  college_id: string;
  company_name: string;
  role_title: string;
  offered_ctc_lpa: number;
  bonus_joining?: number;
  offer_letter_url?: string | null;
  acceptance_status: OfferAcceptanceStatus;
  offer_date: string;
  valid_until: string;
  created_at?: string;
}

export interface DepartmentPlacementStat {
  department: string;
  totalEligible: number;
  totalPlaced: number;
  placementPercentage: number;
  avgCtcLpa: number;
  highestCtcLpa: number;
}

export interface InstitutionalPlacementStats {
  totalStudentsEligible: number;
  totalOffersMade: number;
  uniqueStudentsPlaced: number;
  overallPlacementRate: number;
  averageCtcLpa: number;
  highestCtcLpa: number;
  medianCtcLpa: number;
  totalParticipatingCompanies: number;
  departmentStats: DepartmentPlacementStat[];
  topRecruiters: { company: string; offersCount: number; maxCtc: number }[];
}

// --- Phase 21: Student Fee Management, Payments & Scholarships Types ---

export type FeeCategory =
  | "tuition"
  | "hostel"
  | "library"
  | "examination"
  | "lab_equipment";

export type FeeStatus = "pending" | "partially_paid" | "paid" | "overdue";
export type PaymentMethod = "upi" | "credit_card" | "debit_card" | "net_banking";
export type PaymentTransactionStatus = "success" | "pending" | "failed";
export type ScholarshipStatus = "open" | "closed";
export type ScholarshipApplicationStatus =
  | "submitted"
  | "under_review"
  | "approved"
  | "disbursed"
  | "rejected";

export interface StudentFeeDue {
  id: string;
  college_id: string;
  student_id: string;
  semester: string;
  academic_year: string;
  category: FeeCategory;
  title: string;
  amount_due: number;
  amount_paid: number;
  penalty_amount: number;
  due_date: string;
  status: FeeStatus;
  created_at?: string;
}

export interface FeeTransaction {
  id: string;
  fee_due_id: string;
  student_id: string;
  college_id: string;
  transaction_ref: string;
  payment_method: PaymentMethod;
  amount_paid: number;
  payment_date: string;
  receipt_number: string;
  status: PaymentTransactionStatus;
  fee_title?: string;
  category?: FeeCategory;
  gateway_response_id?: string;
}

export interface ScholarshipProgram {
  id: string;
  college_id: string;
  title: string;
  provider: string;
  grant_amount: number;
  min_cgpa: number;
  max_family_income: number;
  deadline: string;
  status: ScholarshipStatus;
  description: string;
  eligibility_criteria?: string[];
}

export interface ScholarshipApplication {
  id: string;
  scholarship_id: string;
  student_id: string;
  college_id: string;
  applied_at: string;
  status: ScholarshipApplicationStatus;
  disbursed_amount: number;
  notes?: string | null;
  scholarship?: ScholarshipProgram;
}

export interface StudentFeeSummary {
  studentId: string;
  studentName: string;
  rollNumber: string;
  totalPayable: number;
  totalPaid: number;
  outstandingBalance: number;
  hasOverdue: boolean;
  feeClearanceStatus: boolean; // Cleared for Exam Hall Ticket issuance
  duesCount: number;
  paidCount: number;
}

export interface InstitutionalFeeAnalytics {
  totalExpectedRevenue: number;
  totalCollectedRevenue: number;
  totalOutstandingRevenue: number;
  overallCollectionPercentage: number;
  totalStudentsClear: number;
  totalStudentsPending: number;
  categoryBreakdown: { category: FeeCategory; collected: number; pending: number }[];
}

// ================================================================
// Phase 22 — Smart Digital Library & Knowledge Commons
// ================================================================

export type BookCategory =
  | "computer_science"
  | "electronics"
  | "mechanical"
  | "civil"
  | "mathematics"
  | "physics"
  | "management"
  | "literature"
  | "general";

export type BorrowStatus = "active" | "returned" | "overdue" | "lost";

export type ReservationStatus =
  | "queued"
  | "ready_for_pickup"
  | "fulfilled"
  | "cancelled"
  | "expired";

export type EResourceType =
  | "journal"
  | "ebook"
  | "research_paper"
  | "conference"
  | "thesis";

export interface LibraryBook {
  id: string;
  college_id: string;
  title: string;
  author: string;
  isbn: string;
  category: BookCategory;
  publisher: string;
  edition?: string | null;
  call_number: string;
  shelf_location: string;
  total_copies: number;
  available_copies: number;
  cover_image_url?: string | null;
  description?: string | null;
  is_digital_available: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface LibraryBorrowRecord {
  id: string;
  college_id: string;
  book_id: string;
  student_id: string;
  borrow_pass_code: string;
  borrowed_at: string;
  due_date: string;
  returned_at?: string | null;
  renewal_count: number;
  max_renewals: number;
  fine_amount: number;
  fine_paid: boolean;
  status: BorrowStatus;
  book?: LibraryBook;
}

export interface LibraryReservation {
  id: string;
  college_id: string;
  book_id: string;
  student_id: string;
  reservation_code: string;
  status: ReservationStatus;
  reserved_at: string;
  expires_at?: string | null;
  book?: LibraryBook;
}

export interface LibraryEResource {
  id: string;
  college_id: string;
  title: string;
  type: EResourceType;
  publisher: string;
  access_url: string;
  department_id?: string | null;
  downloads_count: number;
  is_open_access: boolean;
  created_at?: string;
}

export interface StudentLibrarySummary {
  studentId: string;
  activeBorrowsCount: number;
  overdueCount: number;
  totalFinesPending: number;
  reservationsCount: number;
  borrowingPrivilegeActive: boolean;
}

export interface InstitutionalLibraryStats {
  totalVolumes: number;
  totalActiveLoans: number;
  totalOverdueLoans: number;
  totalReservations: number;
  digitalAccessCount: number;
  categoryDistribution: { category: BookCategory; count: number }[];
}

// ================================================================
// Phase 23: Smart Campus Hostel, Residence & Mess Ecosystem
// ================================================================

export type HostelGender = 'boys' | 'girls' | 'coed';
export type HostelRoomType = 'single' | 'double' | 'triple' | 'quad';
export type AllocationStatus = 'active' | 'vacated' | 'suspended';
export type MealType = 'breakfast' | 'lunch' | 'snacks' | 'dinner';
export type MessDayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
export type OutPassStatus = 'pending' | 'approved' | 'rejected' | 'departed' | 'returned' | 'overdue';
export type GrievanceCategory = 'plumbing' | 'electrical' | 'carpentry' | 'cleanliness' | 'wifi' | 'other';
export type GrievancePriority = 'low' | 'medium' | 'high' | 'urgent';
export type GrievanceStatus = 'reported' | 'assigned' | 'in_progress' | 'resolved';

export interface HostelBlock {
  id: string;
  college_id: string;
  name: string;
  gender: HostelGender;
  total_floors: number;
  total_rooms: number;
  warden_name: string;
  warden_phone: string;
  warden_email: string;
  description?: string | null;
  created_at?: string;
}

export interface HostelRoom {
  id: string;
  college_id: string;
  block_id: string;
  room_number: string;
  floor: number;
  capacity: number;
  occupied_count: number;
  room_type: HostelRoomType;
  monthly_rent: number;
  ac_enabled: boolean;
  amenities: string[];
  block?: HostelBlock;
  created_at?: string;
}

export interface HostelAllocation {
  id: string;
  college_id: string;
  room_id: string;
  student_id: string;
  bed_number: string;
  academic_year: string;
  status: AllocationStatus;
  allocated_at: string;
  vacated_at?: string | null;
  room?: HostelRoom;
}

export interface HostelMessMenu {
  id: string;
  college_id: string;
  day_of_week: MessDayOfWeek;
  meal_type: MealType;
  timings: string;
  items: string[];
  special_item?: string | null;
  calories_approx: number;
  dietary_tags: string[];
}

export interface HostelOutPass {
  id: string;
  college_id: string;
  student_id: string;
  pass_code: string;
  destination: string;
  reason: string;
  departure_time: string;
  expected_return: string;
  actual_return?: string | null;
  parent_contact: string;
  parent_consent_verified: boolean;
  status: OutPassStatus;
  warden_remarks?: string | null;
  created_at: string;
}

export interface HostelGrievance {
  id: string;
  college_id: string;
  student_id: string;
  room_id?: string | null;
  category: GrievanceCategory;
  priority: GrievancePriority;
  title: string;
  description: string;
  status: GrievanceStatus;
  assigned_to?: string | null;
  resolved_at?: string | null;
  created_at: string;
}

export interface StudentHostelOverview {
  isHostelite: boolean;
  allocation?: HostelAllocation | null;
  activeOutPass?: HostelOutPass | null;
  pendingGrievancesCount: number;
  todaysMeals: HostelMessMenu[];
}

export interface HostelAnalyticsSummary {
  totalCapacity: number;
  totalOccupied: number;
  occupancyRate: number;
  activeOutPassesCount: number;
  openGrievancesCount: number;
  blocks: { name: string; occupancy: number; total: number }[];
}

// ================================================================
// Phase 24: Campus Health Center, Infirmary & Emergency Health SOS
// ================================================================

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show';
export type MedicalLeaveStatus = 'pending' | 'approved' | 'rejected';
export type EmergencySOSType = 'cardiac' | 'trauma' | 'asthma' | 'fainting' | 'general';
export type EmergencySOSStatus = 'dispatched' | 'en_route' | 'attended' | 'resolved';

export interface StudentHealthProfile {
  id: string;
  college_id: string;
  student_id: string;
  blood_group: BloodGroup;
  allergies: string[];
  chronic_conditions: string[];
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relation: string;
  insurance_policy_no?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface HealthAppointment {
  id: string;
  college_id: string;
  student_id: string;
  doctor_name: string;
  specialization: string;
  appointment_date: string;
  time_slot: string;
  token_number: number;
  symptoms: string;
  status: AppointmentStatus;
  prescription_notes?: string | null;
  created_at: string;
}

export interface MedicalLeaveRequest {
  id: string;
  college_id: string;
  student_id: string;
  leave_code: string;
  start_date: string;
  end_date: string;
  total_days: number;
  reason: string;
  doctor_certificate_url?: string | null;
  attendance_waiver_granted: boolean;
  verified_by?: string | null;
  status: MedicalLeaveStatus;
  created_at: string;
}

export interface DispensaryMedicine {
  id: string;
  college_id: string;
  name: string;
  generic_name: string;
  dosage: string;
  available_quantity: number;
  unit: string;
  requires_prescription: boolean;
  is_in_stock: boolean;
}

export interface EmergencySOSDispatch {
  id: string;
  college_id: string;
  student_id: string;
  sos_ticket_code: string;
  latitude: number;
  longitude: number;
  building_reference: string;
  emergency_type: EmergencySOSType;
  ambulance_dispatched: boolean;
  status: EmergencySOSStatus;
  responder_notes?: string | null;
  triggered_at: string;
  resolved_at?: string | null;
}

export interface CampusDoctorSchedule {
  id: string;
  name: string;
  specialization: string;
  qualifications: string;
  opdDays: string;
  opdTimings: string;
  roomNumber: string;
  activeStatus: "in_clinic" | "on_call" | "off_duty";
  avatarUrl?: string;
}

export interface StudentHealthOverview {
  profile: StudentHealthProfile;
  activeAppointments: HealthAppointment[];
  recentMedicalLeaves: MedicalLeaveRequest[];
  healthStatus: "fit" | "under_care" | "critical_allergy";
}

// ================================================================
// Phase 25: Student Clubs, Technical Societies & Activity Merit Ledgers
// ================================================================

export type ClubCategory = 'technical' | 'cultural' | 'sports' | 'literary' | 'social';
export type ClubRole = 'member' | 'core_team' | 'lead' | 'treasurer';
export type ActivityType = 'hackathon' | 'workshop' | 'cultural_performance' | 'sports_meet' | 'paper_presentation';

export interface StudentClub {
  id: string;
  college_id: string;
  name: string;
  slug: string;
  category: ClubCategory;
  description: string;
  logo_url?: string | null;
  lead_student_name: string;
  faculty_mentor_name: string;
  member_count: number;
  meeting_venue: string;
  recruitment_open: boolean;
  social_links?: Record<string, string>;
  created_at?: string;
}

export interface ClubMembership {
  id: string;
  college_id: string;
  club_id: string;
  student_id: string;
  role: ClubRole;
  joined_at: string;
  status: 'active' | 'alumni' | 'pending';
  club?: StudentClub;
}

export interface ClubEventTicket {
  id: string;
  college_id: string;
  event_id: string;
  student_id: string;
  ticket_code: string;
  event_title: string;
  venue: string;
  seat_tier: string;
  price: number;
  is_verified: boolean;
  checked_in_at?: string | null;
  created_at: string;
}

export interface StudentMeritActivity {
  id: string;
  college_id: string;
  student_id: string;
  club_id?: string | null;
  activity_title: string;
  activity_type: ActivityType;
  merit_points: number;
  certificate_url?: string | null;
  verified_by: string;
  awarded_at: string;
  created_at?: string;
  club?: StudentClub;
}

export interface StudentClubOverview {
  joinedClubs: ClubMembership[];
  myEventTickets: ClubEventTicket[];
  meritLedger: StudentMeritActivity[];
  totalMeritPoints: number;
}

// ================================================================
// Phase 26 — Alumni Network, Mentorship Nexus & Endowment Giving
// ================================================================

export type MentorshipTopic =
  | "resume_review"
  | "mock_interview"
  | "career_guidance"
  | "phd_advice"
  | "startup_mentorship";

export type MentorshipStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "cancelled";

export type JobReferralType =
  | "full_time"
  | "internship"
  | "remote"
  | "contract";

export type JobExperienceLevel =
  | "entry_level"
  | "mid_level"
  | "senior"
  | "intern";

export type DonationCampaign =
  | "stem_scholarship"
  | "innovation_lab"
  | "sports_complex"
  | "hardship_fund"
  | "library_endowment";

export type PledgeStatus = "pledged" | "completed" | "processing";

export interface AlumniProfile {
  id: string;
  college_id: string;
  user_id?: string | null;
  full_name: string;
  email: string;
  avatar_url?: string | null;
  graduating_year: number;
  department: string;
  degree: string;
  current_role: string;
  company: string;
  industry: string;
  location: string;
  bio?: string | null;
  linkedin_url?: string | null;
  mentorship_available: boolean;
  willing_to_refer: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AlumniMentorshipSession {
  id: string;
  college_id: string;
  alumni_id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  topic: MentorshipTopic;
  session_type: string;
  scheduled_at: string;
  duration_minutes: number;
  meeting_url?: string | null;
  notes?: string | null;
  status: MentorshipStatus;
  created_at?: string;
  alumni?: AlumniProfile;
}

export interface AlumniJobReferral {
  id: string;
  college_id: string;
  alumni_id: string;
  alumni_name: string;
  company: string;
  role_title: string;
  job_type: JobReferralType;
  experience_level: JobExperienceLevel;
  location: string;
  salary_range?: string | null;
  application_deadline: string;
  referral_code: string;
  apply_url?: string | null;
  description: string;
  is_active: boolean;
  created_at?: string;
}

export interface AlumniDonation {
  id: string;
  college_id: string;
  donor_name: string;
  donor_email: string;
  graduating_year?: number | null;
  campaign: DonationCampaign;
  amount: number;
  currency: string;
  pledge_status: PledgeStatus;
  transaction_ref: string;
  receipt_code: string;
  is_anonymous: boolean;
  message?: string | null;
  created_at?: string;
}

export interface AlumniDigitalPass {
  id: string;
  college_id: string;
  alumni_id: string;
  pass_code: string;
  issue_date: string;
  valid_until: string;
  privileges: string[];
  is_active: boolean;
  created_at?: string;
  alumni?: AlumniProfile;
}

export interface AlumniOverviewStats {
  totalAlumni: number;
  activeMentors: number;
  activeReferrals: number;
  totalDonationsRaised: number;
  featuredAlumni: AlumniProfile[];
  upcomingSessions: AlumniMentorshipSession[];
  latestReferrals: AlumniJobReferral[];
}

// ================================================================
// Phase 27 — Smart Campus Transport, EV Shuttles & Digital Parking
// ================================================================

export type ShuttleType =
  | "electric_bus"
  | "mini_van"
  | "express_shuttle"
  | "night_transit";

export type TransportPassType =
  | "semester_unlimited"
  | "monthly_commuter"
  | "faculty_express"
  | "single_day_guest";

export type ParkingCategory =
  | "faculty"
  | "scholar"
  | "visitor"
  | "ev_charging";

export type VehicleType = "car" | "two_wheeler" | "ev";

export interface TransportRoute {
  id: string;
  college_id: string;
  route_name: string;
  route_code: string;
  shuttle_type: ShuttleType;
  start_point: string;
  end_point: string;
  stops: { name: string; eta_mins: number; landmark?: string }[];
  operating_hours: string;
  frequency_mins: number;
  status: "active" | "delayed" | "off_duty";
  created_at?: string;
}

export interface TransportSchedule {
  id: string;
  route_id: string;
  bus_number: string;
  driver_name: string;
  driver_phone: string;
  departure_time: string;
  current_stop: string;
  live_eta_mins: number;
  live_status: "on_time" | "approaching" | "delayed" | "completed";
  created_at?: string;
  route?: TransportRoute;
}

export interface TransportPass {
  id: string;
  college_id: string;
  scholar_id: string;
  scholar_name: string;
  pass_type: TransportPassType;
  pass_code: string;
  route_id?: string | null;
  valid_from: string;
  valid_to: string;
  status: "active" | "expired" | "suspended";
  created_at?: string;
  route?: TransportRoute;
}

export interface ParkingZone {
  id: string;
  college_id: string;
  zone_name: string;
  zone_code: string;
  category: ParkingCategory;
  total_bays: number;
  occupied_bays: number;
  hourly_rate: number;
  created_at?: string;
}

export interface ParkingReservation {
  id: string;
  college_id: string;
  user_id: string;
  user_name: string;
  zone_id: string;
  bay_number: string;
  vehicle_plate: string;
  vehicle_type: VehicleType;
  reserved_from: string;
  reserved_until: string;
  pass_code: string;
  status: "active" | "completed" | "cancelled";
  created_at?: string;
  zone?: ParkingZone;
}

export interface CarpoolListing {
  id: string;
  college_id: string;
  driver_id: string;
  driver_name: string;
  driver_role: "student" | "faculty" | "staff";
  departure_location: string;
  destination_campus: string;
  departure_time: string;
  seats_available: number;
  price_per_seat: number;
  vehicle_model: string;
  contact_phone: string;
  is_active: boolean;
  created_at?: string;
}

export interface TransportOverviewStats {
  activeShuttles: number;
  averageWaitTimeMins: number;
  parkingAvailableBays: number;
  totalParkingBays: number;
  activeCarpools: number;
  routes: TransportRoute[];
  schedules: TransportSchedule[];
}

// ================================================================
// Phase 28 — Research Publications, Innovation Grants & IPR Hub
// ================================================================

export type ResearchIndexing =
  | "Scopus"
  | "IEEE Xplore"
  | "Springer"
  | "ACM"
  | "SCI"
  | "Other";

export type GrantAgency =
  | "DST"
  | "SERB"
  | "ISRO"
  | "DRDO"
  | "Industry Sponsored"
  | "EU Horizon"
  | "Institutional Grant";

export type PatentStatus =
  | "filed"
  | "published"
  | "granted"
  | "commercialized";

export type IPRType =
  | "Patent"
  | "Copyright"
  | "Industrial Design"
  | "Trademark";

export type StartupSector =
  | "EdTech"
  | "CleanTech"
  | "HealthTech"
  | "AI/ML"
  | "Robotics"
  | "FinTech"
  | "BioTech";

export type StartupFundingStage =
  | "Idea"
  | "Prototype"
  | "Seed Funded"
  | "Series A"
  | "Revenue Generating";

export interface ResearchPublication {
  id: string;
  college_id: string;
  title: string;
  authors: string[];
  department: string;
  journal_or_conference: string;
  publication_date: string;
  doi: string;
  citation_count: number;
  indexing: ResearchIndexing;
  open_access: boolean;
  abstract: string;
  pdf_url?: string | null;
  created_at?: string;
}

export interface ResearchGrant {
  id: string;
  college_id: string;
  project_title: string;
  principal_investigator: string;
  co_pis: string[];
  funding_agency: GrantAgency;
  total_grant_amount: number;
  disbursed_amount: number;
  start_date: string;
  end_date: string;
  milestone_status: "ongoing" | "completed" | "under_review" | "extended";
  deliverables_summary?: string | null;
  created_at?: string;
}

export interface PatentApplication {
  id: string;
  college_id: string;
  title: string;
  inventors: string[];
  application_number: string;
  filing_date: string;
  status: PatentStatus;
  ipr_type: IPRType;
  abstract: string;
  commercial_partner?: string | null;
  created_at?: string;
}

export interface InnovationStartup {
  id: string;
  college_id: string;
  startup_name: string;
  founder_name: string;
  founder_role: "student" | "faculty" | "alumni" | "team";
  sector: StartupSector;
  funding_stage: StartupFundingStage;
  incubation_space: string;
  seed_grant_awarded: number;
  pitch_deck_url?: string | null;
  website_url?: string | null;
  description: string;
  created_at?: string;
}

export interface ResearchOverviewStats {
  totalPublications: number;
  totalCitations: number;
  totalGrantFunding: number;
  totalPatentsFiled: number;
  incubatedStartupsCount: number;
  publications: ResearchPublication[];
  grants: ResearchGrant[];
  patents: PatentApplication[];
  startups: InnovationStartup[];
}

// ================================================================
// Phase 29 — International Scholars & Global Mobility Hub
// ================================================================

export type ExchangeSemesterTerm =
  | "Fall 2026"
  | "Spring 2027"
  | "Summer Research 2027"
  | "Full Academic Year 2026-27";

export type ScholarshipCoverage =
  | "Full Tuition + Living"
  | "Full Tuition Only"
  | "Travel & Research Grant"
  | "Partial Subsidy";

export type VisaCategory =
  | "F-1 / J-1 (USA)"
  | "Tier 4 / Student Visa (UK)"
  | "Schengen Student (EU)"
  | "Student Pass (Singapore)"
  | "Australian Student 500";

export type CreditTransferStatus = "pending" | "approved" | "rejected" | "under_review";

export interface PartnerUniversity {
  id: string;
  college_id: string;
  university_name: string;
  country: string;
  city: string;
  qs_world_ranking: number;
  programs_offered: string[];
  min_gpa_required: number;
  exchange_slots: number;
  tuition_waiver: boolean;
  application_deadline: string;
  semester_term: ExchangeSemesterTerm;
  campus_website?: string | null;
  description: string;
  created_at?: string;
  updated_at?: string;
}

export interface InternationalScholarship {
  id: string;
  college_id: string;
  fellowship_title: string;
  sponsoring_body: string;
  coverage_type: ScholarshipCoverage;
  award_amount_usd: number;
  target_countries: string[];
  eligibility_criteria: string;
  application_deadline: string;
  open_slots: number;
  status: "open" | "closed" | "reviewing";
  created_at?: string;
}

export interface CreditTransferRequest {
  id: string;
  college_id: string;
  student_id: string;
  student_name: string;
  host_university: string;
  foreign_course_code: string;
  foreign_course_title: string;
  credits_earned: number;
  equivalent_domestic_course: string;
  equivalent_credits: number;
  grade_earned: string;
  syllabus_document_url?: string | null;
  status: CreditTransferStatus;
  evaluator_remarks?: string | null;
  submitted_at: string;
  evaluated_at?: string | null;
}

export interface TravelClearancePass {
  id: string;
  college_id: string;
  student_id: string;
  student_name: string;
  pass_code: string;
  destination_country: string;
  host_institution: string;
  passport_number_masked: string;
  visa_type: VisaCategory;
  valid_from: string;
  valid_until: string;
  dean_approval_status: "pending" | "approved" | "denied";
  digital_qr_token: string;
  created_at: string;
}

export interface GlobalMobilityOverviewStats {
  totalPartners: number;
  totalExchangeSlots: number;
  totalScholarshipsValue: number;
  activeScholarsAbroad: number;
  pendingClearances: number;
  partnerUniversities: PartnerUniversity[];
  scholarships: InternationalScholarship[];
  creditTransfers: CreditTransferRequest[];
  travelPasses: TravelClearancePass[];
}

// ================================================================
// Phase 30 — Smart Campus Sustainability & Green Energy
// ================================================================

export type SolarArrayZone =
  | "Engineering Block A & B"
  | "Central Library Complex"
  | "Indoor Sports Arena"
  | "Scholars Residence Hall"
  | "Administrative Tower";

export type CommuteMode = "Bicycle" | "Walking" | "Campus EV Shuttle" | "Carpooling";

export interface SolarTelemetry {
  id: string;
  college_id: string;
  array_zone: SolarArrayZone;
  peak_capacity_kwp: number;
  current_generation_kw: number;
  daily_total_kwh: number;
  battery_storage_percent: number;
  grid_export_kw: number;
  carbon_offset_kg: number;
  timestamp: string;
}

export interface WaterMetric {
  id: string;
  college_id: string;
  reservoir_name: string;
  capacity_kiloliters: number;
  current_reserve_kiloliters: number;
  greywater_recycled_liters_today: number;
  water_quality_index: number;
  tds_ppm: number;
  ph_level: number;
  updated_at: string;
}

export interface WasteAudit {
  id: string;
  college_id: string;
  audit_week: string;
  organic_compost_kg: number;
  dry_recyclables_kg: number;
  electronic_waste_kg: number;
  landfill_waste_kg: number;
  landfill_diversion_rate_percent: number;
  auditor_officer: string;
  remarks?: string | null;
  created_at: string;
}

export interface EcoCredit {
  id: string;
  college_id: string;
  student_id: string;
  student_name: string;
  commute_mode: CommuteMode;
  distance_km: number;
  co2_saved_kg: number;
  eco_points_earned: number;
  certificate_code: string;
  logged_at: string;
}

export interface SustainabilityOverviewStats {
  totalInstantGenerationKw: number;
  totalDailyGenerationKwh: number;
  totalCarbonOffsetKg: number;
  averageBatteryStoragePercent: number;
  totalWaterReservesKl: number;
  campusDiversionRatePercent: number;
  totalEcoPointsLogged: number;
  solarTelemetry: SolarTelemetry[];
  waterMetrics: WaterMetric[];
  wasteAudits: WasteAudit[];
  ecoCredits: EcoCredit[];
}

// ================================================================
// Phase 31 — Campus Grievance Redressal & Student Ombudsman
// ================================================================

export type OmbudsmanCategory =
  | "Anti-Ragging Squad"
  | "Internal Complaints Committee (ICC)"
  | "Academic Evaluation & Exams"
  | "Hostel Amenities & Mess"
  | "Discrimination & Harassment"
  | "General Grievance";

export type UrgencyLevel = "Critical Emergency" | "High Priority" | "Standard Review";

export type EscalationTier =
  | "Department Committee"
  | "Proctorial Board"
  | "Dean of Student Welfare"
  | "Campus Ombudsman";

export type OmbudsmanCaseStatus =
  | "Submitted"
  | "Under Hearing"
  | "Directive Issued"
  | "Resolved"
  | "Dismissed";

export interface GrievanceCase {
  id: string;
  college_id: string;
  tracking_hash: string;
  category: OmbudsmanCategory;
  title: string;
  description: string;
  is_anonymous: boolean;
  complainant_masked_id: string;
  urgency_level: UrgencyLevel;
  escalation_tier: EscalationTier;
  sla_deadline: string;
  status: OmbudsmanCaseStatus;
  evidence_attachments: string[];
  created_at: string;
  updated_at?: string;
}

export interface OmbudsmanCommitteeMember {
  id: string;
  college_id: string;
  member_name: string;
  designation: string;
  committee_role: string;
  contact_email: string;
  office_location: string;
  is_active: boolean;
  created_at?: string;
}

export interface GrievanceHearing {
  id: string;
  college_id: string;
  case_id: string;
  docket_number: string;
  hearing_date: string;
  tribunal_venue: string;
  presiding_officer: string;
  quorum_present: string[];
  hearing_notes?: string | null;
  status: "Scheduled" | "In Session" | "Concluded" | "Adjourned";
  created_at?: string;
}

export interface GrievanceResolutionOrder {
  id: string;
  college_id: string;
  case_id: string;
  order_serial_code: string;
  presiding_authority: string;
  findings_summary: string;
  mandatory_directives: string;
  compliance_deadline: string;
  is_statutory_binding: boolean;
  digital_seal_hash: string;
  issued_at: string;
}

export interface OmbudsmanOverviewStats {
  totalCasesReported: number;
  activeUnderHearing: number;
  resolvedCases: number;
  averageResolutionHours: number;
  complianceRatePercent: number;
  cases: GrievanceCase[];
  committeeMembers: OmbudsmanCommitteeMember[];
  hearings: GrievanceHearing[];
  resolutionOrders: GrievanceResolutionOrder[];
}

// ================================================================
// Phase 32 — Smart Campus Sports Arena, Athletic Leagues & Gym
// ================================================================

export type SportType =
  | "Badminton"
  | "Basketball"
  | "Tennis"
  | "Football / Turf"
  | "Cricket Nets"
  | "Swimming Pool"
  | "Table Tennis"
  | "Squash";

export type ArenaStatus = "Available" | "Booked Out" | "Maintenance";

export type GymMembershipTier =
  | "Student All-Access"
  | "Faculty Executive"
  | "Athlete High-Performance"
  | "Day Pass";

export type FitnessSlot =
  | "Early Bird (06:00 - 08:00)"
  | "Morning Peak (08:00 - 10:00)"
  | "Evening Surge (17:00 - 19:30)"
  | "Night Owl (19:30 - 22:00)";

export type EquipmentLoanStatus =
  | "Active Loan"
  | "Returned On-Time"
  | "Overdue"
  | "Deposit Forfeited";

export interface SportsArena {
  id: string;
  college_id: string;
  arena_name: string;
  sport_type: SportType;
  location_venue: string;
  total_courts: number;
  court_surface: string;
  hourly_rate: number;
  is_floodlit: boolean;
  opening_time: string;
  closing_time: string;
  current_status: ArenaStatus;
  created_at?: string;
}

export interface AthleticLeague {
  id: string;
  college_id: string;
  tournament_title: string;
  sport_type: string;
  organizer_department: string;
  season_year: number;
  start_date: string;
  end_date: string;
  participating_teams: number;
  prize_pool_inr: number;
  status: "Upcoming" | "Registration Open" | "Knockouts Ongoing" | "Completed";
  created_at?: string;
}

export interface GymMembership {
  id: string;
  college_id: string;
  scholar_id: string;
  scholar_name: string;
  pass_code: string;
  tier: GymMembershipTier;
  fitness_slot: FitnessSlot;
  trainer_assigned?: string | null;
  bmi_index?: number | null;
  is_biometric_active: boolean;
  valid_until: string;
  created_at?: string;
}

export interface EquipmentLoan {
  id: string;
  college_id: string;
  equipment_code: string;
  item_name: string;
  sport_type: string;
  borrower_id: string;
  borrower_name: string;
  quantity: number;
  checkout_time: string;
  due_time: string;
  deposit_inr: number;
  item_condition: "Mint" | "Good" | "Fair" | "Damaged";
  status: EquipmentLoanStatus;
  created_at?: string;
}

export interface SportsOverviewStats {
  totalArenas: number;
  activeAthleticTournaments: number;
  enrolledGymMembers: number;
  activeEquipmentLoans: number;
  arenas: SportsArena[];
  leagues: AthleticLeague[];
  gymMembers: GymMembership[];
  equipmentLoans: EquipmentLoan[];
}

// ================================================================
// Phase 33 — Campus Incubation, Startup Accelerator & Maker Space
// ================================================================

export type VentureSector =
  | "DeepTech & AI"
  | "Climate & CleanTech"
  | "BioTech & HealthCare"
  | "FinTech & Web3"
  | "Robotics & Hardware"
  | "EdTech & Consumer";

export type VentureStage =
  | "Ideation"
  | "Prototyping"
  | "Seed Funded"
  | "Series A Scaled"
  | "Graduated";

export type VentureStatus =
  | "Applied"
  | "Incubated"
  | "Accelerated"
  | "Exited"
  | "Rejected";

export interface IncubationVenture {
  id: string;
  college_id: string;
  venture_name: string;
  sector: VentureSector;
  founder_name: string;
  founder_id: string;
  founder_role: string;
  pitch_deck_url?: string | null;
  stage: VentureStage;
  valuation_inr: number;
  seed_grant_inr: number;
  patents_filed: number;
  status: VentureStatus;
  created_at?: string;
}

export interface VentureFundingTranche {
  id: string;
  college_id: string;
  venture_id: string;
  tranche_name: string;
  amount_inr: number;
  investor_type: string;
  disbursement_date: string;
  milestone_verified: boolean;
  disbursement_status: "Pending Audit" | "Approved" | "Disbursed" | "Withheld";
  created_at?: string;
}

export interface MakerSpaceEquipment {
  id: string;
  college_id: string;
  equipment_name: string;
  equipment_type: string;
  location_lab: string;
  hourly_slot_capacity: number;
  specs_summary: string;
  is_operational: boolean;
  created_at?: string;
}

export interface PitchSession {
  id: string;
  college_id: string;
  session_code: string;
  venture_id: string;
  pitch_date: string;
  angel_investor_panel: string[];
  venue: string;
  verdict:
    | "Term Sheet Offered"
    | "Seed Grant Approved"
    | "Follow-up Diligence"
    | "Under Deliberation"
    | "Declined";
  created_at?: string;
}

export interface IncubationOverviewStats {
  totalIncubatedVentures: number;
  totalGrantDisbursedInr: number;
  activePrototypingJobs: number;
  patentsFiledCount: number;
  ventures: IncubationVenture[];
  fundingTranches: VentureFundingTranche[];
  makerEquipment: MakerSpaceEquipment[];
  pitches: PitchSession[];
}

// ================================================================
// Phase 34 — Smart Campus Security, Visitor Passes & AI Lost & Found
// ================================================================

export type VisitingPurpose =
  | "Guest Lecture & Academic Seminar"
  | "Parent & Guardian Residence Visit"
  | "Vendor & Logistics Delivery"
  | "Corporate Campus Recruitment"
  | "Official Statutory Inspection"
  | "General Inquiry";

export type VisitorPassStatus =
  | "Pre-Registered"
  | "Checked In"
  | "Departed"
  | "Expired"
  | "Revoked";

export type LostFoundCategory =
  | "Electronics & Laptops"
  | "Wallets & ID Cards"
  | "Keys & Smart Badges"
  | "Bags & Backpacks"
  | "Watches & Jewellery"
  | "Books & Documents"
  | "Other Items";

export type LostFoundStatus =
  | "Unclaimed"
  | "Verification Pending"
  | "Claimed & Returned"
  | "Auctioned / Disposed";

export interface VisitorPass {
  id: string;
  college_id: string;
  pass_code: string;
  visitor_name: string;
  visitor_phone: string;
  visitor_id_proof: string;
  visiting_purpose: VisitingPurpose;
  host_person: string;
  entry_gate: string;
  valid_date: string;
  status: VisitorPassStatus;
  vehicle_number?: string | null;
  issued_at: string;
}

export interface TurnstileLog {
  id: string;
  college_id: string;
  checkpoint_name: string;
  card_hash: string;
  user_role: "student" | "faculty" | "visitor" | "contractor" | "security_staff";
  access_result: string;
  anomaly_flag: boolean;
  tap_time: string;
}

export interface LostAndFoundItem {
  id: string;
  college_id: string;
  item_code: string;
  title: string;
  category: LostFoundCategory;
  found_location: string;
  description: string;
  image_url?: string | null;
  status: LostFoundStatus;
  claimed_by_id?: string | null;
  reported_by: string;
  reported_at: string;
}

export interface PatrolCheckpoint {
  id: string;
  college_id: string;
  route_name: string;
  checkpoint_marker: string;
  guard_name: string;
  last_patrolled_at: string;
  status: "Normal Secure" | "Observation Logged" | "Incident Alerted";
  created_at?: string;
}

export interface SecurityOverviewStats {
  activeVisitorsOnCampus: number;
  dailyTurnstileTaps: number;
  unclaimedLostItems: number;
  patrolRouteCompletionRate: number;
  visitors: VisitorPass[];
  turnstileLogs: TurnstileLog[];
  lostItems: LostAndFoundItem[];
  patrolCheckpoints: PatrolCheckpoint[];
}

// ================================================================
// Phase 35 — Smart Campus Cafeteria, Dining Wallets & Contactless Food Ordering
// ================================================================

export type CuisineType =
  | "North Indian & Thali"
  | "South Indian Tiffin"
  | "Continental & Italian"
  | "Asian & Wok"
  | "Fresh Juice & Bakery"
  | "Healthy Protein Bowls"
  | "Specialty Coffee & Tea";

export type MealCategory =
  | "Breakfast"
  | "Lunch Specials"
  | "Snacks & Beverages"
  | "Healthy Bowls"
  | "Dinner";

export type DietaryTag =
  | "Pure Veg"
  | "Vegan"
  | "Egg"
  | "Non-Veg"
  | "Jain Option";

export type OrderStatus =
  | "Preparing"
  | "Ready for Pickup"
  | "Completed"
  | "Cancelled";

export type DiningPaymentMethod =
  | "Dining Wallet"
  | "UPI Instant"
  | "Campus Card";

export interface DiningVendor {
  id: string;
  college_id: string;
  vendor_name: string;
  cuisine_type: CuisineType;
  location_stall: string;
  opening_time: string;
  closing_time: string;
  rating: number;
  is_accepting_orders: boolean;
  average_prep_time_mins: number;
  created_at?: string;
}

export interface MenuItem {
  id: string;
  college_id: string;
  vendor_id: string;
  vendor_name?: string;
  item_name: string;
  category: MealCategory;
  price_inr: number;
  dietary_tag: DietaryTag;
  calories: number;
  is_in_stock: boolean;
  prep_time_mins: number;
  created_at?: string;
}

export interface DiningWallet {
  id: string;
  college_id: string;
  scholar_id: string;
  scholar_name: string;
  wallet_balance_inr: number;
  monthly_subsidy_inr: number;
  auto_reload_enabled: boolean;
  qr_payment_token: string;
  last_topup_date: string;
  created_at?: string;
}

export interface MealOrder {
  id: string;
  college_id: string;
  order_code: string;
  scholar_id: string;
  scholar_name: string;
  vendor_name: string;
  items_summary: string;
  total_amount_inr: number;
  pickup_slot: string;
  order_status: OrderStatus;
  payment_method: DiningPaymentMethod;
  token_pass_code: string;
  created_at: string;
}

export interface CafeteriaOverviewStats {
  activeVendors: number;
  availableMenuItems: number;
  activeOrdersInKitchen: number;
  totalMealsServedToday: number;
  vendors: DiningVendor[];
  menuItems: MenuItem[];
  wallet: DiningWallet;
  recentOrders: MealOrder[];
}

// ================================================================
// Phase 36 — Smart Campus Auditorium, Cultural Convention Center & Event Ticketing
// ================================================================

export type AuditoriumStatus = "Available" | "In Session" | "Under Maintenance";

export type AuditoriumOrganizerRole =
  | "Student Club Lead"
  | "Faculty Coordinator"
  | "Dean Office"
  | "External Guest Speaker";

export type AuditoriumBookingStatus =
  | "Confirmed"
  | "Pending Approval"
  | "Cancelled";

export type SeatTier =
  | "Orchestra Premium"
  | "Executive Mezzanine"
  | "General Balcony"
  | "VIP Dignitary";

export type StageEquipmentType =
  | "Wireless Lapel Mics"
  | "Digital Mixer 32-Ch"
  | "Line Array PA Speakers"
  | "Moving Head LED Rigs"
  | "4K Telepresence Cameras";

export type EquipmentRiderStatus =
  | "Dispatched"
  | "Installed & Tested"
  | "Returned";

export interface AuditoriumHall {
  id: string;
  college_id: string;
  hall_name: string;
  seating_capacity: number;
  venue_building: string;
  acoustic_rating: string;
  stage_dimensions: string;
  projector_type: string;
  current_status: AuditoriumStatus;
  created_at?: string;
}

export interface AuditoriumReservation {
  id: string;
  college_id: string;
  booking_code: string;
  hall_name: string;
  event_title: string;
  organizer_name: string;
  organizer_role: AuditoriumOrganizerRole;
  event_date: string;
  start_time: string;
  end_time: string;
  expected_attendees: number;
  booking_status: AuditoriumBookingStatus;
  created_at?: string;
}

export interface EventTicket {
  id: string;
  college_id: string;
  ticket_code: string;
  event_title: string;
  hall_name: string;
  attendee_name: string;
  seat_number: string;
  tier: SeatTier;
  is_checked_in: boolean;
  issued_at: string;
}

export interface StageEquipmentRider {
  id: string;
  college_id: string;
  reservation_id?: string;
  equipment_type: StageEquipmentType;
  quantity: number;
  technician_assigned: string;
  status: EquipmentRiderStatus;
  created_at?: string;
}

export interface AuditoriumOverviewStats {
  totalAuditoriums: number;
  totalSeatingCapacity: number;
  activeEventsToday: number;
  totalTicketsIssued: number;
  halls: AuditoriumHall[];
  reservations: AuditoriumReservation[];
  tickets: EventTicket[];
  equipmentRiders: StageEquipmentRider[];
}

// ================================================================
// Phase 37 — Smart Campus Scholarships, Financial Aid & Merit Endowment Ledger
// ================================================================

export type ScholarshipProvider =
  | "Institutional Merit"
  | "Corporate CSR"
  | "Alumni Endowment"
  | "Government DBT"
  | "Sports Excellence";

export type ScholarshipSchemeStatus =
  | "Applications Open"
  | "Scrutiny Phase"
  | "Disbursed"
  | "Archived";

export type GrantApplicationStatus =
  | "Submitted"
  | "Documents Verified"
  | "Dean Approved"
  | "Disbursed"
  | "Rejected";

export type TrancheStatus = "Credited" | "Escrow Processing" | "On Hold";

export interface ScholarshipScheme {
  id: string;
  college_id: string;
  scheme_name: string;
  provider_type: ScholarshipProvider;
  amount_per_scholar_inr: number;
  total_budget_inr: number;
  disbursed_budget_inr: number;
  min_cgpa: number;
  max_family_income_lpa: number;
  application_deadline: string;
  status: ScholarshipSchemeStatus;
  created_at?: string;
}

export interface GrantApplication {
  id: string;
  college_id: string;
  application_code: string;
  scheme_name: string;
  scholar_id: string;
  scholar_name: string;
  department: string;
  current_cgpa: number;
  annual_family_income_inr: number;
  status: GrantApplicationStatus;
  statement_of_purpose?: string | null;
  created_at: string;
}

export interface DisbursementTranche {
  id: string;
  college_id: string;
  tranche_code: string;
  scholar_id: string;
  scholar_name: string;
  scheme_name: string;
  tranche_number: number;
  amount_inr: number;
  bank_ref_no: string;
  disbursement_date: string;
  status: TrancheStatus;
  created_at?: string;
}

export interface ScholarshipCertificate {
  id: string;
  college_id: string;
  certificate_code: string;
  scholar_name: string;
  scheme_name: string;
  academic_year: string;
  award_title: string;
  sanction_authority: string;
  issued_at: string;
}

export interface ScholarshipOverviewStats {
  totalScholarshipFundingInr: number;
  totalDisbursedInr: number;
  activeSchemesCount: number;
  scholarsBenefitedCount: number;
  schemes: ScholarshipScheme[];
  applications: GrantApplication[];
  disbursements: DisbursementTranche[];
  certificates: ScholarshipCertificate[];
}

// ================================================================
// Phase 38 — Smart Campus Digital Credentialing, Academic Convocation & Verifiable Degree Ledger
// ================================================================

export type DegreeType =
  | "Bachelor of Technology"
  | "Master of Technology"
  | "Doctor of Philosophy"
  | "Master of Business Admin"
  | "Honorary Doctorate";

export type HonorsClassification =
  | "First Class with Distinction"
  | "First Class Honours"
  | "Dean's Gold Medalist"
  | "Chancellor's Citation";

export type CeremonyStatus = "Scheduled" | "In Procession" | "Concluded";

export type GownSize = "Small (S)" | "Medium (M)" | "Large (L)" | "Extra Large (XL)";

export type CredentialStatus =
  | "Issued & Cryptographically Signed"
  | "Pending Convocation"
  | "Revoked";

export type VerificationStatus =
  | "Verified & Authentic"
  | "Record Under Audit"
  | "Invalid Hash";

export interface DegreeCredential {
  id: string;
  college_id: string;
  credential_code: string;
  scholar_id: string;
  scholar_name: string;
  degree_type: DegreeType;
  department: string;
  graduation_year: number;
  cgpa: number;
  honors_classification: HonorsClassification;
  cryptographic_hash: string;
  credential_status: CredentialStatus;
  conferred_at: string;
  created_at?: string;
}

export interface ConvocationCeremony {
  id: string;
  college_id: string;
  edition_title: string;
  academic_session: string;
  chief_guest_name: string;
  chief_guest_designation: string;
  ceremony_date: string;
  ceremony_time: string;
  venue_auditorium: string;
  total_degrees_awarded: number;
  regalia_dress_code: string;
  ceremony_status: CeremonyStatus;
  created_at?: string;
}

export interface ConvocationRegistration {
  id: string;
  college_id: string;
  registration_code: string;
  scholar_id: string;
  scholar_name: string;
  ceremony_id?: string;
  degree_awarded: string;
  gown_size: GownSize;
  guest_pass_count: number;
  allocated_seat_number: string;
  admittance_pass_code: string;
  is_gown_collected: boolean;
  is_checked_in: boolean;
  registered_at: string;
}

export interface CredentialVerificationRequest {
  id: string;
  college_id: string;
  verification_code: string;
  credential_code: string;
  requester_organization: string;
  requester_contact_email: string;
  verification_purpose: string;
  verification_status: VerificationStatus;
  verified_at: string;
}

export interface ConvocationOverviewStats {
  totalDegreesIssued: number;
  registeredScholarsCount: number;
  goldMedalistsCount: number;
  employerVerificationsCount: number;
  credentials: DegreeCredential[];
  ceremony: ConvocationCeremony;
  registrations: ConvocationRegistration[];
  recentVerifications: CredentialVerificationRequest[];
}

// ================================================================
// Phase 39 — Smart Campus Student Elections, E-Voting & Campus Democracy Portal
// ================================================================

export type ElectionPost =
  | "President"
  | "Vice President"
  | "General Secretary Academic"
  | "General Secretary Cultural"
  | "General Secretary Sports"
  | "General Secretary Technical";

export type ElectionStatus =
  | "Nomination Phase"
  | "Campaigning"
  | "Voting Live"
  | "Counting Votes"
  | "Results Certified";

export type CandidateApprovalStatus =
  | "Approved & Vetted"
  | "Under Scrutiny"
  | "Disqualified";

export interface StudentElection {
  id: string;
  college_id: string;
  election_title: string;
  academic_session: string;
  election_commissioner: string;
  nomination_deadline: string;
  voting_starts_at: string;
  voting_ends_at: string;
  status: ElectionStatus;
  total_eligible_voters: number;
  total_votes_cast: number;
  created_at?: string;
}

export interface ElectionCandidate {
  id: string;
  college_id: string;
  election_id?: string;
  candidate_name: string;
  scholar_id: string;
  department: string;
  year_of_study: number;
  post_contested: ElectionPost;
  manifesto_slogan: string;
  key_initiatives: string[];
  campaign_tagline: string;
  approval_status: CandidateApprovalStatus;
  vote_count: number;
  created_at?: string;
}

export interface BallotVote {
  id: string;
  college_id: string;
  election_id?: string;
  ballot_receipt_code: string;
  post_contested: ElectionPost;
  candidate_id?: string;
  cryptographic_token_hash: string;
  cast_timestamp: string;
}

export interface ElectionResultDocket {
  id: string;
  college_id: string;
  election_id?: string;
  certificate_code: string;
  post_contested: ElectionPost;
  winner_candidate_name: string;
  winning_margin_votes: number;
  total_votes_polled: number;
  voter_turnout_pct: number;
  certified_by: string;
  certified_at: string;
}

export interface ElectionsOverviewStats {
  totalEligibleVoters: number;
  totalVotesPolled: number;
  voterTurnoutPercentage: number;
  approvedCandidatesCount: number;
  election: StudentElection;
  candidates: ElectionCandidate[];
  results: ElectionResultDocket[];
}

// ================================================================
// Phase 40 — Smart Campus Cloud Printing, Document Xerox & Thesis Binding Hub
// ================================================================

export type PrintStationStatus =
  | "Online & Ready"
  | "Paper Tray Low"
  | "Out of Toner"
  | "Under Maintenance";

export type PrintColorMode = "Monochrome B&W" | "High-Res Color";

export type PrintDuplexMode = "Single-Sided" | "Double-Sided Duplex";

export type PrintJobStatus =
  | "Queued in Cloud"
  | "Processing"
  | "Ready for Kiosk Pickup"
  | "Printed & Collected"
  | "Purged";

export type ThesisCoverType =
  | "Hardcover Royal Navy (Gold Foil)"
  | "Hardcover Emerald Green (Silver Foil)"
  | "Softcover Spiral Binding"
  | "Deluxe Leatherette Archival";

export type ThesisBindingStatus =
  | "Submitted for Binding"
  | "Cover Embossing"
  | "Quality Inspected"
  | "Ready for Library Deposit";

export type DepartmentSignoffStatus =
  | "Pending Guide Signoff"
  | "Approved by Guide"
  | "Approved by HOD";

export interface PrintStation {
  id: string;
  college_id: string;
  kiosk_name: string;
  campus_building: string;
  floor_location: string;
  status: PrintStationStatus;
  paper_level_pct: number;
  toner_level_pct: number;
  supported_sizes: string[];
  is_color_capable: boolean;
  is_duplex_capable: boolean;
  queue_jobs_count: number;
  created_at?: string;
}

export interface StudentPrintWallet {
  id: string;
  college_id: string;
  scholar_id: string;
  scholar_name: string;
  semester_free_quota_pages: number;
  free_pages_remaining: number;
  wallet_balance_inr: number;
  total_pages_printed: number;
  last_used_at: string;
  created_at?: string;
}

export interface PrintJob {
  id: string;
  college_id: string;
  job_code: string;
  scholar_id: string;
  scholar_name: string;
  document_name: string;
  page_count: number;
  color_mode: PrintColorMode;
  duplex_mode: PrintDuplexMode;
  total_cost_inr: number;
  pickup_kiosk_name: string;
  status: PrintJobStatus;
  release_pin: string;
  release_token_hash: string;
  submitted_at: string;
}

export interface ThesisBindingOrder {
  id: string;
  college_id: string;
  order_code: string;
  scholar_id: string;
  scholar_name: string;
  department: string;
  thesis_title: string;
  degree_program: string;
  cover_type: ThesisCoverType;
  copies_requested: number;
  embossing_text: string;
  binding_status: ThesisBindingStatus;
  department_signoff_status: DepartmentSignoffStatus;
  target_delivery_date: string;
  total_fee_inr: number;
  created_at: string;
}

export interface PrintingOverviewStats {
  activeKiosksCount: number;
  totalJobsPrintedToday: number;
  totalPagesPrintedToday: number;
  activeThesisBindingsCount: number;
  stations: PrintStation[];
  wallet: StudentPrintWallet;
  recentJobs: PrintJob[];
  thesisOrders: ThesisBindingOrder[];
}

// ================================================================
// Phase 41 — Smart Campus Mental Health, Psychological Counseling & Peer Support Sanctuary
// ================================================================

export type CounselingSessionType =
  | "One-on-One Tele-Therapy"
  | "In-Person Clinic Visit"
  | "Stress & Academic Anxiety"
  | "Urgent Crisis Counseling";

export type CounselingStatus =
  | "Confirmed"
  | "In Session"
  | "Completed"
  | "Rescheduled";

export type CounselingMode =
  | "Confidential Video Call"
  | "Infirmary Wellness Suite"
  | "Anonymous Voice Line";

export type CircleTheme =
  | "Exam Stress & Burnout"
  | "Imposter Syndrome & Tech Pressure"
  | "Hostel Homesickness & Transition"
  | "Mindfulness & Sleep Hygiene";

export type CircleStatus =
  | "Open for Joining"
  | "Session in Progress"
  | "Full Capacity";

export type MoodTag =
  | "Great"
  | "Calm"
  | "Overwhelmed"
  | "Anxious"
  | "Exhausted";

export interface CounselingSession {
  id: string;
  college_id: string;
  session_code: string;
  scholar_id: string;
  scholar_name: string;
  counselor_name: string;
  counselor_specialization: string;
  session_type: CounselingSessionType;
  scheduled_date: string;
  scheduled_time_slot: string;
  mode: CounselingMode;
  status: CounselingStatus;
  confidential_notes_encrypted: boolean;
  access_pass_token: string;
  created_at?: string;
}

export interface PeerSupportCircle {
  id: string;
  college_id: string;
  circle_name: string;
  theme: CircleTheme;
  facilitator_name: string;
  schedule_info: string;
  meeting_venue: string;
  max_participants: number;
  enrolled_count: number;
  is_anonymous: boolean;
  status: CircleStatus;
  created_at?: string;
}

export interface MoodCheckin {
  id: string;
  college_id: string;
  scholar_id: string;
  mood_score: number; // 1 to 5
  mood_tag: MoodTag;
  sleep_hours: number;
  stress_factors: string[];
  coping_exercise: string;
  created_at: string;
}

export interface CrisisHelpline {
  id: string;
  college_id: string;
  service_name: string;
  phone_number: string;
  availability: string;
  coverage_scope: string;
  is_toll_free: boolean;
  created_at?: string;
}

export interface CounselingOverviewStats {
  totalConfirmedSessions: number;
  activePeerCirclesCount: number;
  todayMoodAverage: number;
  emergencyHelplinesCount: number;
  sessions: CounselingSession[];
  circles: PeerSupportCircle[];
  moodCheckins: MoodCheckin[];
  helplines: CrisisHelpline[];
}

// ==========================================
// Phase 42: Smart Campus Admissions, Program Application & Seat Allocation Gateway
// ==========================================

export type ProgramDegreeLevel =
  | "Undergraduate (B.Tech)"
  | "Postgraduate (M.Tech)"
  | "Master of Business Administration (MBA)"
  | "Master of Science (M.Sc)"
  | "Doctor of Philosophy (Ph.D.)";

export type AdmissionApplicationStatus =
  | "submitted"
  | "document_verified"
  | "shortlisted"
  | "seat_allotted"
  | "provisional_admitted"
  | "rejected";

export type QuotaCategory =
  | "All India Open (General)"
  | "OBC-NCL"
  | "SC"
  | "ST"
  | "EWS"
  | "Defense & PwD"
  | "Supernumerary International";

export type CounselingRound =
  | "Round 1 (Merit Allocation)"
  | "Round 2 (Upgradation Round)"
  | "Round 3 (Special Round)"
  | "Spot & Mop-Up Round";

export type CampusTourMode = "In-Person Welcome Center" | "Virtual 360 Video Tour";

export interface AcademicProgram {
  id: string;
  college_id: string;
  program_code: string;
  program_name: string;
  department: string;
  degree_level: ProgramDegreeLevel;
  duration_years: number;
  total_seats: number;
  available_seats: number;
  annual_tuition_inr: number;
  eligibility_cutoff: string;
  accreditation: string;
  application_deadline: string;
  is_admissions_open: boolean;
  brochure_url?: string;
  created_at?: string;
}

export interface AdmissionApplication {
  id: string;
  college_id: string;
  application_number: string;
  candidate_name: string;
  email: string;
  phone: string;
  program_code: string;
  program_name: string;
  quota_category: QuotaCategory;
  entrance_exam: string;
  entrance_score_rank: string;
  qualifying_percentage: number;
  statement_of_purpose: string;
  status: AdmissionApplicationStatus;
  allotment_token?: string | null;
  provisional_letter_id?: string | null;
  application_fee_paid: boolean;
  applied_at: string;
  created_at?: string;
}

export interface SeatAllotmentDocket {
  id: string;
  college_id: string;
  allotment_number: string;
  candidate_name: string;
  application_number: string;
  program_code: string;
  program_name: string;
  counseling_round: CounselingRound;
  allotted_category: QuotaCategory;
  merit_rank: number;
  acceptance_deadline: string;
  seat_lock_deposit_inr: number;
  is_seat_accepted: boolean;
  provisional_letter_url: string;
  created_at?: string;
}

export interface CampusTourBooking {
  id: string;
  college_id: string;
  booking_code: string;
  candidate_name: string;
  email: string;
  phone: string;
  preferred_date: string;
  time_slot: string;
  tour_mode: CampusTourMode;
  assigned_counselor: string;
  guests_count: number;
  status: "confirmed" | "completed" | "rescheduled";
  created_at?: string;
}

export interface AdmissionsOverviewStats {
  totalProgramsCount: number;
  totalIntakeSeats: number;
  totalApplicationsReceived: number;
  totalSeatsAllotted: number;
  programs: AcademicProgram[];
  applications: AdmissionApplication[];
  allotments: SeatAllotmentDocket[];
  tourBookings: CampusTourBooking[];
}

// --- Phase 43: Smart Campus Parent & Guardian Connect ---

export type GuardianRelationship =
  | "Father"
  | "Mother"
  | "Legal Guardian"
  | "Host Family";

export type GuardianOutpassStatus = "pending" | "approved" | "rejected";

export type PTMConsultationMode =
  | "Virtual Google Meet"
  | "In-Person Proctor Cabin";

export type PTMSlotStatus = "scheduled" | "completed" | "cancelled";

export type FeeClearanceStatus = "cleared" | "due" | "partially_paid";

export interface CourseAttendanceRecord {
  courseCode: string;
  courseTitle: string;
  facultyName: string;
  totalConducted: number;
  totalAttended: number;
  attendancePercentage: number;
  isBelowMandate: boolean; // <75% statutory mandate
}

export interface GuardianProfile {
  id: string;
  college_id: string;
  guardian_name: string;
  email: string;
  phone: string;
  relationship: GuardianRelationship;
  emergency_contact: string;
  residential_address?: string;
  is_identity_verified: boolean;
  created_at?: string;
}

export interface WardTelemetry {
  id: string;
  college_id: string;
  guardian_id: string;
  student_id: string;
  student_name: string;
  roll_number: string;
  department: string;
  academic_year: number;
  semester: number;
  cumulative_cgpa: number;
  overall_attendance_pct: number;
  theory_attendance_pct: number;
  practical_attendance_pct: number;
  fee_dues_inr: number;
  fee_status: FeeClearanceStatus;
  assigned_proctor_name: string;
  assigned_proctor_email: string;
  hostel_room: string;
  courseBreakdown: CourseAttendanceRecord[];
  created_at?: string;
}

export interface GuardianOutpassApproval {
  id: string;
  college_id: string;
  ward_id: string;
  student_name: string;
  roll_number: string;
  destination_city: string;
  leave_start_date: string;
  return_expected_date: string;
  reason: string;
  outpass_token: string;
  guardian_status: GuardianOutpassStatus;
  warden_status: "awaiting_guardian" | "approved_by_warden" | "rejected_by_warden";
  guardian_action_at?: string | null;
  guardian_remarks?: string | null;
  created_at?: string;
}

export interface PTMConsultationSlot {
  id: string;
  college_id: string;
  ward_id: string;
  faculty_proctor_name: string;
  faculty_proctor_designation: string;
  consultation_mode: PTMConsultationMode;
  scheduled_date: string;
  time_slot: string;
  agenda: string;
  booking_token: string;
  status: PTMSlotStatus;
  meeting_link?: string;
  proctor_notes?: string;
  created_at?: string;
}

export interface ParentPortalOverviewStats {
  guardian: GuardianProfile;
  ward: WardTelemetry;
  pendingOutpassCount: number;
  totalOutpasses: number;
  outpasses: GuardianOutpassApproval[];
  ptmSlots: PTMConsultationSlot[];
  overallAttendancePct: number;
  isAttendanceCritical: boolean;
}

// ================================================================
// Phase 44 — Smart Campus Teaching Assistantships, Graduate Fellowships & Work-Study Ledger
// ================================================================

export type FellowshipType =
  | "teaching_assistant"
  | "research_assistant"
  | "lab_demonstrator"
  | "work_study"
  | "maker_proctor";

export type FellowshipApplicationStatus =
  | "submitted"
  | "shortlisted"
  | "interview_scheduled"
  | "appointed"
  | "rejected";

export type TimesheetApprovalStatus =
  | "draft"
  | "submitted"
  | "faculty_approved"
  | "rejected";

export type DutyCategory =
  | "tutorial_conduct"
  | "laboratory_supervision"
  | "grading_assessments"
  | "office_hours"
  | "research_experiments";

export type DisbursementStatus =
  | "pending"
  | "escrow_locked"
  | "disbursed"
  | "on_hold";

export interface FellowshipPosition {
  id: string;
  college_id: string;
  title: string;
  position_type: FellowshipType;
  department: string;
  course_code?: string;
  course_name?: string;
  faculty_supervisor_name: string;
  faculty_supervisor_email: string;
  monthly_stipend_inr: number;
  required_hours_per_week: number;
  open_slots: number;
  filled_slots: number;
  min_cgpa_requirement: number;
  prerequisite_course_grade?: string;
  description: string;
  responsibilities: string[];
  academic_term: string;
  application_deadline: string;
  is_active: boolean;
  created_at?: string;
}

export interface FellowshipApplication {
  id: string;
  college_id: string;
  position_id: string;
  student_id: string;
  student_name: string;
  roll_number: string;
  department: string;
  student_cgpa: number;
  course_grade: string;
  statement_of_purpose: string;
  portfolio_url?: string;
  weekly_availability_hours: number;
  application_token: string;
  status: FellowshipApplicationStatus;
  appointment_token?: string;
  appointed_at?: string;
  faculty_feedback?: string;
  position?: FellowshipPosition;
  created_at?: string;
}

export interface FellowshipTimesheet {
  id: string;
  college_id: string;
  application_id: string;
  student_name: string;
  roll_number: string;
  week_start_date: string;
  week_end_date: string;
  hours_logged: number;
  duty_type: DutyCategory;
  duty_summary: string;
  supervisor_feedback?: string;
  approval_status: TimesheetApprovalStatus;
  approved_by_supervisor?: string;
  approved_at?: string;
  created_at?: string;
}

export interface FellowshipDisbursement {
  id: string;
  college_id: string;
  student_id: string;
  student_name: string;
  roll_number: string;
  fellowship_title: string;
  disbursement_month: string;
  gross_stipend_inr: number;
  attendance_deductions_inr: number;
  net_stipend_inr: number;
  dbt_bank_account_mask: string;
  utr_transaction_number: string;
  voucher_token: string;
  status: DisbursementStatus;
  disbursed_at: string;
  created_at?: string;
}

export interface FellowshipOverviewStats {
  totalPositions: number;
  activeAppointments: number;
  totalMonthlyStipendOutlay: number;
  pendingTimesheetApprovals: number;
  positions: FellowshipPosition[];
  applications: FellowshipApplication[];
  timesheets: FellowshipTimesheet[];
  disbursements: FellowshipDisbursement[];
}

// ================================================================
// Phase 45 — Smart Campus Industry MoUs, Corporate CSR & Sponsored Research Partnerships Hub
// ================================================================

export type MoUTier = "strategic" | "core" | "affiliate" | "startup_incubator";

export type GrantType =
  | "sponsored_research"
  | "corporate_csr"
  | "faculty_chair"
  | "student_hackathon";

export type GrantStatus =
  | "proposed"
  | "under_review"
  | "awarded"
  | "active"
  | "completed";

export type LabAccessTier =
  | "open_campus"
  | "students_and_faculty"
  | "research_fellows_only"
  | "restricted_clearance";

export type LicenseType = "exclusive" | "non_exclusive" | "evaluation_only";

export type LicenseStatus =
  | "inquiry"
  | "term_sheet"
  | "executed"
  | "royalty_bearing"
  | "terminated";

export interface IndustryMoU {
  id: string;
  college_id?: string;
  partner_name: string;
  partner_logo?: string;
  partner_tier: MoUTier;
  industry_sector: string;
  mou_token: string;
  valid_from: string;
  valid_to: string;
  scope: string;
  key_objectives: string[];
  executive_sponsor: string;
  nodal_faculty_coordinator: string;
  financial_commitment_inr: number;
  status: "active" | "pending_renewal" | "expired" | "under_draft";
  signed_document_url?: string;
  is_active: boolean;
  created_at?: string;
}

export interface SponsoredGrantMilestone {
  title: string;
  target_date: string;
  delivered: boolean;
  completion_pct: number;
}

export interface SponsoredGrant {
  id: string;
  college_id?: string;
  project_title: string;
  mou_id?: string;
  sponsor_name: string;
  grant_type: GrantType;
  principal_investigator: string;
  co_investigators: string[];
  department: string;
  grant_amount_inr: number;
  disbursed_amount_inr: number;
  grant_token: string;
  milestones: SponsoredGrantMilestone[];
  deliverables: string[];
  status: GrantStatus;
  start_date: string;
  end_date: string;
  created_at?: string;
}

export interface IndustryLab {
  id: string;
  college_id?: string;
  lab_name: string;
  mou_id?: string;
  industry_partner: string;
  facility_location: string;
  sponsored_equipment: string[];
  compute_quota_teraflops: number;
  access_tier: LabAccessTier;
  active_scholars: number;
  lab_director: string;
  status: "operational" | "under_commissioning" | "maintenance" | "decommissioned";
  created_at?: string;
}

export interface TechnologyLicense {
  id: string;
  college_id?: string;
  patent_title: string;
  patent_number?: string;
  inventors: string[];
  licensee_org: string;
  licensing_token: string;
  trl_level: number;
  license_type: LicenseType;
  royalty_terms: string;
  upfront_fee_inr: number;
  filing_date: string;
  status: LicenseStatus;
  created_at?: string;
}

export interface PartnershipsOverviewStats {
  totalActiveMoUs: number;
  totalCommittedCapitalInr: number;
  activeSponsoredGrants: number;
  totalGrantFundingInr: number;
  coBrandedIndustryLabs: number;
  patentsLicensedCount: number;
  mous: IndustryMoU[];
  grants: SponsoredGrant[];
  labs: IndustryLab[];
  licenses: TechnologyLicense[];
}

// ================================================================
// Phase 46 — Smart Campus Continuing Education, Executive MDP & Micro-Credentials Hub
// ================================================================

export type ProgramType =
  | "executive_mdp"
  | "faculty_fdp"
  | "industry_masterclass"
  | "certificate_bootcamp";

export type PedagogyMode =
  | "hybrid"
  | "in_person_residential"
  | "live_virtual";

export type ProgramStatus =
  | "enrolling"
  | "in_progress"
  | "completed"
  | "upcoming";

export type CompetencyDomain =
  | "generative_ai"
  | "cloud_devops"
  | "cybersecurity"
  | "quantum_computing"
  | "fintech_blockchain"
  | "esg_sustainability";

export type EvaluationMode =
  | "capstone_peer_review"
  | "proctored_exam"
  | "industry_hackathon";

export type SponsorshipStatus =
  | "sponsored_approved"
  | "self_funded"
  | "scholarship_waived";

export type GradeClassification = "Distinction" | "Merit" | "Pass" | "Pending";

export type FundingSource =
  | "aicte_atal_grant"
  | "institutional_endowment"
  | "self_sustained";

export interface ExecutiveProgram {
  id: string;
  college_id?: string;
  program_code: string;
  title: string;
  program_type: ProgramType;
  department: string;
  lead_faculty_director: string;
  co_instructors: string[];
  target_audience: string;
  duration_weeks: number;
  credit_units: number;
  pedagogy_mode: PedagogyMode;
  fee_inr: number;
  intake_capacity: number;
  enrolled_count: number;
  syllabus_modules: string[];
  program_token: string;
  start_date: string;
  end_date: string;
  status: ProgramStatus;
  is_active: boolean;
  created_at?: string;
}

export interface ProfessionalMicroCredential {
  id: string;
  college_id?: string;
  credential_code: string;
  badge_title: string;
  competency_domain: CompetencyDomain;
  issuing_board: string;
  ceu_credits: number;
  prerequisites: string[];
  credential_token: string;
  credential_hash: string;
  evaluation_mode: EvaluationMode;
  total_certified_scholars: number;
  validity_years: number;
  badge_icon_url?: string;
  created_at?: string;
}

export interface CorporateNomination {
  id: string;
  college_id?: string;
  program_id: string;
  corporate_sponsor: string;
  participant_name: string;
  participant_email: string;
  designation: string;
  years_of_experience: number;
  nomination_token: string;
  sponsorship_status: SponsorshipStatus;
  attendance_percentage: number;
  capstone_submitted: boolean;
  certificate_issued: boolean;
  certificate_token?: string;
  grade: GradeClassification;
  program_title?: string;
  created_at?: string;
}

export interface FacultyDevelopmentCohort {
  id: string;
  college_id?: string;
  cohort_name: string;
  program_id?: string;
  coordinating_department: string;
  aicte_atal_recognized: boolean;
  funding_source: FundingSource;
  participating_institutions_count: number;
  faculty_fellows_enrolled: number;
  grant_subsidy_inr: number;
  lead_convenor: string;
  status: "scheduled" | "active" | "concluded";
  created_at?: string;
}

export interface ContinuingEducationOverviewStats {
  totalPrograms: number;
  activeEnrolledExecutives: number;
  totalMicroCredentialsIssued: number;
  corporatePartnersCount: number;
  totalContinuingEducationCredits: number;
  programs: ExecutiveProgram[];
  credentials: ProfessionalMicroCredential[];
  nominations: CorporateNomination[];
  facultyCohorts: FacultyDevelopmentCohort[];
}

// --- Phase 47: Smart Campus Internal Quality Assurance Cell (IQAC) & Accreditation Types ---

export type NaacCriterionCode =
  | "CRITERION_1"
  | "CRITERION_2"
  | "CRITERION_3"
  | "CRITERION_4"
  | "CRITERION_5"
  | "CRITERION_6"
  | "CRITERION_7";

export type MetricType = "quantitative" | "qualitative";

export type AqarStatus =
  | "draft"
  | "peer_review"
  | "executive_approved"
  | "submitted_naac";

export type AuditType =
  | "academic"
  | "administrative"
  | "green_energy"
  | "gender_equity"
  | "financial_compliance";

export type AuditStatus =
  | "scheduled"
  | "in_inspection"
  | "completed"
  | "atr_pending"
  | "closed";

export type AccreditationGrade =
  | "A++"
  | "A+"
  | "A"
  | "B++"
  | "B+"
  | "B"
  | "C";

export interface CriterionIndicator {
  id: string;
  metricCode: string;
  description: string;
  type: MetricType;
  benchmarkTarget: number;
  achievedScore: number;
  unit?: string;
  documentationVerified: boolean;
}

export interface IqacCriterionMetric {
  id: string;
  college_id?: string;
  criterion_code: NaacCriterionCode;
  criterion_title: string;
  lead_evaluator: string;
  max_weightage: number;
  current_score: number;
  target_score: number;
  key_indicators: CriterionIndicator[];
  ssr_readiness_percentage: number;
  last_audited_at?: string;
  status: "draft" | "in_progress" | "ready_for_review" | "validated";
  created_at?: string;
  updated_at?: string;
}

export interface IqacAqarReport {
  id: string;
  college_id?: string;
  academic_year: string;
  submission_token: string;
  iqac_director: string;
  overall_cgpa_projected: number;
  projected_naac_grade: AccreditationGrade;
  aqar_status: AqarStatus;
  executive_signoff_date?: string | null;
  executive_signoff_by?: string | null;
  criteria_summary?: Record<string, number>;
  document_attachment_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface IqacAcademicAudit {
  id: string;
  college_id?: string;
  audit_code: string;
  audit_title: string;
  audit_type: AuditType;
  target_department: string;
  lead_external_auditor: string;
  external_auditor_affiliation: string;
  internal_co_auditor: string;
  scheduled_date: string;
  completion_date?: string | null;
  overall_compliance_score: number;
  audit_status: AuditStatus;
  key_observations: string[];
  action_taken_report?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface IqacBestPractice {
  id: string;
  college_id?: string;
  practice_token: string;
  practice_title: string;
  criterion_alignment: string;
  thematic_area: string;
  contextual_background: string;
  objectives: string;
  practice_implementation: string;
  evidence_of_success: string;
  sdg_goals: string[];
  beneficiaries_impacted: number;
  institutional_status: "piloted" | "institutionalized" | "nationally_recognized";
  created_at?: string;
}

export interface IqacOverviewStats {
  projectedCgpa: number;
  projectedGrade: AccreditationGrade;
  ssrOverallReadiness: number;
  aqarSubmittedCount: number;
  auditsCompletedCount: number;
  bestPracticesCount: number;
  criteria: IqacCriterionMetric[];
  aqarReports: IqacAqarReport[];
  audits: IqacAcademicAudit[];
  bestPractices: IqacBestPractice[];
}

// --- Phase 48: Smart Campus National Institutional Ranking Framework (NIRF) & Benchmarking Types ---

export type NirfCategory =
  | 'Engineering'
  | 'Overall'
  | 'Research'
  | 'Management'
  | 'Innovation'
  | 'State_Public_University';

export type NirfParameterCode = 'TLR' | 'RPC' | 'GO' | 'OI' | 'PR';

export type NirfParamStatus = 'verified' | 'in_review' | 'action_required' | 'completed';

export type DossierStatus =
  | 'draft'
  | 'internal_audit'
  | 'board_approved'
  | 'submitted_to_moe'
  | 'published';

export type NirfAuditStatus = 'pending' | 'verified' | 'flagged';

export type InstituteType =
  | 'IIT'
  | 'NIT'
  | 'IIIT'
  | 'BITS'
  | 'Apex_Institute'
  | 'State_Govt'
  | 'Private_Deemed';

export interface NirfSubMetric {
  code: string;
  title: string;
  maxScore: number;
  achievedScore: number;
  unit: string;
  benchmarkValue: string;
  actualValue: string;
}

export interface NirfParameterMetric {
  id: string;
  college_id?: string;
  code: NirfParameterCode;
  name: string;
  description: string;
  max_weightage: number;
  current_score: number;
  projected_score: number;
  sub_metrics: NirfSubMetric[];
  lead_coordinator: string;
  status: NirfParamStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NirfDossier {
  id: string;
  college_id?: string;
  dossier_code: string;
  academic_year: string;
  category: NirfCategory;
  composite_score: number;
  projected_rank_range: string;
  previous_year_rank?: number | null;
  submitted_by: string;
  approving_authority: string;
  verification_hash: string;
  status: DossierStatus;
  dossier_metadata?: Record<string, unknown>;
  submission_date?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface NirfBenchmarkPeer {
  id: string;
  college_id?: string;
  institute_name: string;
  category: string;
  academic_year: string;
  current_rank: number;
  tlr_score: number;
  rpc_score: number;
  go_score: number;
  oi_score: number;
  pr_score: number;
  composite_score: number;
  institute_type: InstituteType;
  city: string;
  state: string;
  created_at?: string;
}

export interface NirfDataMetric {
  id: string;
  college_id?: string;
  parameter_code: NirfParameterCode;
  metric_code: string;
  metric_title: string;
  department: string;
  reported_value: string;
  benchmark_value: string;
  weightage: number;
  score_achieved: number;
  verified_by: string;
  audit_status: NirfAuditStatus;
  evidence_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface NirfOverviewStats {
  compositeScore: number;
  projectedEngineeringRank: number;
  projectedOverallRank: number;
  projectedResearchRank: number;
  previousEngineeringRank: number;
  dataReadinessPercentage: number;
  totalVerifiedMetrics: number;
  parameters: NirfParameterMetric[];
  dossiers: NirfDossier[];
  benchmarks: NirfBenchmarkPeer[];
  metrics: NirfDataMetric[];
}

// --- Phase 49: Smart Campus National Board of Accreditation (NBA), Outcome-Based Education (OBE) & Washington Accord Tier-1 Gateway ---

export type NbaProgramTier = 'Tier_1_Washington_Accord' | 'Tier_2';

export type NbaAccreditationStatus =
  | 'accredited_6_years'
  | 'accredited_3_years'
  | 'provisional'
  | 'in_progress'
  | 'applied';

export type BloomLevel =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate'
  | 'Create';

export type AttainmentMethod =
  | 'direct_internal'
  | 'direct_external'
  | 'indirect_survey'
  | 'composite';

export type PoAttainmentStatus =
  | 'attained'
  | 'substantially_attained'
  | 'under_review'
  | 'action_required';

export type SarStatus =
  | 'draft'
  | 'internal_review'
  | 'academic_council_approved'
  | 'submitted_to_nba'
  | 'accredited';

export type NbaVisitStatus =
  | 'scheduled'
  | 'in_progress'
  | 'completed'
  | 'report_submitted';

export interface NbaProgram {
  id: string;
  college_id?: string;
  program_code: string;
  program_name: string;
  department: string;
  degree_level: 'UG' | 'PG' | 'Doctoral';
  tier: NbaProgramTier;
  accreditation_status: NbaAccreditationStatus;
  validity_start?: string | null;
  validity_end?: string | null;
  total_criteria_score: number;
  sar_code: string;
  program_coordinator: string;
  hod_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface NbaProgramOutcome {
  id: string;
  college_id?: string;
  program_id: string;
  code: string;
  title: string;
  description: string;
  target_attainment: number;
  actual_attainment: number;
  academic_year: string;
  status: PoAttainmentStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NbaCourseOutcome {
  id: string;
  college_id?: string;
  program_id: string;
  course_code: string;
  course_name: string;
  co_code: string;
  statement: string;
  bloom_level: BloomLevel;
  direct_attainment_pct: number;
  indirect_attainment_pct: number;
  final_attainment_score: number;
  target_score: number;
  academic_year: string;
  semester: number;
  faculty_in_charge: string;
  created_at?: string;
  updated_at?: string;
}

export interface NbaCoPoMapping {
  id: string;
  college_id?: string;
  course_outcome_id: string;
  po_code: string;
  correlation_level: 0 | 1 | 2 | 3;
  justification?: string | null;
  created_at?: string;
}

export interface NbaSarCriterionProgress {
  criterionNumber: number;
  name: string;
  maxMarks: number;
  awardedMarks: number;
  status: 'completed' | 'in_progress' | 'pending';
}

export interface NbaSarDossier {
  id: string;
  college_id?: string;
  program_id: string;
  program_name?: string;
  program_code?: string;
  sar_code: string;
  academic_year: string;
  tier: NbaProgramTier;
  total_eval_points: number;
  criteria_progress: NbaSarCriterionProgress[];
  verification_hash: string;
  status: SarStatus;
  submission_date?: string | null;
  coordinator_name: string;
  evaluator_remarks?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface NbaEvaluationVisit {
  id: string;
  college_id?: string;
  visit_code: string;
  program_code: string;
  team_chairperson: string;
  member_evaluators: string[];
  visit_dates: string;
  status: NbaVisitStatus;
  exit_meeting_summary?: string | null;
  created_at?: string;
}

export interface NbaOverviewStats {
  tier1AccreditedCount: number;
  averageCriteriaScore: number;
  overallAttainmentRate: number;
  activeSarDossiers: number;
  programs: NbaProgram[];
  programOutcomes: NbaProgramOutcome[];
  courseOutcomes: NbaCourseOutcome[];
  sarDossiers: NbaSarDossier[];
  visits: NbaEvaluationVisit[];
}

// --- Phase 50: Smart Campus QS World University Rankings, Times Higher Education (THE) & Global Sustainable Development (SDG Impact) Intelligence Gateway ---

export type WorldRankingFrameworkCode = 'QS_WUR' | 'THE_WUR' | 'THE_IMPACT_SDG' | 'QS_ASIA' | 'ARWU_SHANGHAI';
export type WorldRankingTrajectory = 'improved' | 'retained' | 'declined' | 'new_entry';
export type WorldRankingMetricCategory = 
  | 'Reputation' 
  | 'Research_Citations' 
  | 'Faculty_Student_Ratio' 
  | 'Internationalization' 
  | 'Employability' 
  | 'Industry_Income' 
  | 'Sustainability';

export type WorldRankingDossierStatus = 
  | 'draft' 
  | 'under_internal_audit' 
  | 'vice_chancellor_approved' 
  | 'submitted_to_agency' 
  | 'published';

export type WorldRankingAuthenticityStatus = 
  | 'VERIFIED_AUTHENTIC' 
  | 'EXPIRED' 
  | 'PROVISIONAL' 
  | 'REVOKED';

export interface WorldRankingFramework {
  id: string;
  college_id?: string;
  framework_code: WorldRankingFrameworkCode;
  framework_name: string;
  edition_year: number;
  overall_rank_display: string;
  rank_numeric_min: number;
  rank_numeric_max: number;
  national_rank: number;
  overall_score: number;
  previous_year_rank?: string | null;
  rank_trajectory: WorldRankingTrajectory;
  methodology_url?: string | null;
  coordinator_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface WorldRankingMetric {
  id: string;
  college_id?: string;
  framework_id: string;
  framework_code?: WorldRankingFrameworkCode;
  metric_code: string;
  metric_name: string;
  category: WorldRankingMetricCategory;
  weightage_pct: number;
  raw_score: number;
  normalized_score: number;
  global_percentile: number;
  audit_source: string;
  edition_year: number;
  created_at?: string;
  updated_at?: string;
}

export interface WorldRankingSdgImpact {
  id: string;
  college_id?: string;
  sdg_number: number;
  sdg_title: string;
  the_impact_score: number;
  global_sdg_rank: string;
  national_sdg_rank: number;
  key_initiative: string;
  lead_department: string;
  audited_kpi: string;
  evidence_url?: string | null;
  edition_year: number;
  created_at?: string;
  updated_at?: string;
}

export interface WorldRankingDossier {
  id: string;
  college_id?: string;
  dossier_code: string;
  framework_code: string;
  edition_year: number;
  cycle_name: string;
  status: WorldRankingDossierStatus;
  data_submission_deadline: string;
  verified_publications_count: number;
  international_academic_peers_nominated: number;
  international_employers_nominated: number;
  lead_compiler_name: string;
  vc_approval_date?: string | null;
  integrity_hash: string;
  notes?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface WorldRankingBenchmark {
  id: string;
  college_id?: string;
  peer_institution_name: string;
  peer_country: string;
  peer_qs_rank: number;
  peer_the_rank: number;
  citations_per_faculty: number;
  international_student_pct: number;
  faculty_student_ratio: number;
  academic_reputation_score: number;
  employer_reputation_score: number;
  edition_year: number;
  created_at?: string;
  updated_at?: string;
}

export interface WorldRankingVerification {
  id: string;
  college_id?: string;
  certificate_code: string;
  framework_code: string;
  edition_year: number;
  institution_legal_name: string;
  rank_achieved_display: string;
  issue_date: string;
  valid_until: string;
  authenticity_status: WorldRankingAuthenticityStatus;
  issuer_agency: string;
  digital_signature_hash: string;
  verification_count: number;
  last_verified_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface WorldRankingSummaryStats {
  qsWorldRank: string;
  theWorldRank: string;
  theImpactRank: string;
  qsAsiaRank: string;
  globalSdgPillarsCount: number;
  activeDossiersCount: number;
  citationsPerFaculty: number;
  internationalStudentsRatio: number;
  frameworks: WorldRankingFramework[];
  metrics: WorldRankingMetric[];
  sdgImpacts: WorldRankingSdgImpact[];
  dossiers: WorldRankingDossier[];
  benchmarks: WorldRankingBenchmark[];
  verifications: WorldRankingVerification[];
}

// ==========================================
// Phase 51: Academic Bank of Credits (ABC) & APAAR ID Gateway (NEP 2020)
// ==========================================

export type CreditCategory =
  | "major"
  | "minor"
  | "multidisciplinary"
  | "aec"
  | "sec"
  | "vac"
  | "internship_project";

export type ApaarKycStatus = "verified" | "pending" | "rejected";

export type NepExitLevel =
  | "none"
  | "certificate"
  | "diploma"
  | "degree"
  | "honours_research";

export type CreditVerificationStatus =
  | "deposited"
  | "verified_nad"
  | "redeemed"
  | "transferred"
  | "locked";

export type AbcCreditTransferStatus =
  | "submitted"
  | "under_scrutiny"
  | "approved_by_dean"
  | "rejected";

export type NepExitDocketStatus =
  | "eligible"
  | "application_filed"
  | "docket_awarded"
  | "deferred";

export interface ApaarStudentRegistry {
  id: string;
  student_id: string;
  apaar_id: string;
  abc_account_id: string;
  full_name: string;
  enrollment_number: string;
  department: string;
  admission_year: number;
  aadhar_linked: boolean;
  digilocker_verified: boolean;
  kyc_status: ApaarKycStatus;
  total_credits_accumulated: number;
  total_credits_redeemed: number;
  current_credit_balance: number;
  exit_pathway_eligible: NepExitLevel;
  nad_certificate_uri?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface AcademicCreditLedger {
  id: string;
  apaar_id: string;
  course_code: string;
  course_title: string;
  course_category: CreditCategory;
  awarding_institution: string;
  awarding_university_code: string;
  credits: number;
  grade_earned: string;
  grade_points: number;
  semester_earned: string;
  academic_year: string;
  verification_status: CreditVerificationStatus;
  nad_transaction_hash: string;
  verification_token: string;
  created_at?: string;
}

export interface CreditTransferApplication {
  id: string;
  apaar_id: string;
  student_name: string;
  source_institution: string;
  course_code: string;
  course_name: string;
  credits_claimed: number;
  target_equivalent_course_code: string;
  target_equivalent_course_name: string;
  evaluation_status: AbcCreditTransferStatus;
  equivalence_score: number;
  transfer_docket_token: string;
  scrutiny_remarks?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface NepExitQualification {
  id: string;
  apaar_id: string;
  student_name: string;
  program_enrolled: string;
  target_exit_level: Exclude<NepExitLevel, "none">;
  required_credits: number;
  completed_credits: number;
  exit_status: NepExitDocketStatus;
  qualification_docket_token: string;
  academic_council_approval_ref?: string | null;
  convocation_signoff_date?: string | null;
  created_at?: string;
}

export interface DigiLockerNadSyncLog {
  id: string;
  batch_token: string;
  synced_records_count: number;
  sha256_merkle_root: string;
  sync_status: "synced" | "in_progress" | "failed";
  sync_timestamp: string;
  operator_officer: string;
}

export interface AcademicCreditsSummaryStats {
  totalApaarRegistered: number;
  totalCreditsAccumulated: number;
  digilockerVerifiedPct: number;
  totalTransfersApproved: number;
  totalNepExitDocketsAwarded: number;
  latestNadBatchToken: string;
  registries: ApaarStudentRegistry[];
  ledgers: AcademicCreditLedger[];
  transfers: CreditTransferApplication[];
  exitQualifications: NepExitQualification[];
  syncLogs: DigiLockerNadSyncLog[];
}

// ==========================================
// Phase 52: AICTE Approval Process Handbook (APH) & Regulatory Compliance Gateway
// ==========================================

export type AicteProgramLevel =
  | "undergraduate"
  | "postgraduate"
  | "diploma"
  | "doctoral";

export type AicteEoaStatus =
  | "approved"
  | "under_scrutiny"
  | "deficiency_flagged"
  | "applied";

export type AicteAccreditationStatus =
  | "tier_1_accredited"
  | "accredited"
  | "eligible"
  | "not_accredited";

export type AicteRoomType =
  | "classroom"
  | "tutorial_room"
  | "laboratory"
  | "computer_center"
  | "library"
  | "seminar_hall"
  | "administrative"
  | "amenities";

export type AicteCommitteeType =
  | "anti_ragging"
  | "icc_posh"
  | "sc_st_cell"
  | "grievance_sgrc"
  | "industry_cell";

export type AicteInspectionStatus =
  | "recommended"
  | "scrutiny_cleared"
  | "under_scrutiny"
  | "clarification_sought";

export interface AicteApprovedProgram {
  id: string;
  program_name: string;
  program_level: AicteProgramLevel;
  department: string;
  approved_intake: number;
  applied_intake: number;
  eoa_status: AicteEoaStatus;
  approval_academic_year: string;
  accreditation_status: AicteAccreditationStatus;
  nri_quota_approved: boolean;
  pio_fn_quota_approved: boolean;
  tfw_quota_approved: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AicteInfrastructureNorm {
  id: string;
  room_type: AicteRoomType;
  category_name: string;
  required_area_sqm: number;
  available_area_sqm: number;
  required_count: number;
  available_count: number;
  deficiency_percentage: number;
  compliance_status: "compliant" | "minor_deficiency" | "non_compliant";
  audited_by: string;
  created_at?: string;
}

export interface AicteCadreFsrMetric {
  id: string;
  department: string;
  total_students: number;
  required_faculty: number;
  available_faculty: number;
  fsr_ratio: string;
  professors_count: number;
  assoc_professors_count: number;
  asst_professors_count: number;
  phd_faculty_pct: number;
  cadre_ratio_compliant: boolean;
  created_at?: string;
}

export interface AicteStatutoryCommittee {
  id: string;
  committee_name: string;
  committee_type: AicteCommitteeType;
  chairperson_name: string;
  external_member_name: string;
  total_members: number;
  last_meeting_date: string;
  mom_docket_token: string;
  statutory_compliance_status: "active" | "reconstitution_due" | "compliant";
  created_at?: string;
}

export interface AicteEoaDossier {
  id: string;
  application_number: string;
  academic_year: string;
  submission_date: string;
  deficiency_index: number;
  evc_inspection_status: AicteInspectionStatus;
  eoa_docket_token: string;
  mandatory_disclosure_token: string;
  digital_signature_hash: string;
  created_at?: string;
}

export interface AicteComplianceSummaryStats {
  totalApprovedIntake: number;
  totalAppliedIntake: number;
  overallFsrRatio: string;
  deficiencyIndex: number;
  eoaApprovalYear: string;
  activeCommitteesCount: number;
  totalInstructionalAreaSqm: number;
  programs: AicteApprovedProgram[];
  infrastructureNorms: AicteInfrastructureNorm[];
  cadreMetrics: AicteCadreFsrMetric[];
  committees: AicteStatutoryCommittee[];
  dossiers: AicteEoaDossier[];
}

// ==========================================
// Phase 53: UGC Autonomous College Governance & 2(f)/12(B) Types
// ==========================================

export type UgcCouncilType =
  | "governing_body"
  | "academic_council"
  | "board_of_studies"
  | "finance_committee"
  | "examination_cell";

export type UgcCurriculumRevisionType =
  | "full_curriculum_revision"
  | "elective_basket_update"
  | "industry_internship_embed"
  | "nep_multidisciplinary_minor";

export type UgcRevisionStatus =
  | "approved_ratified"
  | "bos_cleared"
  | "under_review"
  | "submitted";

export type UgcSectionStatus =
  | "2f_and_12b_recognized"
  | "2f_recognized"
  | "applied";

export type UgcInspectionOutcome =
  | "extension_recommended"
  | "unconditional_extension"
  | "compliance_pending"
  | "inspection_scheduled";

export type UgcUcStatus =
  | "uc_audited_submitted"
  | "uc_under_audit"
  | "partially_utilized"
  | "sanctioned";

export type UgcDossierType =
  | "annual_autonomy_return"
  | "governing_body_minutes"
  | "ugc_2f_12b_certificate"
  | "affiliation_endorsement"
  | "iqac_statutory_action_taken";

export interface UgcStatutoryCouncil {
  id: string;
  council_type: UgcCouncilType;
  council_name: string;
  chairperson: string;
  university_nominee: string;
  ugc_nominee: string;
  state_gov_nominee: string;
  total_members: number;
  tenure_period: string;
  last_meeting_date: string;
  next_meeting_date: string;
  resolution_token: string;
  compliance_status: "active" | "term_renewal_due" | "compliant";
  created_at?: string;
  updated_at?: string;
}

export interface UgcCurriculumRevision {
  id: string;
  program_code: string;
  program_name: string;
  department: string;
  regulation_year: string;
  revision_type: UgcCurriculumRevisionType;
  bos_approval_date: string;
  academic_council_approval_date: string;
  total_credits: number;
  industry_component_pct: number;
  status: UgcRevisionStatus;
  curriculum_docket_token: string;
  created_at?: string;
}

export interface UgcAutonomyReview {
  id: string;
  autonomy_cycle: string;
  ugc_conferment_letter_no: string;
  ugc_section_status: UgcSectionStatus;
  validity_start_year: number;
  validity_end_year: number;
  expert_committee_visit_date: string;
  inspection_outcome: UgcInspectionOutcome;
  annual_compliance_report_token: string;
  naac_score_multiplier: number;
  autonomy_dossier_hash: string;
  created_at?: string;
}

export interface UgcGrantUtilization {
  id: string;
  grant_scheme: string;
  financial_year: string;
  sanctioned_amount_inr: number;
  released_amount_inr: number;
  utilized_amount_inr: number;
  uc_status: UgcUcStatus;
  chartered_accountant_audit_no: string;
  uc_certificate_token: string;
  created_at?: string;
}

export interface UgcComplianceDossier {
  id: string;
  dossier_type: UgcDossierType;
  title: string;
  academic_year: string;
  submission_date: string;
  dossier_token: string;
  approval_status: "verified_compliant" | "submitted_to_ugc" | "governing_body_approved" | "draft";
  digital_seal_hash: string;
  created_at?: string;
}

export interface UgcComplianceSummaryStats {
  autonomyCycle: string;
  ugcSectionStatus: UgcSectionStatus;
  validityRange: string;
  totalCouncils: number;
  compliantCouncils: number;
  totalRevisions: number;
  ratifiedRevisions: number;
  totalSanctionedGrantsInr: number;
  totalUtilizedGrantsInr: number;
  grantsUtilizationPct: number;
  councils: UgcStatutoryCouncil[];
  curriculumRevisions: UgcCurriculumRevision[];
  autonomyReviews: UgcAutonomyReview[];
  grants: UgcGrantUtilization[];
  dossiers: UgcComplianceDossier[];
}

// ==========================================
// Phase 54: MoE Institution's Innovation Council (IIC 6.0/7.0), NISP & YUKTI Types
// ==========================================

export type IicCouncilRole =
  | "president"
  | "vice_president"
  | "convener"
  | "ipr_coordinator"
  | "startup_coordinator"
  | "innovation_coordinator"
  | "social_media_coordinator"
  | "nirf_ariia_coordinator"
  | "external_expert"
  | "student_lead";

export type IicMemberType =
  | "internal_faculty"
  | "external_industry"
  | "angel_investor"
  | "student_coordinator";

export type IicQuarter = "Q1" | "Q2" | "Q3" | "Q4";

export type IicActivityCategory =
  | "mic_driven"
  | "calendar_activity"
  | "self_driven"
  | "celebration_activity";

export type IicActivityStatus =
  | "verified_approved"
  | "report_submitted"
  | "scheduled"
  | "draft";

export type NispPolicyStatus =
  | "active_enacted"
  | "board_approved"
  | "under_revision";

export type YuktiInnovationStage =
  | "ideation"
  | "proof_of_concept"
  | "prototype"
  | "startup_commercialized";

export type YuktiPatentStatus =
  | "granted"
  | "published"
  | "filed"
  | "provisional"
  | "not_applicable";

export interface IicCouncilMember {
  id: string;
  role: IicCouncilRole;
  name: string;
  designation: string;
  department: string;
  email: string;
  tenure_year: string;
  member_type: IicMemberType;
  status: "active" | "emeritus" | "term_completed";
  created_at?: string;
  updated_at?: string;
}

export interface IicQuarterlyActivity {
  id: string;
  activity_code: string;
  title: string;
  category: IicActivityCategory;
  quarter: IicQuarter;
  academic_year: string;
  start_date: string;
  end_date: string;
  coordinator_name: string;
  participant_count: number;
  faculty_participant_count: number;
  expenditure_inr: number;
  mic_reward_points: number;
  status: IicActivityStatus;
  mic_verification_token: string;
  report_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface IicNispPolicy {
  id: string;
  policy_dimension: string;
  clause_title: string;
  description: string;
  institutional_target: string;
  budget_allocated_inr: number;
  budget_percentage: number;
  academic_incentives: string;
  equity_sharing_slab: string;
  ip_ownership_terms: string;
  status: NispPolicyStatus;
  policy_resolution_token: string;
  created_at?: string;
}

export interface IicYuktiInnovation {
  id: string;
  yukti_token: string;
  title: string;
  lead_innovator: string;
  innovator_type: "student" | "faculty" | "joint_consortium";
  department: string;
  domain: string;
  innovation_stage: YuktiInnovationStage;
  trl_level: number;
  patent_status: YuktiPatentStatus;
  patent_application_no?: string;
  seed_funding_received_inr: number;
  moe_mic_evaluated: boolean;
  national_recognition_status: string;
  digital_signature_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface IicAriiaRanking {
  id: string;
  ranking_year: string;
  rank_band: string;
  total_score: number;
  mindset_development_score: number;
  infrastructure_facilities_score: number;
  annual_budget_expenditure_score: number;
  patents_and_commercialization_score: number;
  startups_graduated_score: number;
  annual_dossier_token: string;
  created_at?: string;
}

export interface IicPerformanceRating {
  id: string;
  council_code: string;
  academic_year: string;
  star_rating: number;
  cumulative_points: number;
  national_percentile: number;
  annual_certificate_token: string;
  verified_by_mic: string;
  qr_verification_url: string;
  created_at?: string;
}

export interface IicComplianceSummaryStats {
  councilCode: string;
  academicYear: string;
  starRating: number;
  cumulativePoints: number;
  nationalPercentile: number;
  rankBand: string;
  nispBudgetAllocatedInr: number;
  nispBudgetPct: number;
  totalCouncilMembers: number;
  totalActivitiesConducted: number;
  totalParticipants: number;
  totalYuktiInnovations: number;
  commercializedInnovations: number;
  members: IicCouncilMember[];
  activities: IicQuarterlyActivity[];
  nispPolicies: IicNispPolicy[];
  innovations: IicYuktiInnovation[];
  ariiaRanking: IicAriiaRanking;
  performanceRating: IicPerformanceRating;
}

// Phase 55: All India Survey on Higher Education (AISHE) Types
export type AisheSurveyStatus =
  | "draft"
  | "in_progress"
  | "submitted"
  | "certified_submitted"
  | "locked";

export type AisheDcfType = "DCF-I" | "DCF-II" | "DCF-III" | "DCF-IV";

export type AisheDcfStatus =
  | "draft"
  | "under_verification"
  | "submitted"
  | "approved_certified";

export type AisheProgrammeLevel =
  | "undergraduate"
  | "postgraduate"
  | "doctoral"
  | "integrated"
  | "pg_diploma";

export type AisheCadreType =
  | "professor"
  | "associate_professor"
  | "assistant_professor"
  | "adjunct_visiting";

export interface AisheInstitutionProfile {
  id: string;
  aishe_code: string;
  institution_name: string;
  affiliating_university: string;
  institution_type: string;
  management_type: string;
  survey_year: string;
  year_of_establishment: number;
  nodal_officer_name: string;
  nodal_officer_email: string;
  nodal_officer_phone: string;
  survey_status: AisheSurveyStatus;
  certificate_token: string;
  verification_hash: string;
  moe_approval_date: string;
  created_at?: string;
  updated_at?: string;
}

export interface AisheDcfSurvey {
  id: string;
  survey_year: string;
  dcf_type: AisheDcfType;
  submission_deadline: string;
  completion_percentage: number;
  status: AisheDcfStatus;
  block_a_basic_info: boolean;
  block_b_programmes: boolean;
  block_c_student_enrollment: boolean;
  block_d_foreign_students: boolean;
  block_e_staff_information: boolean;
  block_f_financial_info: boolean;
  block_g_infrastructure: boolean;
  block_h_scholarships: boolean;
  filing_token: string;
  certified_by: string;
  created_at?: string;
}

export interface AisheEnrollmentRecord {
  id: string;
  survey_year: string;
  programme_level: AisheProgrammeLevel;
  discipline_name: string;
  sanctioned_intake: number;
  enrolled_male: number;
  enrolled_female: number;
  enrolled_transgender: number;
  total_enrolled: number;
  sc_count: number;
  st_count: number;
  obc_count: number;
  general_count: number;
  ews_count: number;
  pwd_count: number;
  out_of_state_count: number;
  foreign_national_count: number;
  created_at?: string;
}

export interface AisheFacultyCadre {
  id: string;
  survey_year: string;
  cadre_type: AisheCadreType;
  sanctioned_posts: number;
  regular_in_position: number;
  contractual_in_position: number;
  male_faculty: number;
  female_faculty: number;
  phd_holders: number;
  sc_faculty: number;
  st_faculty: number;
  obc_faculty: number;
  general_faculty: number;
  ews_faculty: number;
  pwd_faculty: number;
  created_at?: string;
}

export interface AisheFinancialStatement {
  id: string;
  survey_year: string;
  financial_year: string;
  recurring_grants_gov_inr: number;
  non_recurring_grants_inr: number;
  tuition_fee_income_inr: number;
  other_income_inr: number;
  total_income_inr: number;
  faculty_salary_expenditure_inr: number;
  non_teaching_salary_expenditure_inr: number;
  laboratory_capex_inr: number;
  library_capex_inr: number;
  scholarships_distributed_inr: number;
  total_expenditure_inr: number;
  audited_udin_token: string;
  ca_auditor_name: string;
  audit_date: string;
  created_at?: string;
}

export interface AisheInfrastructureAudit {
  id: string;
  campus_land_area_acres: number;
  built_up_area_sqm: number;
  total_classrooms: number;
  ict_enabled_classrooms: number;
  total_laboratories: number;
  computer_terminals: number;
  library_books_count: number;
  e_journals_subscribed: number;
  hostel_capacity_boys: number;
  hostel_capacity_girls: number;
  solar_power_capacity_kw: number;
  water_recycling_plant: boolean;
  health_center_beds: number;
  safety_fire_audit_certified: boolean;
}

export interface AisheSummaryStats {
  aisheCode: string;
  surveyYear: string;
  surveyStatus: AisheSurveyStatus;
  certificateToken: string;
  totalStudents: number;
  totalMaleStudents: number;
  totalFemaleStudents: number;
  genderParityIndex: number;
  pupilTeacherRatio: number;
  totalRegularFaculty: number;
  phdFacultyPercentage: number;
  socialDiversityPercentage: number;
  outOfStatePercentage: number;
  totalIncomeInr: number;
  totalExpenditureInr: number;
  profile: AisheInstitutionProfile;
  surveys: AisheDcfSurvey[];
  enrollment: AisheEnrollmentRecord[];
  faculty: AisheFacultyCadre[];
  finances: AisheFinancialStatement[];
  infrastructure: AisheInfrastructureAudit;
}

// Phase 56: Smart Campus SWAYAM-NPTEL MOOCs, Local Chapter & Academic Credit Transfer Gateway Types
export type SwayamChapterRating = "AAA" | "AA" | "A" | "Active";
export type SwayamCourseDuration = "4_weeks" | "8_weeks" | "12_weeks";
export type SwayamEnrollmentStatus =
  | "enrolled"
  | "assignment_submitted"
  | "exam_registered"
  | "certified"
  | "transferred";
export type SwayamCertTier =
  | "elite_gold"
  | "elite_silver"
  | "elite"
  | "successfully_completed"
  | "participation";
export type SwayamCreditTransferStatus =
  | "approved_transferred"
  | "bos_cleared"
  | "pending_review";
export type SwayamRole = "student" | "faculty";
export type SwayamAbcSyncStatus = "synced_abc" | "pending_sync" | "failed_sync";

export interface SwayamLocalChapter {
  id: string;
  local_chapter_id: string;
  institution_name: string;
  spoc_name: string;
  spoc_email: string;
  spoc_designation: string;
  spoc_department: string;
  rating_tier: SwayamChapterRating;
  active_semester_cycle: string;
  national_rank: number;
  total_enrollments: number;
  exam_registrations: number;
  successful_certifications: number;
  elite_gold_certifications: number;
  elite_silver_certifications: number;
  faculty_fdp_certifications: number;
  status: "active" | "renewal_due" | "archived";
  chapter_token: string;
  created_at?: string;
  updated_at?: string;
}

export interface SwayamCourse {
  id: string;
  course_code: string;
  course_title: string;
  offering_institute: string;
  instructor_name: string;
  discipline: string;
  duration_weeks: SwayamCourseDuration;
  credit_equivalency: 2 | 3 | 4;
  aicte_approved_fdp: boolean;
  syllabus_outline: string;
  exam_date: string;
  enrollment_status: "enrolling" | "ongoing" | "exam_completed" | "archived";
  course_token: string;
  created_at?: string;
}

export interface SwayamEnrollment {
  id: string;
  enrollment_token: string;
  user_id?: string;
  user_name: string;
  roll_number: string;
  department: string;
  academic_year: string;
  course_code: string;
  course_title: string;
  role: SwayamRole;
  enrollment_status: SwayamEnrollmentStatus;
  assignment_avg_score: number;
  hall_ticket_no?: string;
  exam_city: string;
  created_at?: string;
  updated_at?: string;
}

export interface SwayamCertification {
  id: string;
  cert_token: string;
  enrollment_token: string;
  candidate_name: string;
  roll_number: string;
  course_code: string;
  course_title: string;
  offering_institute: string;
  assignment_score: number;
  exam_score: number;
  consolidated_score: number;
  cert_tier: SwayamCertTier;
  aicte_fdp_credits: number;
  verification_hash: string;
  qr_seal_payload: string;
  issued_date: string;
  created_at?: string;
}

export interface SwayamCreditTransfer {
  id: string;
  transfer_token: string;
  cert_token: string;
  student_name: string;
  roll_number: string;
  department: string;
  swayam_course_code: string;
  swayam_course_title: string;
  equivalent_curriculum_course: string;
  credits_transferred: 2 | 3 | 4;
  grade_awarded: "O" | "A+" | "A" | "B+" | "B";
  bos_approval_date: string;
  academic_council_ref: string;
  approval_status: SwayamCreditTransferStatus;
  abc_sync_status: SwayamAbcSyncStatus;
  apaar_id: string;
  created_at?: string;
}

export interface SwayamSummaryStats {
  localChapterId: string;
  ratingTier: SwayamChapterRating;
  nationalRank: number;
  activeSemesterCycle: string;
  totalEnrollments: number;
  examRegistrations: number;
  totalCertified: number;
  eliteGoldCount: number;
  eliteSilverCount: number;
  elitePassRatePct: number;
  facultyFdpCount: number;
  totalCreditsTransferred: number;
  chapter: SwayamLocalChapter;
  courses: SwayamCourse[];
  enrollments: SwayamEnrollment[];
  certifications: SwayamCertification[];
  creditTransfers: SwayamCreditTransfer[];
}

// ================================================================
// Phase 57 — Smart Campus SAMARTH eGov Suite & Enterprise ERP Integration Gateway
// ================================================================

export type SamarthDeploymentStatus = "active" | "syncing" | "degraded" | "maintenance";

export type SamarthModuleCategory =
  | "student_lifecycle"
  | "hrms_faculty"
  | "governance_academics"
  | "research_development"
  | "finance_logistics";

export type SamarthSyncDirection = "INBOUND" | "OUTBOUND" | "BIDIRECTIONAL";

export type SamarthSyncStatus = "COMPLETED" | "IN_PROGRESS" | "PENDING" | "FAILED";

export type SamarthCasStage =
  | "Stage 1 (Assistant Prof)"
  | "Stage 2 (Assistant Prof Senior)"
  | "Stage 3 (Assistant Prof Selection Grade)"
  | "Stage 4 (Associate Prof)"
  | "Stage 5 (Professor)"
  | "Stage 6 (Senior Professor)";

export type SamarthCasStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_SCRUTINY"
  | "COMMITTEE_APPROVED"
  | "GAZETTED"
  | "REJECTED";

export type SamarthOnboardingStatus =
  | "PENDING"
  | "IN_REVIEW"
  | "VERIFIED"
  | "PROVISIONAL"
  | "FLAGGED";

export interface SamarthInstance {
  id: string;
  college_id?: string;
  instance_code: string;
  institutional_name: string;
  moe_institution_code: string;
  samarth_version: string;
  environment: string;
  api_endpoint_url: string;
  deployment_status: SamarthDeploymentStatus;
  last_sync_at: string;
  health_score: number;
  active_microservices_count: number;
  created_at?: string;
  updated_at?: string;
}

export interface SamarthModule {
  id: string;
  instance_id?: string;
  module_key: string;
  name: string;
  category: SamarthModuleCategory;
  description: string;
  is_enabled: boolean;
  sync_frequency: string;
  api_route: string;
  total_records_synced: number;
  last_successful_sync_at: string;
  created_at?: string;
  updated_at?: string;
}

export interface SamarthSyncLog {
  id: string;
  instance_id?: string;
  sync_token: string;
  module_key: string;
  direction: SamarthSyncDirection;
  status: SamarthSyncStatus;
  records_processed: number;
  records_updated: number;
  records_failed: number;
  latency_ms: number;
  payload_checksum: string;
  error_message?: string;
  initiated_by: string;
  synced_at: string;
  created_at?: string;
}

export interface SamarthCasApplication {
  id: string;
  instance_id?: string;
  cas_token: string;
  faculty_name: string;
  faculty_email: string;
  department: string;
  current_designation: string;
  current_stage: SamarthCasStage;
  target_stage: SamarthCasStage;
  api_score_claimed: number;
  api_score_verified: number;
  publications_count: number;
  research_projects_count: number;
  status: SamarthCasStatus;
  scrutiny_notes?: string;
  gazette_notification_number?: string;
  submission_date: string;
  created_at?: string;
  updated_at?: string;
}

export interface SamarthStudentOnboarding {
  id: string;
  instance_id?: string;
  onboarding_token: string;
  student_name: string;
  student_email: string;
  enrollment_number: string;
  apaar_id: string;
  program_name: string;
  admission_quota: string;
  academic_year: string;
  verification_status: SamarthOnboardingStatus;
  fee_clearance_status: "CLEARED" | "PARTIAL" | "PENDING" | "EXEMPTED";
  digilocker_verified: boolean;
  samarth_sso_linked: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface SamarthSummaryStats {
  instanceCode: string;
  institutionalName: string;
  samarthVersion: string;
  deploymentStatus: SamarthDeploymentStatus;
  healthScorePct: number;
  activeModulesCount: number;
  totalModulesCount: number;
  totalSyncEventsToday: number;
  syncSuccessRatePct: number;
  casTotalApplications: number;
  casApprovedRatePct: number;
  studentOnboardingsTotal: number;
  studentVerifiedRatePct: number;
  instance: SamarthInstance;
  modules: SamarthModule[];
  syncLogs: SamarthSyncLog[];
  casApplications: SamarthCasApplication[];
  studentOnboardings: SamarthStudentOnboarding[];
}

// ============================================================================
// Phase 58: Smart Campus PM-USHA (Pradhan Mantri Uchchatar Shiksha Abhiyan)
// Grants, Infrastructure & Institutional Development Types
// ============================================================================

export type PmUshaCategory =
  | "MERU"
  | "STRENGTHENING_UNIVERSITY"
  | "INFRASTRUCTURE_COLLEGE"
  | "EQUITY_INITIATIVE"
  | "MODEL_DEGREE_COLLEGE";

export type PmUshaComponentType =
  | "MERU_UPGRADE"
  | "INFRASTRUCTURE_GRANTS"
  | "RESEARCH_INNOVATION"
  | "GENDER_EQUITY"
  | "DIGITAL_LEARNING_CENTER";

export type PmUshaProposalStatus =
  | "Draft"
  | "Submitted"
  | "SHEC_Recommended"
  | "MoE_Approved"
  | "Rejected"
  | "Revision_Requested";

export type PmUshaDisbursalStatus =
  | "Sanctioned"
  | "PFMS_Credited"
  | "Pending_State_Share"
  | "On_Hold";

export type PmUshaMilestoneCategory =
  | "Civil_Works"
  | "Lab_Modernization"
  | "Smart_Classrooms"
  | "Solar_Green_Energy"
  | "Digital_Library_Infra";

export type PmUshaInspectionStatus =
  | "Pending"
  | "Inspected_Satisfactory"
  | "Deficiency_Noted"
  | "Certified";

export type PmUshaUcStatus =
  | "Draft"
  | "Certified_by_CA"
  | "Submitted_to_SHEC"
  | "MoE_Accepted"
  | "Queried";

export interface PmUshaInstitutionalProfile {
  id: string;
  college_id?: string;
  institutional_code: string;
  shec_state: string;
  category: PmUshaCategory;
  nodal_officer_name: string;
  nodal_officer_email: string;
  nodal_officer_phone: string;
  pfms_agency_code: string;
  pfms_bank_account_no: string;
  current_cycle: string;
  total_approved_grant_cr: number;
  total_disbursed_grant_cr: number;
  total_utilized_grant_cr: number;
  status: "Active" | "Under Review" | "Audited" | "Suspended";
  created_at?: string;
  updated_at?: string;
}

export interface PmUshaProjectProposal {
  id: string;
  college_id?: string;
  proposal_code: string;
  title: string;
  component_type: PmUshaComponentType;
  submitted_date: string;
  estimated_budget_lakhs: number;
  approved_budget_lakhs: number;
  central_share_percentage: number;
  state_share_percentage: number;
  target_completion_date: string;
  approval_status: PmUshaProposalStatus;
  review_remarks?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PmUshaFundAllocation {
  id: string;
  college_id?: string;
  allocation_code: string;
  proposal_id?: string;
  sanction_order_no: string;
  sanction_date: string;
  installment_number: number;
  central_share_amount_lakhs: number;
  state_share_amount_lakhs: number;
  total_sanctioned_lakhs: number;
  pfms_transaction_id: string;
  disbursal_status: PmUshaDisbursalStatus;
  disbursal_date?: string;
  utilization_status: "Unspent" | "Partially_Utilized" | "Fully_Utilized";
  created_at?: string;
  updated_at?: string;
}

export interface PmUshaPhysicalMilestone {
  id: string;
  college_id?: string;
  milestone_code: string;
  proposal_id?: string;
  milestone_name: string;
  work_category: PmUshaMilestoneCategory;
  target_date: string;
  physical_progress_percentage: number;
  financial_progress_percentage: number;
  geo_latitude?: number;
  geo_longitude?: number;
  site_inspection_status: PmUshaInspectionStatus;
  inspection_date?: string;
  inspector_designation?: string;
  geo_tag_photo_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PmUshaUtilizationCertificate {
  id: string;
  college_id?: string;
  certificate_number: string;
  allocation_id?: string;
  financial_year: string;
  gfr_format: string;
  grant_in_aid_sanctioned_lakhs: number;
  interest_earned_lakhs: number;
  expenditure_incurred_lakhs: number;
  unspent_balance_lakhs: number;
  statutory_auditor_name: string;
  ca_membership_no: string;
  signed_date: string;
  submission_status: PmUshaUcStatus;
  verification_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface PmUshaSummaryStats {
  institutionalCode: string;
  shecState: string;
  pfmsAgencyCode: string;
  currentCycle: string;
  totalApprovedGrantCr: number;
  totalDisbursedGrantCr: number;
  totalUtilizedGrantCr: number;
  fundUtilizationRatePct: number;
  totalProposalsCount: number;
  approvedProposalsCount: number;
  milestonesTotalCount: number;
  milestonesCertifiedCount: number;
  milestoneCompletionRatePct: number;
  pfmsComplianceScorePct: number;
  profile: PmUshaInstitutionalProfile;
  proposals: PmUshaProjectProposal[];
  allocations: PmUshaFundAllocation[];
  milestones: PmUshaPhysicalMilestone[];
  certificates: PmUshaUtilizationCertificate[];
}

// --- Phase 59: Smart Campus Unnat Bharat Abhiyan (UBA) & Gram Panchayat Rural Development Gateway ---

export type UbaClusterStatus = 'Active' | 'Under_Review' | 'Empanelled' | 'Graduated';

export type UbaSurveyStatus = 'Pending' | 'In_Progress' | 'Completed' | 'Verified';

export type UbaVdpStatus = 'Draft' | 'Submitted' | 'Approved' | 'Under_Execution';

export type UbaSegTheme =
  | 'SUSTAINABLE_AGRICULTURE'
  | 'WATER_RESOURCE_MANAGEMENT'
  | 'RENEWABLE_ENERGY'
  | 'ARTISANS_RURAL_LIVELIHOOD'
  | 'BASIC_AMENITIES_SANITATION';

export type UbaToiletStatus =
  | 'Individual_Household_Latrine'
  | 'Community_Toilet'
  | 'Open_Defecation';

export type UbaEnergySource =
  | 'LPG_Ujjwala'
  | 'Solar_Rooftop'
  | 'Biomass_Wood'
  | 'Grid_Electricity';

export type UbaProjectStage =
  | 'Concept_Proposal'
  | 'SEG_Screening'
  | 'RCI_Reviewed'
  | 'Sanctioned'
  | 'Implemented'
  | 'Evaluated';

export type UbaImplementationStatus =
  | 'Not_Started'
  | 'Pilot_Testing'
  | 'Deployed'
  | 'Field_Validated';

export type UbaGrantScheme =
  | 'VILLAGE_SURVEY_SEED_GRANT'
  | 'SEG_TECH_CUSTOMIZATION'
  | 'SEG_TECH_DEVELOPMENT'
  | 'DISTRICT_CONVERGENCE';

export type UbaUcStatus = 'Pending' | 'Submitted' | 'Audited' | 'Accepted';

export interface UbaInstitutionalProfile {
  id: string;
  college_id?: string;
  uba_pi_code: string;
  aishe_code: string;
  coordinator_name: string;
  coordinator_email: string;
  coordinator_phone: string;
  rci_name: string;
  nci_name: string;
  allocated_cluster_size: number;
  active_adopted_villages: number;
  total_surveys_completed: number;
  total_tech_projects: number;
  grant_sanctioned_lakhs: number;
  grant_utilized_lakhs: number;
  status: UbaClusterStatus;
  created_at?: string;
  updated_at?: string;
}

export interface UbaAdoptedVillage {
  id: string;
  college_id?: string;
  village_code: string;
  village_name: string;
  gram_panchayat: string;
  sub_district_taluka: string;
  district: string;
  state: string;
  census_code: string;
  total_households: number;
  total_population: number;
  adoption_date: string;
  sarpanch_name: string;
  sarpanch_phone: string;
  baseline_survey_status: UbaSurveyStatus;
  surveyed_households: number;
  vdp_status: UbaVdpStatus;
  created_at?: string;
  updated_at?: string;
}

export interface UbaHouseholdSurvey {
  id: string;
  college_id?: string;
  survey_code: string;
  village_id?: string;
  village_name?: string;
  family_head_name: string;
  household_members_count: number;
  primary_occupation: string;
  drinking_water_source: string;
  toilet_facility_status: UbaToiletStatus;
  energy_source: UbaEnergySource;
  annual_income_bracket: string;
  primary_community_need: string;
  surveyor_student_id: string;
  survey_date: string;
  verification_status: string;
  created_at?: string;
  updated_at?: string;
}

export interface UbaTechnologyProject {
  id: string;
  college_id?: string;
  project_code: string;
  title: string;
  seg_theme: UbaSegTheme;
  village_id?: string;
  village_name?: string;
  innovative_solution: string;
  sanctioned_amount_lakhs: number;
  expenditure_lakhs: number;
  target_beneficiary_families: number;
  approval_stage: UbaProjectStage;
  implementation_status: UbaImplementationStatus;
  created_at?: string;
  updated_at?: string;
}

export interface UbaGrantAllocation {
  id: string;
  college_id?: string;
  grant_code: string;
  scheme_category: UbaGrantScheme;
  sanction_order_ref: string;
  sanction_date: string;
  disbursed_amount_lakhs: number;
  spent_amount_lakhs: number;
  pfms_payment_ref: string;
  uc_submission_status: UbaUcStatus;
  created_at?: string;
  updated_at?: string;
}

export interface UbaSummaryStats {
  ubaPiCode: string;
  aisheCode: string;
  rciName: string;
  nciName: string;
  allocatedClusterSize: number;
  activeAdoptedVillages: number;
  totalSurveysCompleted: number;
  totalHouseholdsTargeted: number;
  surveyCompletionRatePct: number;
  totalTechProjectsCount: number;
  activeDeploymentsCount: number;
  totalGrantSanctionedLakhs: number;
  totalGrantUtilizedLakhs: number;
  grantUtilizationRatePct: number;
  totalRuralBeneficiaries: number;
  profile: UbaInstitutionalProfile;
  villages: UbaAdoptedVillage[];
  surveys: UbaHouseholdSurvey[];
  projects: UbaTechnologyProject[];
  grants: UbaGrantAllocation[];
}

// ============================================================================
// Phase 60: Smart Campus National Apprenticeship Training Scheme (NATS 2.0)
// & Industry Internship Gateway Types
// ============================================================================

export type NatsBoatRegion =
  | "BOAT Western Region (Mumbai)"
  | "BOAT Southern Region (Chennai)"
  | "BOAT Northern Region (Kanpur)"
  | "BOAT Eastern Region (Kolkata)";

export type NatsQualificationTier =
  | "Graduate Apprentice"
  | "Technician/Diploma Apprentice"
  | "Degree Apprentice (Embedded)"
  | "General Stream Apprentice";

export type NatsDossierStatus = "Pending" | "Verified" | "Contracted" | "Completed";

export type NatsApprenticeCategory =
  | "Graduate Engineering"
  | "Technician Apprentice"
  | "NEP Embedded Internship"
  | "General Stream Apprentice";

export type NatsContractStatus =
  | "Submitted"
  | "Approved_BOAT"
  | "Active"
  | "Completed"
  | "Terminated";

export type NatsDisbursementStatus =
  | "Pending_Approval"
  | "Industry_Credited"
  | "DBT_Credited"
  | "Audit_Flagged";

export type NatsCertificateType =
  | "National Apprenticeship Certificate (NAC)"
  | "Certificate of Proficiency (COP)";

export type NatsCertificateGrade = "O" | "A+" | "A" | "B+";

export type NatsValidityStatus = "Issued" | "Revoked" | "Archived";

export interface NatsInstitutionalProfile {
  id: string;
  college_id?: string;
  nats_institution_code: string;
  aishe_code: string;
  boat_region: NatsBoatRegion;
  nodal_officer_name: string;
  nodal_officer_email: string;
  nodal_officer_phone: string;
  establishment_category: string;
  enrolled_students_count: number;
  active_contracts_count: number;
  total_dbt_disbursed_lakhs: number;
  partner_industries_count: number;
  compliance_score: number;
  portal_status: string;
  created_at?: string;
  updated_at?: string;
}

export interface NatsStudentEnrollment {
  id: string;
  college_id?: string;
  student_nats_id: string;
  student_name: string;
  apaar_id: string;
  enrollment_roll: string;
  discipline: string;
  qualification_tier: NatsQualificationTier;
  passout_year: number;
  bank_aadhaar_seeded: boolean;
  dossier_status: NatsDossierStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface NatsApprenticeshipContract {
  id: string;
  college_id?: string;
  contract_code: string;
  student_id?: string;
  student_name?: string;
  student_nats_id?: string;
  establishment_name: string;
  establishment_reg_no: string;
  apprentice_category: NatsApprenticeCategory;
  training_discipline: string;
  duration_months: number;
  start_date: string;
  end_date: string;
  industry_stipend_monthly: number;
  govt_dbt_share_monthly: number;
  total_stipend_monthly: number;
  contract_status: NatsContractStatus;
  boat_approval_ref: string;
  industry_mentor_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface NatsStipendDisbursement {
  id: string;
  college_id?: string;
  disbursement_code: string;
  contract_id?: string;
  contract_code?: string;
  student_name?: string;
  establishment_name?: string;
  pay_month_year: string;
  attendance_days: number;
  total_stipend_claimed: number;
  industry_share_paid: number;
  dbt_govt_subsidy: number;
  pfms_batch_ref: string;
  disbursement_status: NatsDisbursementStatus;
  processed_date: string;
  created_at?: string;
  updated_at?: string;
}

export interface NatsCertificateIssuance {
  id: string;
  college_id?: string;
  certificate_code: string;
  student_id?: string;
  student_name?: string;
  student_nats_id?: string;
  contract_id?: string;
  establishment_name?: string;
  certificate_type: NatsCertificateType;
  final_grade: NatsCertificateGrade;
  assessed_score_pct: number;
  boat_seal_signature: string;
  qr_verification_hash: string;
  issue_date: string;
  validity_status: NatsValidityStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NatsSummaryStats {
  natsInstitutionCode: string;
  aisheCode: string;
  boatRegion: NatsBoatRegion;
  nodalOfficerName: string;
  establishmentCategory: string;
  enrolledStudentsCount: number;
  activeContractsCount: number;
  partnerIndustriesCount: number;
  totalDbtDisbursedLakhs: number;
  complianceScore: number;
  placementRatePct: number;
  activeApprenticeshipsCount: number;
  profile: NatsInstitutionalProfile;
  students: NatsStudentEnrollment[];
  contracts: NatsApprenticeshipContract[];
  disbursements: NatsStipendDisbursement[];
  certificates: NatsCertificateIssuance[];
}

// ============================================================================
// PHASE 61: NATIONAL DIGITAL LIBRARY OF INDIA (NDLI) & INSTITUTIONAL CLUB GATEWAY
// ============================================================================

export type NdliClubTier =
  | "Registration Initiated"
  | "Bronze"
  | "Silver"
  | "Gold"
  | "Diamond";

export type NdliMemberRole =
  | "Student"
  | "Faculty"
  | "Research Scholar"
  | "Alumni"
  | "Executive Member";

export type NdliRegistrationStatus =
  | "Pending Sync"
  | "Verified Active"
  | "Suspended"
  | "Dormant";

export type NdliResourceType =
  | "Textbook"
  | "Research Article"
  | "Thesis & Dissertation"
  | "Audio/Video Lecture"
  | "Simulated Experiment"
  | "Historical Manuscript";

export type NdliDiscipline =
  | "Computer Science & Engineering"
  | "Electrical & Electronics"
  | "Mechanical Engineering"
  | "Biotechnology & Health"
  | "Physical Sciences"
  | "Humanities & Social Sciences"
  | "Management & Commerce"
  | "Law & Public Policy";

export type NdliEventCategory =
  | "Reading Challenge"
  | "National Quiz"
  | "Book Review Hackathon"
  | "Author Interactive Webinar"
  | "Digital Storytelling"
  | "Research Methodology Workshop";

export type NdliCertificateType =
  | "NDLI Club Executive Citation"
  | "National Reading Champion"
  | "Knowledge Master Quiz"
  | "Book Review Distinction"
  | "Webinar Participation";

export interface NdliInstitutionalClub {
  id: string;
  college_id?: string;
  club_code: string;
  institution_name: string;
  passkey: string;
  registration_date: string;
  patron_name: string;
  patron_designation: string;
  president_name: string;
  president_designation: string;
  secretary_name: string;
  secretary_designation: string;
  executive_members_count: number;
  club_tier: NdliClubTier;
  naac_criterion_score: number;
  annual_reading_hours: number;
  total_active_patrons: number;
  created_at?: string;
  updated_at?: string;
}

export interface NdliMemberRegistration {
  id: string;
  college_id?: string;
  member_code: string;
  user_id: string;
  full_name: string;
  email: string;
  member_role: NdliMemberRole;
  department: string;
  ndli_user_id: string;
  registration_status: NdliRegistrationStatus;
  reading_hours: number;
  downloads_count: number;
  club_events_attended: number;
  registered_at: string;
  last_synced_at: string;
  created_at?: string;
  updated_at?: string;
}

export interface NdliDigitalResource {
  id: string;
  college_id?: string;
  resource_code: string;
  title: string;
  author: string;
  resource_type: NdliResourceType;
  discipline: NdliDiscipline;
  source_repository: string;
  access_url: string;
  language: string;
  is_open_access: boolean;
  downloads_count: number;
  curated_by: string;
  created_at?: string;
  updated_at?: string;
}

export interface NdliClubEvent {
  id: string;
  college_id?: string;
  event_code: string;
  title: string;
  event_category: NdliEventCategory;
  description: string;
  event_date: string;
  venue: string;
  registered_participants: number;
  max_capacity: number;
  national_rank?: number;
  status: "Upcoming" | "Ongoing" | "Completed" | "Archived";
  created_at?: string;
  updated_at?: string;
}

export interface NdliCertificateIssuance {
  id: string;
  college_id?: string;
  certificate_code: string;
  recipient_name: string;
  ndli_user_id: string;
  certificate_type: NdliCertificateType;
  event_title: string;
  issued_on: string;
  verification_hash: string;
  qr_payload: string;
  is_revoked: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface NdliSummaryStats {
  clubCode: string;
  clubTier: NdliClubTier;
  totalMembers: number;
  activePatrons: number;
  totalReadingHours: number;
  totalDownloads: number;
  curatedResourcesCount: number;
  completedEventsCount: number;
  certificatesIssuedCount: number;
  naacComplianceScore: number;
  club: NdliInstitutionalClub;
  members: NdliMemberRegistration[];
  resources: NdliDigitalResource[];
  events: NdliClubEvent[];
  certificates: NdliCertificateIssuance[];
}

// ============================================================================
// Phase 62: Smart Campus Smart India Hackathon (SIH 2026) Gateway
// ============================================================================

export type SihInstitutionalTier =
  | "Premier Tier-1"
  | "Tier-2 College"
  | "Autonomous Institute"
  | "Deemed University";

export type SihRegistrationStatus =
  | "Pending Authorization"
  | "Verified Active"
  | "Renewal Required";

export type SihCategory = "Software" | "Hardware";

export type SihTheme =
  | "Smart Automation"
  | "Clean & Green Tech"
  | "Agriculture & Rural Tech"
  | "MedTech / Healthcare"
  | "Disaster Management"
  | "Smart Vehicles"
  | "Robotics & Drones"
  | "Heritage & Culture"
  | "Renewable Energy";

export type SihDifficulty =
  | "Student Standard"
  | "Advanced"
  | "Grand Finale Level";

export type SihAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Postgraduate";

export type SihTeamStatus =
  | "Draft"
  | "Registered"
  | "Internal Hackathon Shortlisted"
  | "Nominated to National Portal"
  | "Grand Finale Finalist"
  | "National Winner";

export type SihJuryRecommendation =
  | "Nominated for National SIH Portal"
  | "Runner Up / Waitlisted"
  | "Campus Honorable Mention"
  | "Requires Prototype Refinement";

export type SihTrophyTitle =
  | "1st Prize National Winner (₹1 Lakh)"
  | "1st Runner Up (₹75,000)"
  | "Joint Winner (₹1 Lakh)"
  | "AICTE Special Innovation Citation"
  | "Grand Finale Finalist Merit";

export type SihFinaleStatus =
  | "Scheduled"
  | "Sprint Ongoing"
  | "Completed & Certified";

export interface SihInstitutionalSpoc {
  id: string;
  college_id?: string;
  spoc_code: string;
  college_aishe_code: string;
  college_name: string;
  spoc_name: string;
  spoc_designation: string;
  spoc_email: string;
  spoc_phone: string;
  institutional_tier: SihInstitutionalTier;
  software_teams_quota: number;
  hardware_teams_quota: number;
  total_internal_teams: number;
  nominated_national_teams: number;
  grand_finale_teams: number;
  national_trophies_won: number;
  registration_status: SihRegistrationStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SihProblemStatement {
  id: string;
  college_id?: string;
  ps_code: string;
  title: string;
  description: string;
  category: SihCategory;
  theme: SihTheme;
  organization: string;
  difficulty: SihDifficulty;
  is_active: boolean;
  submission_deadline: string;
  total_applications: number;
  created_at?: string;
  updated_at?: string;
}

export interface SihTeamNomination {
  id: string;
  college_id?: string;
  team_code: string;
  team_name: string;
  team_leader_name: string;
  team_leader_email: string;
  team_leader_apaar_id: string;
  department: string;
  academic_year: SihAcademicYear;
  female_members_count: number;
  total_members_count: number;
  internal_mentor_name: string;
  external_industry_mentor_name: string;
  ps_code: string;
  ps_title: string;
  category: SihCategory;
  status: SihTeamStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface SihInternalEvaluation {
  id: string;
  college_id?: string;
  evaluation_code: string;
  team_code: string;
  team_name: string;
  ps_code: string;
  jury_chair_name: string;
  jury_panel: string;
  novelty_score: number;
  technical_feasibility_score: number;
  impact_score: number;
  presentation_prototype_score: number;
  total_score: number;
  jury_recommendation: SihJuryRecommendation;
  remarks: string;
  evaluated_at: string;
  created_at?: string;
  updated_at?: string;
}

export interface SihGrandFinaleDossier {
  id: string;
  college_id?: string;
  dossier_code: string;
  team_code: string;
  team_name: string;
  nodal_center_name: string;
  nodal_center_state: string;
  travel_grant_amount: number;
  prize_awarded_amount: number;
  national_rank?: number;
  trophy_title: SihTrophyTitle;
  qr_payload: string;
  verification_hash: string;
  status: SihFinaleStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SihSummaryStats {
  spocCode: string;
  institutionalTier: SihInstitutionalTier;
  totalInternalTeams: number;
  nominatedNationalTeams: number;
  grandFinaleTeams: number;
  nationalTrophiesWon: number;
  totalPrizeWon: number;
  totalTravelGrants: number;
  femaleParticipationRate: number;
  spoc: SihInstitutionalSpoc;
  problemStatements: SihProblemStatement[];
  teams: SihTeamNomination[];
  evaluations: SihInternalEvaluation[];
  finaleDossiers: SihGrandFinaleDossier[];
}

// ============================================================================
// Phase 63: Smart Campus National Service Scheme (NSS) Gateway
// ============================================================================

export type NssUnitTier =
  | "Unit-1 (100 Volunteers)"
  | "Unit-2 (200 Volunteers)"
  | "Autonomous Mega Unit (300 Volunteers)";

export type NssRegistrationStatus =
  | "Active Recognized"
  | "Renewal Pending"
  | "Suspended";

export type NssAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Postgraduate";

export type NssVolunteerStatus =
  | "Enrolled Active"
  | "Completed 120h"
  | "Completed 240h (Eligible for Certificate)"
  | "Alumni Volunteer";

export type NssActivityCategory =
  | "Swachh Bharat Cleanliness"
  | "Tree Plantation Drive"
  | "Blood Donation Camp"
  | "Health & Hygiene Awareness"
  | "Disaster Relief & Aid"
  | "Voter Awareness & Democracy"
  | "National Integration & EBSB";

export type NssCertificateType =
  | "240 Hours Merit Service Certificate"
  | "Special Camp Completion Certificate"
  | "Best NSS Volunteer Award"
  | "Republic Day Parade Camp Citation"
  | "Blood Donor Savior Medal";

export type NssCertificateStatus = "Issued Active" | "Revoked";

export type NssCampStatus =
  | "Scheduled"
  | "Camp in Progress"
  | "Successfully Completed";

export interface NssInstitutionalUnit {
  id: string;
  college_id?: string;
  unit_code: string;
  university_affiliation: string;
  college_name: string;
  programme_officer_name: string;
  programme_officer_designation: string;
  programme_officer_email: string;
  programme_officer_phone: string;
  unit_tier: NssUnitTier;
  sanctioned_volunteer_quota: number;
  enrolled_volunteers_count: number;
  adopted_village_name: string;
  annual_grants_received: number;
  naac_extension_score: number;
  registration_status: NssRegistrationStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NssVolunteerEnrollment {
  id: string;
  college_id?: string;
  volunteer_code: string;
  full_name: string;
  roll_number: string;
  department: string;
  academic_year: NssAcademicYear;
  email: string;
  apaar_id: string;
  blood_group: string;
  regular_hours_logged: number;
  special_camp_attended: boolean;
  special_camp_hours: number;
  total_service_hours: number;
  status: NssVolunteerStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NssRegularActivity {
  id: string;
  college_id?: string;
  activity_code: string;
  title: string;
  description: string;
  category: NssActivityCategory;
  activity_date: string;
  location: string;
  service_hours_awarded: number;
  volunteers_participated: number;
  beneficiaries_served: number;
  saplings_planted: number;
  blood_units_collected: number;
  created_at?: string;
  updated_at?: string;
}

export interface NssSpecialCamp {
  id: string;
  college_id?: string;
  camp_code: string;
  camp_title: string;
  adopted_village: string;
  start_date: string;
  end_date: string;
  duration_days: number;
  camp_theme: string;
  total_volunteers: number;
  community_asset_created: string;
  sanctioned_budget: number;
  status: NssCampStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NssCertificateIssuance {
  id: string;
  college_id?: string;
  certificate_code: string;
  volunteer_code: string;
  volunteer_name: string;
  apaar_id: string;
  certificate_type: NssCertificateType;
  total_hours_certified: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: NssCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NssSummaryStats {
  unitCode: string;
  unitTier: NssUnitTier;
  sanctionedQuota: number;
  enrolledCount: number;
  totalServiceHours: number;
  treesPlanted: number;
  bloodUnitsCollected: number;
  specialCampCompletionRate: number;
  naacExtensionScore: number;
  unit: NssInstitutionalUnit;
  volunteers: NssVolunteerEnrollment[];
  activities: NssRegularActivity[];
  specialCamps: NssSpecialCamp[];
  certificates: NssCertificateIssuance[];
}

// ============================================================================
// Phase 64: Smart Campus National Scholarship Portal (NSP 2.0) Gateway
// ============================================================================

export type NspInstitutionalTier =
  | "Premier Tier-1"
  | "Tier-2 College"
  | "Autonomous Institute"
  | "Deemed University";

export type NspRegistrationStatus =
  | "Pending Authorization"
  | "Verified Active"
  | "Renewal Required";

export type NspAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Postgraduate";

export type NspSchemeCategory =
  | "Girls In STEM (AICTE Pragati)"
  | "Differently-Abled (AICTE Saksham)"
  | "Orphan / Martyr Wards (AICTE Swanath)"
  | "Central Sector Scheme (CSSS)"
  | "Post-Matric SC/ST/OBC Welfare"
  | "Merit-cum-Means Minority";

export type NspVerificationStage =
  | "Application Submitted"
  | "College Level Verified"
  | "State Nodal Approved"
  | "Ministry Sanctioned"
  | "PFMS DBT Disbursed";

export type NspPfmsStatus =
  | "Payment Initiated"
  | "Credited via PFMS DBT"
  | "Aadhaar Seeding Failure";

export type NspCertificateStatus = "Issued Active" | "Revoked";

export interface NspInstitutionalProfile {
  id: string;
  college_id?: string;
  college_aishe_code: string;
  college_name: string;
  nodal_officer_name: string;
  nodal_officer_designation: string;
  nodal_officer_email: string;
  nodal_officer_phone: string;
  institutional_tier: NspInstitutionalTier;
  total_applications_verified: number;
  total_disbursed_amount: number;
  naac_criterion_5_1_score: number;
  registration_status: NspRegistrationStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NspScholarshipScheme {
  id: string;
  college_id?: string;
  scheme_code: string;
  scheme_name: string;
  ministry_department: string;
  category: NspSchemeCategory;
  annual_grant_per_student: number;
  application_deadline: string;
  is_active: boolean;
  total_beneficiaries_enrolled: number;
  created_at?: string;
  updated_at?: string;
}

export interface NspStudentApplication {
  id: string;
  college_id?: string;
  application_id: string;
  student_name: string;
  roll_number: string;
  department: string;
  academic_year: NspAcademicYear;
  apaar_id: string;
  scheme_code: string;
  scheme_name: string;
  parental_annual_income: number;
  aadhaar_seeded_bank_name: string;
  biometric_facerd_verified: boolean;
  verification_stage: NspVerificationStage;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface NspPfmsDbtDisbursement {
  id: string;
  college_id?: string;
  transaction_id: string;
  application_id: string;
  student_name: string;
  utr_number: string;
  disbursed_amount: number;
  disbursement_date: string;
  central_share_amount: number;
  state_share_amount: number;
  pfms_status: NspPfmsStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NspComplianceCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  application_id: string;
  student_name: string;
  apaar_id: string;
  scheme_name: string;
  academic_session: string;
  total_scholarship_amount: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: NspCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NspSummaryStats {
  collegeAisheCode: string;
  institutionalTier: NspInstitutionalTier;
  totalVerified: number;
  totalDisbursedAmount: number;
  naacCriterionScore: number;
  activeSchemesCount: number;
  profile: NspInstitutionalProfile;
  schemes: NspScholarshipScheme[];
  applications: NspStudentApplication[];
  disbursements: NspPfmsDbtDisbursement[];
  certificates: NspComplianceCertificate[];
}

// ============================================================================
// Phase 65: Smart Campus National Cadet Corps (NCC) & Defence Youth Wing Gateway
// ============================================================================

export type NccWingType =
  | "Army Wing"
  | "Naval Wing"
  | "Air Wing"
  | "Composite Tri-Service";

export type NccUnitStatus =
  | "Active Commissioned"
  | "Inspection Scheduled"
  | "Renewal Pending";

export type NccCadetDivision =
  | "Senior Division (SD)"
  | "Senior Wing (SW)";

export type NccCadetRank =
  | "Cadet"
  | "Lance Corporal (L/Cpl)"
  | "Corporal (Cpl)"
  | "Sergeant (Sgt)"
  | "Company Quarter Master Sergeant (CQMS)"
  | "Under Officer (UO)"
  | "Senior Under Officer (SUO)";

export type NccAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Postgraduate";

export type NccCadetStatus =
  | "Active Cadet"
  | "RDC Contingent"
  | "B-Cert Qualified"
  | "C-Cert Alumni";

export type NccTrainingCategory =
  | "Drill & Ceremonial Parade"
  | "Weapon Training (.22 Rifle Firing)"
  | "Map Reading & Field Craft"
  | "Disaster Management & First Aid"
  | "Social Service & Community Action"
  | "Obstacle Course & Physical Fitness";

export type NccCampType =
  | "Annual Training Camp (ATC)"
  | "Combined Annual Training Camp (CATC)"
  | "Republic Day Camp (RDC Delhi)"
  | "Thal Sainik Camp (TSC)"
  | "Ek Bharat Shreshtha Bharat (EBSB)"
  | "National Integration Camp (NIC)";

export type NccCampStatus = "Completed" | "Ongoing" | "Scheduled";

export type NccCertificateType =
  | "NCC B Certificate"
  | "NCC C Certificate"
  | "RDC Rajpath Contingent Citation"
  | "Best Cadet Directorate Medal";

export type NccCertificateGrade = "Alpha (A)" | "Bravo (B)" | "Charlie (C)";

export type NccCertificateStatus = "Issued Active" | "Revoked";

export interface NccBattalionUnit {
  id: string;
  college_id?: string;
  unit_code: string;
  college_name: string;
  battalion_name: string;
  directorate_name: string;
  wing_type: NccWingType;
  ano_name: string;
  ano_rank: string;
  ano_email: string;
  ano_phone: string;
  sanctioned_cadet_strength: number;
  enrolled_cadets_count: number;
  annual_parade_attendance_rate: number;
  naac_extension_score: number;
  unit_status: NccUnitStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NccCadetEnrollment {
  id: string;
  college_id?: string;
  regimental_number: string;
  full_name: string;
  rank: NccCadetRank;
  division: NccCadetDivision;
  wing: NccWingType;
  department: string;
  academic_year: NccAcademicYear;
  apaar_id: string;
  blood_group: string;
  parades_attended: number;
  parades_total: number;
  attendance_pct: number;
  eligible_for_b_cert: boolean;
  eligible_for_c_cert: boolean;
  status: NccCadetStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface NccParadeTraining {
  id: string;
  college_id?: string;
  parade_code: string;
  title: string;
  category: NccTrainingCategory;
  parade_date: string;
  parade_ground: string;
  instructor_name: string;
  cadets_present: number;
  drill_hours_awarded: number;
  remarks?: string;
  created_at?: string;
  updated_at?: string;
}

export interface NccNationalCamp {
  id: string;
  college_id?: string;
  camp_code: string;
  camp_title: string;
  camp_type: NccCampType;
  location: string;
  start_date: string;
  end_date: string;
  duration_days: number;
  cadets_nominated: number;
  sanctioned_messing_grant: number;
  medal_tally_notes?: string;
  status: NccCampStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NccCertificateExamination {
  id: string;
  college_id?: string;
  certificate_code: string;
  regimental_number: string;
  cadet_name: string;
  apaar_id: string;
  certificate_type: NccCertificateType;
  exam_year: string;
  grading: NccCertificateGrade;
  written_marks: number;
  practical_drill_marks: number;
  total_score: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: NccCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NccSummaryStats {
  unitCode: string;
  battalionName: string;
  wingType: NccWingType;
  enrolledCadets: number;
  sanctionedStrength: number;
  paradeAttendanceRate: number;
  totalDrillHours: number;
  bCertEligibleCount: number;
  cCertEligibleCount: number;
  completedCampsCount: number;
  naacExtensionScore: number;
  unit: NccBattalionUnit;
  cadets: NccCadetEnrollment[];
  parades: NccParadeTraining[];
  camps: NccNationalCamp[];
  certificates: NccCertificateExamination[];
}

// ============================================================================
// Phase 66: Smart Campus Skill India Digital Hub (SIDH), NCVET & NSQF
// Vocational Skill Credit Gateway
// ============================================================================

export type SidhAccreditationTier =
  | "Grade A+ Skill Hub (PMKVY 4.0)"
  | "NSDC Star Training Partner"
  | "AICTE-KARMA Nodal Center"
  | "Provisional Skill Hub";

export type SidhHubStatus =
  | "Active NCVET Accredited"
  | "Inspection Scheduled"
  | "Renewal Pending";

export type SidhSectorCouncil =
  | "IT-ITeS Sector Skill Council NASSCOM"
  | "Electronics Sector Skills Council (ESSCI)"
  | "Automotive Skills Development Council (ASDC)"
  | "Skill Council for Green Jobs (SCGJ)"
  | "Banking, Financial Services & Insurance (BFSI)"
  | "Capital Goods & Strategic Skill Council";

export type SidhSchemeType =
  | "PMKVY 4.0 (Skill Hub)"
  | "NEP 2020 Skill Enhancement (SEC)"
  | "NAPS Embedded Apprenticeship"
  | "FutureSkills PRIME (MeitY-NASSCOM)";

export type SidhNsqfLevel =
  | "Level 4.5"
  | "Level 5.0"
  | "Level 5.5"
  | "Level 6.0"
  | "Level 6.5"
  | "Level 7.0"
  | "Level 8.0";

export type SidhCourseStatus =
  | "Active Cohort"
  | "Assessment Ready"
  | "Completed"
  | "Upcoming";

export type SidhAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Postgraduate";

export type SidhLearnerStatus =
  | "In Training"
  | "OJT Placement"
  | "Assessment Ready"
  | "NSQF Certified";

export type SidhAssessmentStatus =
  | "Completed"
  | "Proctoring Live"
  | "Scheduled";

export type SidhCertificateGrade =
  | "Distinction (O)"
  | "First Class (A+)"
  | "Competent (A)";

export type SidhCertificateStatus = "Issued Active" | "Revoked";

export interface SidhSkillHubProfile {
  id: string;
  college_id?: string;
  hub_code: string;
  college_name: string;
  aishe_code: string;
  nsdc_partner_id: string;
  ncvet_accreditation_tier: SidhAccreditationTier;
  nodal_officer_name: string;
  nodal_officer_email: string;
  nodal_officer_phone: string;
  sanctioned_intake: number;
  active_learners_count: number;
  placement_rate_pct: number;
  naac_vocational_score: number;
  hub_status: SidhHubStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SidhNsqfCourse {
  id: string;
  college_id?: string;
  qp_code: string;
  course_title: string;
  sector_council: SidhSectorCouncil;
  scheme_type: SidhSchemeType;
  nsqf_level: SidhNsqfLevel;
  theory_hours: number;
  practical_ojt_hours: number;
  abc_credits: 2 | 3 | 4 | 6;
  enrolled_learners: number;
  lead_trainer_name: string;
  batch_status: SidhCourseStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SidhLearnerEnrollment {
  id: string;
  college_id?: string;
  sidh_learner_id: string;
  full_name: string;
  apaar_id: string;
  department: string;
  academic_year: SidhAcademicYear;
  qp_code: string;
  course_title: string;
  nsqf_level: SidhNsqfLevel;
  ekyc_verified: boolean;
  hours_completed: number;
  hours_required: number;
  completion_pct: number;
  abc_credits_earned: number;
  status: SidhLearnerStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface SidhAssessmentBatch {
  id: string;
  college_id?: string;
  batch_code: string;
  qp_code: string;
  course_title: string;
  assessing_body: string;
  assessor_name: string;
  assessment_date: string;
  candidates_appeared: number;
  candidates_passed: number;
  pass_rate_pct: number;
  avg_score_pct: number;
  status: SidhAssessmentStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SidhSkillCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  sidh_learner_id: string;
  learner_name: string;
  apaar_id: string;
  qp_code: string;
  course_title: string;
  nsqf_level: SidhNsqfLevel;
  abc_credits_banked: number;
  theory_score: number;
  practical_viva_score: number;
  total_score: number;
  grade: SidhCertificateGrade;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: SidhCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface SidhSummaryStats {
  hubCode: string;
  nsdcPartnerId: string;
  accreditationTier: SidhAccreditationTier;
  activeLearners: number;
  sanctionedIntake: number;
  placementRatePct: number;
  totalTrainingHours: number;
  totalAbcCreditsBanked: number;
  avgAssessmentPassRate: number;
  activeCoursesCount: number;
  naacVocationalScore: number;
  hub: SidhSkillHubProfile;
  courses: SidhNsqfCourse[];
  learners: SidhLearnerEnrollment[];
  assessments: SidhAssessmentBatch[];
  certificates: SidhSkillCertificate[];
}

// ============================================================================
// Phase 67: Smart Campus Virtual Labs (VLABS - MoE & IIT Consortium)
// & Remote Experimental Simulation Gateway
// ============================================================================

export type VlabsNodalTier =
  | "Platinum Nodal Center"
  | "Gold Participating Institute"
  | "Silver Outreach Center"
  | "Provisional Nodal Hub";

export type VlabsCenterStatus =
  | "Active NMEICT Nodal"
  | "Audit Scheduled"
  | "Renewal Pending";

export type VlabsDiscipline =
  | "Computer Science & Engineering"
  | "Electronics & Communications"
  | "Mechanical & Robotics"
  | "Civil & Structural Engineering"
  | "Biotechnology & Biomedical"
  | "Physical & Chemical Sciences";

export type VlabsSimulationEngine =
  | "WebGL 3D Interactive Lab"
  | "SPICE Circuit Simulator"
  | "Python & Cloud Sandbox"
  | "Remote Hardware Trigger (RT)"
  | "Finite Element Solver";

export type VlabsDifficultyTier =
  | "Foundational"
  | "Intermediate"
  | "Advanced Research";

export type VlabsLabStatus =
  | "Online 24x7"
  | "Maintenance Window"
  | "Beta Sandbox";

export type VlabsAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Postgraduate";

export type VlabsSessionStatus =
  | "In Simulation"
  | "Report Submitted"
  | "Faculty Verified"
  | "Mastery Certified";

export type VlabsWorkshopStatus =
  | "Completed"
  | "Live Bootcamp"
  | "Scheduled";

export type VlabsCertificateGrade =
  | "Exemplary (O)"
  | "Proficient (A+)"
  | "Completed (A)";

export type VlabsCertificateStatus = "Issued Active" | "Revoked";

export interface VlabsNodalCenter {
  id: string;
  college_id?: string;
  nodal_code: string;
  college_name: string;
  mentor_iit: string;
  aishe_code: string;
  nodal_tier: VlabsNodalTier;
  coordinator_name: string;
  coordinator_email: string;
  coordinator_phone: string;
  active_labs_count: number;
  total_experiments_hosted: number;
  total_simulation_runs: number;
  naac_ict_score: number;
  center_status: VlabsCenterStatus;
  created_at?: string;
  updated_at?: string;
}

export interface VlabsExperiment {
  id: string;
  college_id?: string;
  experiment_code: string;
  title: string;
  discipline: VlabsDiscipline;
  developing_institute: string;
  simulation_engine: VlabsSimulationEngine;
  difficulty_tier: VlabsDifficultyTier;
  estimated_minutes: number;
  total_runs: number;
  avg_completion_pct: number;
  lab_status: VlabsLabStatus;
  created_at?: string;
  updated_at?: string;
}

export interface VlabsStudentSession {
  id: string;
  college_id?: string;
  session_token: string;
  student_name: string;
  apaar_id: string;
  department: string;
  academic_year: VlabsAcademicYear;
  experiment_code: string;
  experiment_title: string;
  pre_lab_score: number;
  simulation_progress_pct: number;
  post_lab_viva_score: number;
  duration_minutes: number;
  status: VlabsSessionStatus;
  report_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface VlabsWorkshop {
  id: string;
  college_id?: string;
  workshop_code: string;
  workshop_title: string;
  discipline: string;
  mentor_iit_team: string;
  workshop_date: string;
  venue_mode: string;
  participants_count: number;
  experiments_covered: number;
  satisfaction_score: number;
  status: VlabsWorkshopStatus;
  created_at?: string;
  updated_at?: string;
}

export interface VlabsLabCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  session_token: string;
  student_name: string;
  apaar_id: string;
  experiment_code: string;
  experiment_title: string;
  developing_institute: string;
  composite_score: number;
  grade: VlabsCertificateGrade;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: VlabsCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface VlabsSummaryStats {
  nodalCode: string;
  mentorIit: string;
  nodalTier: VlabsNodalTier;
  activeLabsCount: number;
  totalExperimentsHosted: number;
  totalSimulationRuns: number;
  avgLabCompletionRate: number;
  avgVivaScore: number;
  verifiedSessionsCount: number;
  completedWorkshopsCount: number;
  naacIctScore: number;
  center: VlabsNodalCenter;
  experiments: VlabsExperiment[];
  sessions: VlabsStudentSession[];
  workshops: VlabsWorkshop[];
  certificates: VlabsLabCertificate[];
}

// ============================================================================
// Phase 68: Smart Campus Anusandhan National Research Foundation (ANRF),
// PMRF Doctoral Fellowships & National Mega-Instrumentation Gateway
// ============================================================================

export type AnrfPairTier =
  | "ANRF PAIR Hub-and-Spoke Lead"
  | "ANRF Spoke Partner Institute"
  | "PMRF Granting Nodal Center"
  | "DST-SATHI National Cluster";

export type AnrfCellStatus =
  | "Active ANRF Accredited"
  | "PAB Audit Scheduled"
  | "Renewal Pending";

export type AnrfProgramTrack =
  | "PAIR (Hub-and-Spoke Consortium)"
  | "MAHA (EV & Clean Energy Mission)"
  | "CRG (Core Research Grant)"
  | "ARG (Advanced Research Grant)"
  | "PMECRG (Early Career Research)";

export type AnrfGrantStatus =
  | "Sanctioned Active"
  | "Tranche Released"
  | "Under Peer Review"
  | "Completed Audited";

export type AnrfFellowshipTier =
  | "PMRF Year-1/2 (₹70,000/mo)"
  | "PMRF Year-3 (₹75,000/mo)"
  | "PMRF Year-4/5 (₹80,000/mo)"
  | "ANRF National Postdoc (NPDF)";

export type AnrfFellowStatus =
  | "Active Fellow"
  | "Annual Review Passed"
  | "Thesis Submitted"
  | "Awarded PhD";

export type AnrfFacilityStatus =
  | "Operational"
  | "Calibration Window"
  | "High Demand";

export type AnrfOrderType =
  | "ANRF Grant Sanction Order"
  | "PMRF Doctoral Award Seal"
  | "GFR 12-A Utilization Certificate"
  | "SATHI Facility Accreditation";

export type AnrfCertificateStatus = "Issued Active" | "Revoked";

export interface AnrfInstitutionalCell {
  id: string;
  college_id?: string;
  cell_code: string;
  college_name: string;
  pair_consortium_tier: AnrfPairTier;
  aishe_code: string;
  nodal_pi_name: string;
  nodal_pi_email: string;
  nodal_pi_phone: string;
  active_grants_count: number;
  sanctioned_outlay_cr: number;
  active_pmrf_fellows: number;
  naac_research_score: number;
  cell_status: AnrfCellStatus;
  created_at?: string;
  updated_at?: string;
}

export interface AnrfResearchGrant {
  id: string;
  college_id?: string;
  grant_code: string;
  project_title: string;
  program_track: AnrfProgramTrack;
  principal_investigator: string;
  department: string;
  sanctioned_lakhs: number;
  released_lakhs: number;
  trl_target: string;
  duration_months: number;
  grant_status: AnrfGrantStatus;
  created_at?: string;
  updated_at?: string;
}

export interface AnrfPmrfFellow {
  id: string;
  college_id?: string;
  pmrf_id: string;
  fellow_name: string;
  apaar_id: string;
  department: string;
  research_topic: string;
  supervisor_name: string;
  fellowship_tier: AnrfFellowshipTier;
  annual_contingency_lakhs: number;
  publications_count: number;
  annual_review_score: number;
  status: AnrfFellowStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface AnrfMegaFacility {
  id: string;
  college_id?: string;
  equipment_code: string;
  instrument_name: string;
  facility_cluster: string;
  custodian_faculty: string;
  next_calibration_date: string;
  hourly_internal_fee: number;
  external_spoke_slots: number;
  uptime_pct: number;
  status: AnrfFacilityStatus;
  created_at?: string;
  updated_at?: string;
}

export interface AnrfSanctionCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  reference_id: string;
  recipient_name: string;
  apaar_id: string;
  order_type: AnrfOrderType;
  sanctioned_amount_lakhs: number;
  audit_score: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: AnrfCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface AnrfSummaryStats {
  cellCode: string;
  pairTier: AnrfPairTier;
  activeGrantsCount: number;
  sanctionedOutlayCr: number;
  totalReleasedLakhs: number;
  activePmrfFellows: number;
  totalFellowPublications: number;
  avgFacilityUptimePct: number;
  fundAbsorptionRatePct: number;
  naacResearchScore: number;
  cell: AnrfInstitutionalCell;
  grants: AnrfResearchGrant[];
  fellows: AnrfPmrfFellow[];
  facilities: AnrfMegaFacility[];
  certificates: AnrfSanctionCertificate[];
}

// ============================================================================
// Phase 69: Smart Campus Indian Knowledge Systems (IKS - MoE & AICTE Cell),
// NEP Heritage Courses & Rare Manuscript Gateway
// ============================================================================

export type IksTier =
  | "MoE-AICTE IKS Nodal Center"
  | "IKS Research & Bhasha Hub"
  | "NEP Heritage Teaching Cell"
  | "Provisional IKS Chapter";

export type IksCellStatus =
  | "Active MoE-IKS Accredited"
  | "Inspection Scheduled"
  | "Renewal Pending";

export type IksDomain =
  | "Computational Linguistics & Panini Grammar"
  | "Vedic Mathematics & Astronomy"
  | "Ayurveda, Rasashastra & Bio-Computing"
  | "Bharatiya Architecture & Vastu Shilpa"
  | "Ancient Metallurgy & Material Science"
  | "Kautilya Arthashastra & Governance Ethics";

export type IksCreditCategory =
  | "IKS Mandatory (AEC/VAC)"
  | "Multidisciplinary Minor (MDM)"
  | "IKS Research Honors Track";

export type IksCourseStatus =
  | "Active Cohort"
  | "Syllabus Approved (BoS)"
  | "Upcoming";

export type IksInternStatus =
  | "Active Intern"
  | "Field Research"
  | "Monograph Submitted"
  | "Certified Fellow";

export type IksArchiveAccessStatus =
  | "Open Scholar Access"
  | "Conservation Lab"
  | "Digitization In Progress";

export type IksCertificateGrade =
  | "Outstanding (O)"
  | "Distinction (A+)"
  | "Proficient (A)";

export type IksCertificateStatus = "Issued Active" | "Revoked";

export interface IksInstitutionalCell {
  id: string;
  college_id?: string;
  cell_code: string;
  college_name: string;
  iks_tier: IksTier;
  aishe_code: string;
  coordinator_name: string;
  coordinator_email: string;
  coordinator_phone: string;
  iks_courses_offered: number;
  enrolled_scholars_count: number;
  manuscripts_digitized_count: number;
  naac_iks_score: number;
  cell_status: IksCellStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IksNepCourse {
  id: string;
  college_id?: string;
  course_code: string;
  course_title: string;
  iks_domain: IksDomain;
  nep_credit_category: IksCreditCategory;
  credits: 2 | 3 | 4;
  semester_offered: string;
  enrolled_students: number;
  faculty_lead: string;
  course_status: IksCourseStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IksResearchInternship {
  id: string;
  college_id?: string;
  fellow_code: string;
  scholar_name: string;
  apaar_id: string;
  department: string;
  research_theme: string;
  mentor_name: string;
  stipend_monthly: number;
  hours_logged: number;
  hours_required: number;
  completion_pct: number;
  status: IksInternStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface IksManuscriptArchive {
  id: string;
  college_id?: string;
  archive_code: string;
  manuscript_title: string;
  script_language: string;
  era_century: string;
  subject_discipline: string;
  folio_count: number;
  digitization_dpi: number;
  ocr_transcribed_pct: number;
  access_status: IksArchiveAccessStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IksHeritageCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  course_or_project: string;
  iks_domain: string;
  credits_awarded: number;
  score_pct: number;
  grade: IksCertificateGrade;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: IksCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IksSummaryStats {
  cellCode: string;
  iksTier: IksTier;
  coursesOffered: number;
  enrolledScholarsCount: number;
  manuscriptsDigitizedCount: number;
  totalNepCreditsOffered: number;
  avgOcrTranscribedPct: number;
  certifiedFellowsCount: number;
  naacIksScore: number;
  cell: IksInstitutionalCell;
  courses: IksNepCourse[];
  internships: IksResearchInternship[];
  archives: IksManuscriptArchive[];
  certificates: IksHeritageCertificate[];
}

// ============================================================================
// Phase 70: Smart Campus One Nation One Subscription (ONOS — INFLIBNET) Gateway
// ============================================================================

export type OnosNodeTier =
  | "ONOS Phase-1 Central & Autonomous Tier"
  | "State University INFLIBNET Member"
  | "AICTE Technical Institution Node"
  | "Medical & Life Sciences Consortia Node";

export type OnosNodeStatus =
  | "Active INFLIBNET Verified"
  | "IP Audit Pending"
  | "Renewal Scheduled";

export type OnosDisciplineDomain =
  | "Engineering, Computing & IEEE Standards"
  | "Multidisciplinary STEM & Nature Portfolio"
  | "ScienceDirect Physical & Life Sciences"
  | "Chemical, Materials & Medical Sciences"
  | "Computing Machinery & AI Proceedings"
  | "Humanities, Economics & Social Sciences";

export type OnosPortalStatus =
  | "Live Consortia Access"
  | "Scheduled Maintenance"
  | "Beta Indexing";

export type OnosDesignationRole =
  | "Ph.D. Research Scholar"
  | "Faculty Principal Investigator"
  | "Post-Doctoral Fellow"
  | "M.Tech / PG Researcher"
  | "B.Tech Honours Scholar";

export type OnosAccessStatus =
  | "Active INFED Remote"
  | "Campus IP Only"
  | "Verification Pending";

export type OnosApcDisbursementStatus =
  | "Approved & Paid via ONOS Central Pool"
  | "Under INFLIBNET Audit"
  | "Submitted by Author";

export type OnosCertificateType =
  | "ONOS INFED Remote Research Passport"
  | "Q1 Open-Access APC Grant Citation"
  | "INFLIBNET Top Institutional Contributor Seal"
  | "NAAC Criterion 4.2 E-Consortia Compliance";

export type OnosCertificateStatus = "Issued Active" | "Revoked";

export interface OnosInstitutionalNode {
  id: string;
  college_id?: string;
  node_code: string;
  college_name: string;
  aishe_code: string;
  node_tier: OnosNodeTier;
  inflibnet_ip_ranges: string;
  shibboleth_idp_entity: string;
  nodal_librarian_name: string;
  nodal_librarian_email: string;
  nodal_librarian_phone: string;
  subscribed_publishers_count: number;
  total_journals_indexed: number;
  annual_downloads_count: number;
  apc_grant_sanctioned: number;
  naac_criterion_4_score: number;
  node_status: OnosNodeStatus;
  created_at?: string;
  updated_at?: string;
}

export interface OnosPublisherConsortia {
  id: string;
  college_id?: string;
  publisher_code: string;
  publisher_name: string;
  discipline_domain: OnosDisciplineDomain;
  journals_included_count: number;
  impact_factor_median: number;
  sso_access_method: string;
  full_text_downloads_ytd: number;
  portal_status: OnosPortalStatus;
  created_at?: string;
  updated_at?: string;
}

export interface OnosResearcherEntitlement {
  id: string;
  college_id?: string;
  entitlement_id: string;
  scholar_name: string;
  designation_role: OnosDesignationRole;
  department: string;
  apaar_or_orcid_id: string;
  email: string;
  publishers_activated: number;
  articles_downloaded: number;
  off_campus_remote_enabled: boolean;
  access_status: OnosAccessStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface OnosApcReimbursement {
  id: string;
  college_id?: string;
  apc_claim_code: string;
  paper_title: string;
  author_name: string;
  doi: string;
  journal_name: string;
  publisher_name: string;
  q1_quartile_verified: boolean;
  apc_amount_inr: number;
  disbursement_status: OnosApcDisbursementStatus;
  created_at?: string;
  updated_at?: string;
}

export interface OnosAccessCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  entitlement_id: string;
  holder_name: string;
  apaar_or_orcid_id: string;
  certificate_type: OnosCertificateType;
  downloads_certified: number;
  apc_supported_inr: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: OnosCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface OnosSummaryStats {
  nodeCode: string;
  nodeTier: OnosNodeTier;
  subscribedPublishersCount: number;
  totalJournalsIndexed: number;
  annualDownloadsCount: number;
  apcGrantSanctioned: number;
  apcReimbursedTotal: number;
  activeRemoteResearchersCount: number;
  naacCriterion4Score: number;
  node: OnosInstitutionalNode;
  publishers: OnosPublisherConsortia[];
  researchers: OnosResearcherEntitlement[];
  reimbursements: OnosApcReimbursement[];
  certificates: OnosAccessCertificate[];
}

// ============================================================================
// Phase 71: Smart Campus Ek Bharat Shreshtha Bharat (EBSB) & Yuva Sangam Gateway
// ============================================================================

export type EbsbClubTier =
  | "MoE Yuva Sangam Nodal Partner"
  | "AICTE EBSB Model Club"
  | "State Heritage Exchange Hub";

export type EbsbClubStatus =
  | "Active MoE-EBSB Accredited"
  | "Cohort Selection Open"
  | "Renewal Scheduled";

export type EbsbPillarCategory =
  | "Parampara (Cultural Heritage & Arts)"
  | "Paryatan (Tourism & Historical Immersion)"
  | "Pragati (Development & Tech Showcase)"
  | "Paraspar Sampark (People-to-People Connect)"
  | "Prodyogiki (Bhasha Sangam & Innovation)";

export type EbsbEventStatus = "Completed" | "Ongoing" | "Scheduled";

export type EbsbDelegateRole =
  | "Student Youth Delegate"
  | "Faculty Escort Officer"
  | "EBSB Cultural Ambassador"
  | "Student Nodal Coordinator";

export type EbsbAcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Faculty / Staff";

export type EbsbSelectionStatus =
  | "Immersion Completed"
  | "Selected Final Cohort"
  | "Shortlisted Interview";

export type EbsbCertificateType =
  | "Yuva Sangam National Immersion Citation"
  | "Bhasha Sangam Multilingual Ambassador"
  | "EBSB Best Cultural Contingent Award"
  | "NAAC 3.6 National Integration Seal";

export type EbsbCertificateStatus = "Issued Active" | "Revoked";

export interface EbsbInstitutionalClub {
  id: string;
  college_id?: string;
  club_code: string;
  college_name: string;
  home_state: string;
  paired_state: string;
  paired_nodal_institute: string;
  nodal_coordinator_name: string;
  nodal_coordinator_email: string;
  nodal_coordinator_phone: string;
  club_tier: EbsbClubTier;
  enrolled_delegates_count: number;
  yuva_sangam_delegations_count: number;
  total_cultural_events: number;
  naac_extension_score: number;
  club_status: EbsbClubStatus;
  created_at?: string;
  updated_at?: string;
}

export interface EbsbPairStateEvent {
  id: string;
  college_id?: string;
  event_code: string;
  title: string;
  pillar_category: EbsbPillarCategory;
  paired_state_focus: string;
  event_date: string;
  venue: string;
  participants_count: number;
  language_phrases_taught: number;
  event_status: EbsbEventStatus;
  created_at?: string;
  updated_at?: string;
}

export interface EbsbYuvaSangamDelegate {
  id: string;
  college_id?: string;
  delegate_code: string;
  full_name: string;
  delegate_role: EbsbDelegateRole;
  department: string;
  academic_year: EbsbAcademicYear;
  apaar_id: string;
  host_institution: string;
  immersion_cohort: string;
  days_completed: number;
  paryatan_sites_visited: number;
  selection_status: EbsbSelectionStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface EbsbBhashaTranslation {
  id: string;
  college_id?: string;
  entry_code: string;
  paired_language: string;
  english_phrase: string;
  home_state_script: string;
  paired_state_script: string;
  phonetic_pronunciation: string;
  category_tag: string;
  verified_learners_count: number;
  created_at?: string;
  updated_at?: string;
}

export interface EbsbUnityCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  delegate_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: EbsbCertificateType;
  paired_state: string;
  immersion_hours: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: EbsbCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface EbsbSummaryStats {
  clubCode: string;
  homeState: string;
  pairedState: string;
  enrolledDelegatesCount: number;
  yuvaSangamDelegationsCount: number;
  totalCulturalEvents: number;
  totalParticipantsReached: number;
  bhashaEntriesCount: number;
  immersionCompletedCount: number;
  naacExtensionScore: number;
  club: EbsbInstitutionalClub;
  events: EbsbPairStateEvent[];
  delegates: EbsbYuvaSangamDelegate[];
  bhashaBank: EbsbBhashaTranslation[];
  certificates: EbsbUnityCertificate[];
}

// ============================================================================
// Phase 72: Smart Campus Malaviya Mission Teacher Training (MMTTP) Gateway
// ============================================================================

export type MmttpCenterTier =
  | "UGC-Approved Malaviya Mission TTC"
  | "NEP Orientation & Training Spoke"
  | "AICTE-UGC Faculty Academy Hub";

export type MmttpCenterStatus =
  | "Active UGC-MMTTP Accredited"
  | "Cohort Nominations Open"
  | "Annual UGC Audit Pending";

export type MmttpTrackCategory =
  | "NEP 2020 Orientation & Sensitization"
  | "Guru-Dakshta Faculty Induction (FIP)"
  | "Subject Refresher Course (2-Week)"
  | "Short Term Programme (STP / CALEM)"
  | "Nurturing Future Leadership Program";

export type MmttpProgramStatus = "Admissions Open" | "Ongoing Batch" | "Completed";

export type MmttpCompletionStatus =
  | "CAS Certified"
  | "Assessment Completed"
  | "In Training";

export type MmttpAdoptionStatus =
  | "Deployed in Curriculum"
  | "BoS Approved Pilot"
  | "Peer Review Pending";

export type MmttpCertificateType =
  | "UGC-MMTTP NEP Orientation Certificate"
  | "Guru-Dakshta FIP CAS Promotion Seal"
  | "2-Week Refresher Course Grade-A Citation"
  | "NAAC 6.3 Faculty Empowerment Audit";

export type MmttpCertificateGrade = "Grade A+" | "Grade A" | "Grade B+";

export type MmttpCertificateStatus = "Issued Active" | "Revoked";

export interface MmttpInstitutionalCenter {
  id: string;
  college_id?: string;
  center_code: string;
  college_name: string;
  aishe_code: string;
  center_tier: MmttpCenterTier;
  director_name: string;
  director_email: string;
  director_phone: string;
  total_programs_conducted: number;
  total_faculty_trained: number;
  cas_credit_compliance_rate: number;
  naac_criterion_6_score: number;
  center_status: MmttpCenterStatus;
  created_at?: string;
  updated_at?: string;
}

export interface MmttpNepProgram {
  id: string;
  college_id?: string;
  program_code: string;
  title: string;
  track_category: MmttpTrackCategory;
  theme_pillar: string;
  duration_days: number;
  cas_credits: number;
  start_date: string;
  max_seats: number;
  enrolled_count: number;
  program_status: MmttpProgramStatus;
  created_at?: string;
  updated_at?: string;
}

export interface MmttpFacultyTrainee {
  id: string;
  college_id?: string;
  trainee_code: string;
  faculty_name: string;
  designation: string;
  department: string;
  orcid_or_vidwan_id: string;
  program_code: string;
  program_title: string;
  attendance_pct: number;
  mcq_assessment_score: number;
  capstone_pedagogy_submitted: boolean;
  completion_status: MmttpCompletionStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface MmttpPedagogyProject {
  id: string;
  college_id?: string;
  project_code: string;
  project_title: string;
  faculty_name: string;
  department: string;
  pedagogy_tool: string;
  peer_review_score: number;
  adoption_status: MmttpAdoptionStatus;
  created_at?: string;
  updated_at?: string;
}

export interface MmttpCasCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  trainee_code: string;
  faculty_name: string;
  vidwan_id: string;
  program_title: string;
  certificate_type: MmttpCertificateType;
  grade: MmttpCertificateGrade;
  cas_hours_certified: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: MmttpCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface MmttpSummaryStats {
  centerCode: string;
  centerTier: MmttpCenterTier;
  totalProgramsConducted: number;
  totalFacultyTrained: number;
  casCreditComplianceRate: number;
  avgAssessmentScore: number;
  certifiedFacultyCount: number;
  totalCasHoursCertified: number;
  naacCriterion6Score: number;
  center: MmttpInstitutionalCenter;
  programs: MmttpNepProgram[];
  trainees: MmttpFacultyTrainee[];
  projects: MmttpPedagogyProject[];
  certificates: MmttpCasCertificate[];
}

// ============================================================================
// Phase 73: Smart Campus DigiLocker NAD & Cryptographic Credential Gateway
// ============================================================================

export type NadIssuerTier =
  | "MeitY NeGD Verified NAD Academic Issuer"
  | "Autonomous University DigiLocker Node"
  | "AICTE Technical Credential Authority";

export type NadIssuerStatus =
  | "Active DigiLocker Production Sync"
  | "Merkle Audit Scheduled"
  | "API Key Rotation Required";

export type NadDocTypeCategory =
  | "Degree Certificate (DEGREE)"
  | "Consolidated Marksheet (MARKSHEET)"
  | "Provisional Passing Certificate (PROVISIONAL)"
  | "Diploma / Exit Credential (DIPLOMA)"
  | "Migration & Transfer Certificate (MIGRATION)";

export type NadTemplateStatus =
  | "Production Approved"
  | "Draft Under UAT"
  | "Deprecated";

export type NadCredentialSyncStatus =
  | "Synced to DigiLocker Vault"
  | "Queued for Batch Push"
  | "Revoked / Superseded";

export type NadVerificationChannel =
  | "API Setu / DigiLocker Pull API"
  | "QR Cryptographic Offline Scan"
  | "Foreign University WES / ECE Portal"
  | "UPSC / SSC Statutory Verification";

export type NadVerificationResult =
  | "Authentic Signature Match"
  | "Superseded Version Warning"
  | "Hash Mismatch Blocked";

export type NadAnchorStatus = "Anchored Immutable" | "Auditing";

export interface NadInstitutionalIssuer {
  id: string;
  college_id?: string;
  issuer_id: string;
  college_name: string;
  aishe_code: string;
  issuer_tier: NadIssuerTier;
  nad_nodal_officer_name: string;
  nad_nodal_officer_email: string;
  nad_nodal_officer_phone: string;
  total_awards_pushed: number;
  apaar_linked_students_count: number;
  merkle_batches_anchored: number;
  verifier_api_uptime_pct: number;
  issuer_status: NadIssuerStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NadAwardTemplate {
  id: string;
  college_id?: string;
  schema_code: string;
  award_title: string;
  doc_type_category: NadDocTypeCategory;
  xml_schema_version: string;
  total_issued_count: number;
  digilocker_fetch_enabled: boolean;
  template_status: NadTemplateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NadPushedCredential {
  id: string;
  college_id?: string;
  nad_uri: string;
  student_name: string;
  roll_number: string;
  apaar_id: string;
  program_name: string;
  graduation_year: string;
  cgpa_or_grade: string;
  doc_type: string;
  merkle_batch_id: string;
  sha256_digest: string;
  sync_status: NadCredentialSyncStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NadEmployerVerification {
  id: string;
  college_id?: string;
  audit_code: string;
  verifier_organization: string;
  nad_uri: string;
  student_name: string;
  verification_channel: NadVerificationChannel;
  verified_at: string;
  verification_result: NadVerificationResult;
  created_at?: string;
  updated_at?: string;
}

export interface NadMerkleAnchor {
  id: string;
  college_id?: string;
  anchor_code: string;
  merkle_batch_id: string;
  records_count: number;
  merkle_root_hash: string;
  anchor_network: string;
  sealed_by_officer: string;
  sealed_at: string;
  qr_payload: string;
  status: NadAnchorStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NadSummaryStats {
  issuerId: string;
  issuerTier: NadIssuerTier;
  totalAwardsPushed: number;
  apaarLinkedStudentsCount: number;
  merkleBatchesAnchored: number;
  verifierApiUptimePct: number;
  syncedCredentialsCount: number;
  authenticVerificationsCount: number;
  templatesCount: number;
  issuer: NadInstitutionalIssuer;
  templates: NadAwardTemplate[];
  credentials: NadPushedCredential[];
  verifications: NadEmployerVerification[];
  anchors: NadMerkleAnchor[];
}

// ============================================================================
// Phase 74: Smart Campus INDIAai & PARAM Supercomputing Mission (NSM) Gateway
// ============================================================================

export type IndiaAiNodeTier =
  | "MeitY INDIAai DataLab & NSM PARAM Spoke"
  | "AIRAWAT National AI Compute Node"
  | "YUVAi Institutional Training Hub";

export type IndiaAiNodeStatus =
  | "Active NSM Slurm Connected"
  | "GPU Quota Renewal Due"
  | "Cluster Maintenance";

export type IndiaAiAcceleratorModel =
  | "NVIDIA H100 80GB SXM5"
  | "NVIDIA A100 80GB NVLink"
  | "NVIDIA L40S Inference Node"
  | "C-DAC VEGA / Rudra AI Accelerator";

export type IndiaAiQueueStatus =
  | "Running Training Job"
  | "Quota Active Ready"
  | "Completed Epoch Run";

export type IndiaAiFellowshipTrack =
  | "INDIAai B.Tech Undergraduate Fellow"
  | "INDIAai M.Tech Postgraduate Fellow"
  | "INDIAai Doctoral Ph.D. Fellow"
  | "YUVAi National Youth AI Innovator";

export type IndiaAiFellowStatus =
  | "Active Fellowship"
  | "Model Evaluated"
  | "Graduated Fellow";

export type IndiaAiDatasetSector =
  | "Bhashini Indic NLP & Speech"
  | "Precision Agriculture & Crop Vision"
  | "Public Healthcare & Rural Radiology"
  | "Smart Governance & Legal AI"
  | "Climate Modelling & Monsoon Forecasting";

export type IndiaAiRegistryStatus =
  | "Published on AIKosh"
  | "C-DAC Quality Review"
  | "Draft Dataset";

export type IndiaAiCertificateType =
  | "INDIAai National AI Fellowship Award"
  | "NSM PARAM Supercomputing Compute Seal"
  | "AIKosh Sovereign Dataset Contributor"
  | "MeitY YUVAi Innovation Citation";

export type IndiaAiCertificateStatus = "Issued Active" | "Revoked";

export interface IndiaAiComputeNode {
  id: string;
  college_id?: string;
  node_code: string;
  college_name: string;
  aishe_code: string;
  node_tier: IndiaAiNodeTier;
  linked_supercomputer: string;
  nodal_pi_name: string;
  nodal_pi_email: string;
  nodal_pi_phone: string;
  total_gpu_hours_sanctioned: number;
  gpu_hours_utilized: number;
  aikosh_datasets_published: number;
  fellows_funded_count: number;
  naac_innovation_score: number;
  node_status: IndiaAiNodeStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IndiaAiGpuAllocation {
  id: string;
  college_id?: string;
  allocation_code: string;
  cluster_partition_name: string;
  accelerator_model: IndiaAiAcceleratorModel;
  gpu_count: number;
  vram_gb: number;
  assigned_project: string;
  principal_investigator: string;
  hours_allocated: number;
  hours_used: number;
  queue_status: IndiaAiQueueStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IndiaAiFellowScholar {
  id: string;
  college_id?: string;
  fellow_code: string;
  scholar_name: string;
  fellowship_track: IndiaAiFellowshipTrack;
  department: string;
  apaar_id: string;
  research_problem_statement: string;
  monthly_fellowship_inr: number;
  benchmark_score: number;
  status: IndiaAiFellowStatus;
  dossier_hash: string;
  created_at?: string;
  updated_at?: string;
}

export interface IndiaAiAikoshDataset {
  id: string;
  college_id?: string;
  dataset_code: string;
  title: string;
  domain_sector: IndiaAiDatasetSector;
  indic_languages_supported: string;
  records_count: number;
  license_type: string;
  downloads_count: number;
  registry_status: IndiaAiRegistryStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IndiaAiComputeCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  fellow_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: IndiaAiCertificateType;
  gpu_hours_certified: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: IndiaAiCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IndiaAiSummaryStats {
  nodeCode: string;
  nodeTier: IndiaAiNodeTier;
  totalGpuHoursSanctioned: number;
  gpuHoursUtilized: number;
  gpuUtilizationPct: number;
  totalVramTb: number;
  totalFellowshipOutlayMonthly: number;
  aikoshDatasetsPublished: number;
  fellowsFundedCount: number;
  naacInnovationScore: number;
  node: IndiaAiComputeNode;
  allocations: IndiaAiGpuAllocation[];
  fellows: IndiaAiFellowScholar[];
  datasets: IndiaAiAikoshDataset[];
  certificates: IndiaAiComputeCertificate[];
}

// ============================================================================
// Phase 75: Smart Campus India Semiconductor Mission (ISM) & C2S VLSI Gateway
// ============================================================================

export type IsmLabCategory =
  | "MeitY C2S Category-I Lead Resource Center"
  | "MeitY C2S Category-II Institutional VLSI Lab"
  | "ISM Semiconductor Packaging & ATMP Spoke";

export type IsmLabStatus =
  | "Active ChipIN EDA Connected"
  | "MPW Shuttle Window Open"
  | "PDK License Audit";

export type IsmEdaVendor =
  | "Synopsys Design & Verification Suite"
  | "Cadence Virtuoso & Innovus PDK"
  | "Siemens EDA Calibre & Tessent"
  | "OpenLane / SkyWater Open-Source Flow";

export type IsmLicensePoolStatus =
  | "License Server Online"
  | "Peak Utilization Throttled"
  | "Scheduled Maintenance";

export type IsmFoundryNode =
  | "SCL Mohali 180nm CMOS MPW"
  | "TSMC 65nm / 28nm via Europractice-ISM"
  | "IITB-SCL Mixed-Signal 180nm"
  | "FPGA Prototyping & RISC-V Softcore";

export type IsmTapeoutStage =
  | "RTL Verification & Synthesis"
  | "Place-and-Route & DRC/LVS Clean"
  | "GDSII Submitted to SCL Foundry"
  | "Fabricated Silicon Validated";

export type IsmScholarTrack =
  | "C2S B.Tech VLSI Specialization Track"
  | "C2S M.Tech Microelectronics Fellow"
  | "C2S Ph.D. Semiconductor Research Scholar"
  | "ISM ATMP Packaging & Testing Trainee";

export type IsmScholarStatus =
  | "Active Tape-Out Track"
  | "GDSII Sign-Off Verified"
  | "Graduated C2S Engineer";

export type IsmCertificateType =
  | "MeitY C2S Silicon Tape-Out Citation"
  | "ChipIN EDA Full-Custom IC Design Seal"
  | "RISC-V VEGA / SHAKTI SoC Integrator"
  | "ISM Semiconductor ATMP Proficiency";

export type IsmCertificateStatus = "Issued Active" | "Revoked";

export interface IsmC2sLabProfile {
  id: string;
  college_id?: string;
  lab_code: string;
  college_name: string;
  aishe_code: string;
  lab_category: IsmLabCategory;
  sanctioned_grant_lakh: number;
  mentor_hub_institution: string;
  chief_investigator_name: string;
  chief_investigator_email: string;
  chief_investigator_phone: string;
  eda_seats_total: number;
  eda_seats_active: number;
  asic_tapeouts_submitted: number;
  c2s_scholars_trained: number;
  naac_research_score: number;
  lab_status: IsmLabStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsmEdaLicensePool {
  id: string;
  college_id?: string;
  pool_code: string;
  tool_suite_name: string;
  eda_vendor: IsmEdaVendor;
  seats_licensed: number;
  seats_in_use: number;
  license_server_uri: string;
  target_process_node: string;
  pool_status: IsmLicensePoolStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsmTapeoutProject {
  id: string;
  college_id?: string;
  tapeout_code: string;
  chip_project_title: string;
  architecture_family: string;
  foundry_node: IsmFoundryNode;
  die_area_mm2: number;
  lead_architect: string;
  gdsii_checksum: string;
  tapeout_stage: IsmTapeoutStage;
  created_at?: string;
  updated_at?: string;
}

export interface IsmVlsiScholar {
  id: string;
  college_id?: string;
  scholar_code: string;
  scholar_name: string;
  scholar_track: IsmScholarTrack;
  department: string;
  apaar_id: string;
  specialization_domain: string;
  monthly_stipend_inr: number;
  drc_lvs_clean_score: number;
  status: IsmScholarStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsmSiliconCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: IsmCertificateType;
  foundry_node_certified: string;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: IsmCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsmSummaryStats {
  labCode: string;
  labCategory: IsmLabCategory;
  edaSeatsTotal: number;
  edaSeatsActive: number;
  edaUtilizationPct: number;
  totalSiliconDieAreaMm2: number;
  totalFellowshipMonthlyInr: number;
  tapeoutsReadyCount: number;
  scholarsTrainedCount: number;
  naacResearchScore: number;
  lab: IsmC2sLabProfile;
  edaPools: IsmEdaLicensePool[];
  tapeouts: IsmTapeoutProject[];
  scholars: IsmVlsiScholar[];
  certificates: IsmSiliconCertificate[];
}

// ============================================================================
// Phase 76: Smart Campus National Quantum Mission (NQM) & QSim Gateway
// ============================================================================

export type NqmThematicHub =
  | "T-Hub Quantum Computing & NISQ Simulation"
  | "T-Hub Quantum Communications & QKD Networks"
  | "T-Hub Quantum Sensing & NV-Diamond Metrology"
  | "T-Hub Quantum Materials & Topological Devices";

export type NqmSpokeStatus =
  | "Active QSim & QKD Synchronized"
  | "Cryogenic Calibration Window"
  | "NQM Grant Milestone Audit";

export type NqmSimulatorBackend =
  | "C-DAC QSim MPI Statevector Cluster"
  | "IISc-TIFR Superconducting Transmon 8Q"
  | "Qiskit Aer GPU Tensor-Network Node"
  | "Photonic Boson-Sampling Simulator";

export type NqmCircuitJobStatus =
  | "Queued on QSim Cluster"
  | "Running Entanglement Sweep"
  | "Completed Statevector Run";

export type NqmQkdProtocol =
  | "BB84 Decoy-State Fiber QKD"
  | "E91 Entanglement-Based QKD"
  | "CV-QKD Gaussian Modulated Link"
  | "ISRO-NQM Free-Space Satellite Downlink";

export type NqmLinkStatus =
  | "Entangled Link Locked"
  | "Photon Alignment Calibration"
  | "Maintenance Window";

export type NqmScholarTrack =
  | "NQM Post-Doctoral Quantum Fellow"
  | "NQM Ph.D. Quantum Architecture Scholar"
  | "DST Quantum-Enabled M.Tech Fellow"
  | "UG Quantum Information Research Intern";

export type NqmScholarStatus =
  | "Active NQM Fellow"
  | "Circuit Fidelity Verified"
  | "Graduated NQM Fellow";

export type NqmCertificateType =
  | "DST NQM Quantum Computing Citation"
  | "C-DAC QSim Algorithmic Fidelity Seal"
  | "QKD Optical Security Testbed Credential"
  | "NISQ Error-Mitigation Research Award";

export type NqmCertificateStatus = "Issued Active" | "Revoked";

export interface NqmThematicSpoke {
  id: string;
  college_id?: string;
  spoke_code: string;
  college_name: string;
  aishe_code: string;
  thematic_hub: NqmThematicHub;
  nodal_mentor_hub: string;
  sanctioned_nqm_grant_lakh: number;
  principal_coordinator_name: string;
  principal_coordinator_email: string;
  principal_coordinator_phone: string;
  max_simulated_qubits: number;
  qkd_fiber_span_km: number;
  active_quantum_scholars: number;
  naac_research_score: number;
  spoke_status: NqmSpokeStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NqmQsimCircuitJob {
  id: string;
  college_id?: string;
  circuit_code: string;
  experiment_title: string;
  algorithm_family: string;
  simulator_backend: NqmSimulatorBackend;
  qubit_count: number;
  circuit_depth: number;
  fidelity_pct: number;
  lead_researcher: string;
  job_status: NqmCircuitJobStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NqmQkdTestbedLink {
  id: string;
  college_id?: string;
  link_code: string;
  corridor_name: string;
  qkd_protocol: NqmQkdProtocol;
  optical_distance_km: number;
  secret_key_rate_kbps: number;
  qber_pct: number;
  link_status: NqmLinkStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NqmQuantumScholar {
  id: string;
  college_id?: string;
  scholar_code: string;
  scholar_name: string;
  scholar_track: NqmScholarTrack;
  department: string;
  apaar_id: string;
  research_topic: string;
  monthly_stipend_inr: number;
  benchmark_fidelity_score: number;
  status: NqmScholarStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NqmQuantumCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: NqmCertificateType;
  qubits_certified: number;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: NqmCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface NqmSummaryStats {
  spokeCode: string;
  thematicHub: NqmThematicHub;
  maxSimulatedQubits: number;
  totalLogicalQubitsSimulated: number;
  avgQkdKeyRateKbps: number;
  totalStipendMonthlyInr: number;
  completedSimulationsCount: number;
  activeScholarsCount: number;
  naacResearchScore: number;
  spoke: NqmThematicSpoke;
  circuits: NqmQsimCircuitJob[];
  qkdLinks: NqmQkdTestbedLink[];
  scholars: NqmQuantumScholar[];
  certificates: NqmQuantumCertificate[];
}

// ============================================================================
// Phase 77: Smart Campus ISRO-RESPOND, IN-SPACe CubeSat & NavIC/Bhuvan Gateway
// ============================================================================

export type IsroCellTier =
  | "ISRO Space Technology Incubation Cell (S-TIC)"
  | "ISRO-RESPOND Institutional Nodal Center"
  | "IN-SPACe Academic CubeSat & POEM Spoke";

export type IsroCellStatus =
  | "IN-SPACe Telemetry Online"
  | "Thermovac Readiness Review"
  | "POEM Manifest Integration";

export type IsroOrbitClass =
  | "PSLV POEM Hosted Orbital Payload"
  | "SSLV 3U / 6U Student CubeSat"
  | "IN-SPACe Sub-Orbital Sounding Rocket"
  | "High-Altitude Stratospheric CanSat";

export type IsroMissionGate =
  | "PDR Concept & Link Budget"
  | "CDR & Thermovac Clean"
  | "IN-SPACe Flight Clearance"
  | "POEM / SSLV Orbital Telemetry Active";

export type IsroGeospatialStream =
  | "NavIC L5 / S-Band Dual-Freq GNSS Station"
  | "NRSC Bhuvan LULC & Crop GIS Feed"
  | "MOSDAC Cyclone & Atmospheric Telemetry"
  | "ISRO-Cartosat Campus Digital Elevation Sync";

export type IsroFeedStatus =
  | "NavIC Lock Synchronized"
  | "Ephemeris Calibration"
  | "Ground Antenna Maintenance";

export type IsroScholarTrack =
  | "ISRO-RESPOND Doctoral Fellow"
  | "IN-SPACe CubeSat GNC M.Tech Fellow"
  | "NavIC SDR & RF Payload Researcher"
  | "UG Orbital Systems Student Lead";

export type IsroScholarStatus =
  | "Active SpaceTech Fellow"
  | "Thermovac & CDR Verified"
  | "Flight Heritage Alumni";

export type IsroCertificateType =
  | "IN-SPACe CubeSat Flight Readiness Citation"
  | "ISRO-RESPOND Space Research Investigator Seal"
  | "NavIC Dual-Frequency Receiver Calibration Award"
  | "PSLV POEM Orbital Telemetry Contributor";

export type IsroCertificateStatus = "Issued Active" | "Revoked";

export interface IsroInspaceCell {
  id: string;
  college_id?: string;
  cell_code: string;
  college_name: string;
  aishe_code: string;
  cell_tier: IsroCellTier;
  nodal_isro_center: string;
  inspace_auth_id: string;
  respond_grant_lakh: number;
  principal_investigator_name: string;
  principal_investigator_email: string;
  principal_investigator_phone: string;
  cubesat_missions_active: number;
  navic_stations_online: number;
  spacetech_scholars_count: number;
  naac_research_score: number;
  cell_status: IsroCellStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsroCubesatMission {
  id: string;
  college_id?: string;
  mission_code: string;
  mission_name: string;
  payload_architecture: string;
  orbit_class: IsroOrbitClass;
  dry_mass_kg: number;
  telemetry_band: string;
  lead_engineer: string;
  mission_gate: IsroMissionGate;
  created_at?: string;
  updated_at?: string;
}

export interface IsroNavicBhuvanFeed {
  id: string;
  college_id?: string;
  feed_code: string;
  station_name: string;
  geospatial_stream: IsroGeospatialStream;
  carrier_snr_dbhz: number;
  spatial_resolution_m: number;
  uptime_pct: number;
  feed_status: IsroFeedStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsroSpacetechScholar {
  id: string;
  college_id?: string;
  scholar_code: string;
  scholar_name: string;
  scholar_track: IsroScholarTrack;
  department: string;
  apaar_id: string;
  subsystem_focus: string;
  monthly_stipend_inr: number;
  flight_readiness_score: number;
  status: IsroScholarStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsroFlightCertificate {
  id: string;
  college_id?: string;
  certificate_code: string;
  scholar_code: string;
  recipient_name: string;
  apaar_id: string;
  certificate_type: IsroCertificateType;
  mission_code_certified: string;
  issue_date: string;
  qr_payload: string;
  verification_hash: string;
  status: IsroCertificateStatus;
  created_at?: string;
  updated_at?: string;
}

export interface IsroSummaryStats {
  cellCode: string;
  cellTier: IsroCellTier;
  totalPayloadMassKg: number;
  avgNavicSnrDbhz: number;
  totalStipendMonthlyInr: number;
  flightReadyMissionsCount: number;
  spacetechScholarsCount: number;
  naacResearchScore: number;
  cell: IsroInspaceCell;
  missions: IsroCubesatMission[];
  navicFeeds: IsroNavicBhuvanFeed[];
  scholars: IsroSpacetechScholar[];
  certificates: IsroFlightCertificate[];
}
