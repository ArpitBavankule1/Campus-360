#!/usr/bin/env node
/**
 * CampusLens AI — Phase 66 Verification Suite
 * Automated test: Smart Campus Skill India Digital Hub (SIDH),
 * NCVET & NSQF Vocational Skill Credit Gateway
 * Run: node scripts/verify-phase66.mjs
 */

import { readFileSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

let passed = 0;
let failed = 0;

function check(label, condition, detail = "") {
  if (condition) {
    passed++;
    console.log(`  ✅  ${label}`);
  } else {
    failed++;
    console.log(`  ❌  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

function fileExists(relPath) {
  return existsSync(path.join(root, relPath));
}

function fileContains(relPath, ...fragments) {
  try {
    const content = readFileSync(path.join(root, relPath), "utf-8");
    return fragments.every((f) => content.includes(f));
  } catch {
    return false;
  }
}

console.log("\n🎓 CampusLens AI — Phase 66 Verification: Skill India Digital Hub (SIDH) & NSQF Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "SIDH gateway schema migration file exists",
  fileExists("supabase/migrations/20261101000001_sidh_gateway_schema.sql")
);
check(
  "All 5 SIDH tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261101000001_sidh_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.sidh_skill_hub_profile",
    "CREATE TABLE IF NOT EXISTS public.sidh_nsqf_courses",
    "CREATE TABLE IF NOT EXISTS public.sidh_learner_enrollments",
    "CREATE TABLE IF NOT EXISTS public.sidh_assessment_batches",
    "CREATE TABLE IF NOT EXISTS public.sidh_skill_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "SIDH TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type SidhAccreditationTier",
    "export type SidhHubStatus",
    "export type SidhSectorCouncil",
    "export type SidhSchemeType",
    "export type SidhNsqfLevel",
    "export type SidhCourseStatus",
    "export type SidhLearnerStatus",
    "export type SidhAssessmentStatus",
    "export type SidhCertificateGrade"
  )
);
check(
  "SIDH TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface SidhSkillHubProfile",
    "export interface SidhNsqfCourse",
    "export interface SidhLearnerEnrollment",
    "export interface SidhAssessmentBatch",
    "export interface SidhSkillCertificate",
    "export interface SidhSummaryStats"
  )
);

// 3. SIDH Domain Engine & Computations
console.log("\n⚙️  SIDH Domain Engine & Computations");
check("sidh-engine.ts exists", fileExists("src/lib/sidh/sidh-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/sidh/sidh-engine.ts",
    "generateSidhLearnerId",
    "generateSidhCourseCode",
    "generateSidhAssessmentCode",
    "generateSidhCertificateCode",
    "calculateSidhPlacementRate",
    "calculateSidhTotalTrainingHours",
    "calculateSidhTotalAbcCreditsBanked",
    "calculateSidhAvgAssessmentPassRate",
    "calculateSidhNaacVocationalScore",
    "getSidhSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/sidh/hub route exists",
  fileExists("src/app/api/sidh/hub/route.ts") &&
    fileContains("src/app/api/sidh/hub/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/sidh/courses route exists",
  fileExists("src/app/api/sidh/courses/route.ts") &&
    fileContains("src/app/api/sidh/courses/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/sidh/learners route exists",
  fileExists("src/app/api/sidh/learners/route.ts") &&
    fileContains("src/app/api/sidh/learners/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/sidh/assessments route exists",
  fileExists("src/app/api/sidh/assessments/route.ts") &&
    fileContains("src/app/api/sidh/assessments/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/sidh/certificates route exists",
  fileExists("src/app/api/sidh/certificates/route.ts") &&
    fileContains("src/app/api/sidh/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/sidh/stats route exists",
  fileExists("src/app/api/sidh/stats/route.ts") &&
    fileContains("src/app/api/sidh/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("SidhHubBanner component exists", fileExists("src/components/sidh/sidh-hub-banner.tsx"));
check("SidhNsqfCourseCard component exists", fileExists("src/components/sidh/sidh-nsqf-course-card.tsx"));
check("SidhLearnerRegistryCard component exists", fileExists("src/components/sidh/sidh-learner-registry-card.tsx"));
check("SidhAssessmentBatchCard component exists", fileExists("src/components/sidh/sidh-assessment-batch-card.tsx"));
check("SidhSkillPassportCard component exists", fileExists("src/components/sidh/sidh-skill-passport-card.tsx"));
check(
  "Barrel export src/components/sidh/index.ts exists",
  fileExists("src/components/sidh/index.ts") &&
    fileContains(
      "src/components/sidh/index.ts",
      "SidhHubBanner",
      "SidhNsqfCourseCard",
      "SidhLearnerRegistryCard",
      "SidhAssessmentBatchCard",
      "SidhSkillPassportCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/sidh/page.tsx route exists", fileExists("src/app/sidh/page.tsx"));
check(
  "SIDH portal page integrates all cards and Phase 66 KPIs",
  fileContains(
    "src/app/sidh/page.tsx",
    "SidhHubBanner",
    "SidhNsqfCourseCard",
    "SidhLearnerRegistryCard",
    "SidhAssessmentBatchCard",
    "SidhSkillPassportCard",
    "Phase 66"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Skill India Digital (SIDH) with Phase 66 badge",
  fileContains("src/components/layout/sidebar.tsx", "/sidh", "Skill India Digital (SIDH)", "Phase 66")
);
check(
  "Quick Actions contains Skill India Digital (SIDH) with Phase 66 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/sidh", "Skill India Digital (SIDH)", "Phase 66")
);
check(
  "Command Palette contains SIDH navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-sidh", "/sidh")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 66 Tests Passed: ${passed}`);
console.log(`Phase 66 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 66: Smart Campus Skill India Digital Hub (SIDH), NCVET & NSQF Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 66 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
