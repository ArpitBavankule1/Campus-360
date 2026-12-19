#!/usr/bin/env node
/**
 * CampusLens AI — Phase 72 Verification Suite
 * Automated test: Smart Campus Malaviya Mission Teacher Training Programme (MMTTP),
 * UGC NEP Pedagogy & CAS Faculty Development Gateway
 * Run: node scripts/verify-phase72.mjs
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

console.log("\n🧑‍🏫 CampusLens AI — Phase 72 Verification: Malaviya Mission Teacher Training (MMTTP) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "MMTTP gateway schema migration file exists",
  fileExists("supabase/migrations/20261107000001_mmttp_gateway_schema.sql")
);
check(
  "All 5 MMTTP tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261107000001_mmttp_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.mmttp_institutional_center",
    "CREATE TABLE IF NOT EXISTS public.mmttp_nep_programs",
    "CREATE TABLE IF NOT EXISTS public.mmttp_faculty_trainees",
    "CREATE TABLE IF NOT EXISTS public.mmttp_pedagogy_projects",
    "CREATE TABLE IF NOT EXISTS public.mmttp_cas_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "MMTTP TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type MmttpCenterTier",
    "export type MmttpCenterStatus",
    "export type MmttpTrackCategory",
    "export type MmttpProgramStatus",
    "export type MmttpCompletionStatus",
    "export type MmttpAdoptionStatus",
    "export type MmttpCertificateType",
    "export type MmttpCertificateGrade"
  )
);
check(
  "MMTTP TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface MmttpInstitutionalCenter",
    "export interface MmttpNepProgram",
    "export interface MmttpFacultyTrainee",
    "export interface MmttpPedagogyProject",
    "export interface MmttpCasCertificate",
    "export interface MmttpSummaryStats"
  )
);

// 3. MMTTP Domain Engine & Computations
console.log("\n⚙️  MMTTP Domain Engine & Computations");
check("mmttp-engine.ts exists", fileExists("src/lib/mmttp/mmttp-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/mmttp/mmttp-engine.ts",
    "generateMmttpProgramCode",
    "generateMmttpTraineeCode",
    "generateMmttpProjectCode",
    "generateMmttpCertificateCode",
    "calculateMmttpAvgAssessmentScore",
    "calculateMmttpCertifiedFacultyCount",
    "calculateMmttpTotalCasHours",
    "calculateMmttpNaacCriterion6Score",
    "getMmttpSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/mmttp/center route exists",
  fileExists("src/app/api/mmttp/center/route.ts") &&
    fileContains("src/app/api/mmttp/center/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/mmttp/programs route exists",
  fileExists("src/app/api/mmttp/programs/route.ts") &&
    fileContains("src/app/api/mmttp/programs/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/mmttp/trainees route exists",
  fileExists("src/app/api/mmttp/trainees/route.ts") &&
    fileContains("src/app/api/mmttp/trainees/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/mmttp/projects route exists",
  fileExists("src/app/api/mmttp/projects/route.ts") &&
    fileContains("src/app/api/mmttp/projects/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/mmttp/certificates route exists",
  fileExists("src/app/api/mmttp/certificates/route.ts") &&
    fileContains("src/app/api/mmttp/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/mmttp/stats route exists",
  fileExists("src/app/api/mmttp/stats/route.ts") &&
    fileContains("src/app/api/mmttp/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("MmttpCenterBanner component exists", fileExists("src/components/mmttp/mmttp-center-banner.tsx"));
check("MmttpProgramsCatalogCard component exists", fileExists("src/components/mmttp/mmttp-programs-catalog-card.tsx"));
check("MmttpFacultyTraineesCard component exists", fileExists("src/components/mmttp/mmttp-faculty-trainees-card.tsx"));
check("MmttpPedagogyProjectsCard component exists", fileExists("src/components/mmttp/mmttp-pedagogy-projects-card.tsx"));
check("MmttpCasCertificateCard component exists", fileExists("src/components/mmttp/mmttp-cas-certificate-card.tsx"));
check(
  "Barrel export src/components/mmttp/index.ts exists",
  fileExists("src/components/mmttp/index.ts") &&
    fileContains(
      "src/components/mmttp/index.ts",
      "MmttpCenterBanner",
      "MmttpProgramsCatalogCard",
      "MmttpFacultyTraineesCard",
      "MmttpPedagogyProjectsCard",
      "MmttpCasCertificateCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/mmttp/page.tsx route exists", fileExists("src/app/mmttp/page.tsx"));
check(
  "MMTTP portal page integrates all cards and Phase 72 KPIs",
  fileContains(
    "src/app/mmttp/page.tsx",
    "MmttpCenterBanner",
    "MmttpProgramsCatalogCard",
    "MmttpFacultyTraineesCard",
    "MmttpPedagogyProjectsCard",
    "MmttpCasCertificateCard",
    "Phase 72"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Malaviya Mission with Phase 72 badge",
  fileContains("src/components/layout/sidebar.tsx", "/mmttp", "Malaviya Mission (MMTTP)", "Phase 72")
);
check(
  "Quick Actions contains Malaviya Mission with Phase 72 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/mmttp", "Malaviya Mission (MMTTP)", "Phase 72")
);
check(
  "Command Palette contains MMTTP navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-mmttp", "/mmttp")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 72 Tests Passed: ${passed}`);
console.log(`Phase 72 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 72: Smart Campus Malaviya Mission Teacher Training (MMTTP) Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 72 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
