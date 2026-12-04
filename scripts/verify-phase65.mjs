#!/usr/bin/env node
/**
 * CampusLens AI — Phase 65 Verification Suite
 * Automated test: Smart Campus National Cadet Corps (NCC),
 * Defence Youth Wing & Institutional Battalion Gateway
 * Run: node scripts/verify-phase65.mjs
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

console.log("\n🎖️ CampusLens AI — Phase 65 Verification: National Cadet Corps (NCC) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NCC gateway schema migration file exists",
  fileExists("supabase/migrations/20261030000001_ncc_gateway_schema.sql")
);
check(
  "All 5 NCC tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261030000001_ncc_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.ncc_battalion_unit",
    "CREATE TABLE IF NOT EXISTS public.ncc_cadet_enrollments",
    "CREATE TABLE IF NOT EXISTS public.ncc_parades_training",
    "CREATE TABLE IF NOT EXISTS public.ncc_national_camps",
    "CREATE TABLE IF NOT EXISTS public.ncc_certificate_examinations",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NCC TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type NccWingType",
    "export type NccUnitStatus",
    "export type NccCadetDivision",
    "export type NccCadetRank",
    "export type NccTrainingCategory",
    "export type NccCampType",
    "export type NccCertificateType",
    "export type NccCertificateGrade"
  )
);
check(
  "NCC TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface NccBattalionUnit",
    "export interface NccCadetEnrollment",
    "export interface NccParadeTraining",
    "export interface NccNationalCamp",
    "export interface NccCertificateExamination",
    "export interface NccSummaryStats"
  )
);

// 3. NCC Domain Engine & Computations
console.log("\n⚙️  NCC Domain Engine & Computations");
check("ncc-engine.ts exists", fileExists("src/lib/ncc/ncc-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/ncc/ncc-engine.ts",
    "generateNccRegimentalNumber",
    "generateNccParadeCode",
    "generateNccCampCode",
    "generateNccCertificateCode",
    "calculateNccParadeAttendanceRate",
    "calculateNccBCertEligibleCount",
    "calculateNccCCertEligibleCount",
    "calculateNccTotalDrillHours",
    "calculateNccNaacExtensionScore",
    "getNccSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/ncc/unit route exists",
  fileExists("src/app/api/ncc/unit/route.ts") &&
    fileContains("src/app/api/ncc/unit/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST/PATCH /api/ncc/cadets route exists",
  fileExists("src/app/api/ncc/cadets/route.ts") &&
    fileContains("src/app/api/ncc/cadets/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/ncc/parades route exists",
  fileExists("src/app/api/ncc/parades/route.ts") &&
    fileContains("src/app/api/ncc/parades/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/ncc/camps route exists",
  fileExists("src/app/api/ncc/camps/route.ts") &&
    fileContains("src/app/api/ncc/camps/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/ncc/certificates route exists",
  fileExists("src/app/api/ncc/certificates/route.ts") &&
    fileContains("src/app/api/ncc/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/ncc/stats route exists",
  fileExists("src/app/api/ncc/stats/route.ts") &&
    fileContains("src/app/api/ncc/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("NccUnitBanner component exists", fileExists("src/components/ncc/ncc-unit-banner.tsx"));
check("NccCadetRosterCard component exists", fileExists("src/components/ncc/ncc-cadet-roster-card.tsx"));
check("NccParadeTrainingCard component exists", fileExists("src/components/ncc/ncc-parade-training-card.tsx"));
check("NccNationalCampCard component exists", fileExists("src/components/ncc/ncc-national-camp-card.tsx"));
check("NccCertificateExamCard component exists", fileExists("src/components/ncc/ncc-certificate-exam-card.tsx"));
check(
  "Barrel export src/components/ncc/index.ts exists",
  fileExists("src/components/ncc/index.ts") &&
    fileContains(
      "src/components/ncc/index.ts",
      "NccUnitBanner",
      "NccCadetRosterCard",
      "NccParadeTrainingCard",
      "NccNationalCampCard",
      "NccCertificateExamCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/ncc/page.tsx route exists", fileExists("src/app/ncc/page.tsx"));
check(
  "NCC portal page integrates all cards and Phase 65 KPIs",
  fileContains(
    "src/app/ncc/page.tsx",
    "NccUnitBanner",
    "NccCadetRosterCard",
    "NccParadeTrainingCard",
    "NccNationalCampCard",
    "NccCertificateExamCard",
    "Phase 65"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains National Cadet Corps with Phase 65 badge",
  fileContains("src/components/layout/sidebar.tsx", "/ncc", "National Cadet Corps (NCC)", "Phase 65")
);
check(
  "Quick Actions contains National Cadet Corps with Phase 65 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/ncc", "National Cadet Corps (NCC)", "Phase 65")
);
check(
  "Command Palette contains NCC navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-ncc", "/ncc")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 65 Tests Passed: ${passed}`);
console.log(`Phase 65 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 65: Smart Campus National Cadet Corps (NCC) & Defence Youth Wing Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 65 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
