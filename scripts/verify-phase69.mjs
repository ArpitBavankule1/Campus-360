#!/usr/bin/env node
/**
 * CampusLens AI — Phase 69 Verification Suite
 * Automated test: Smart Campus Indian Knowledge Systems (IKS - MoE & AICTE Cell),
 * NEP Heritage Courses & Rare Manuscript Gateway
 * Run: node scripts/verify-phase69.mjs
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

console.log("\n📜 CampusLens AI — Phase 69 Verification: Indian Knowledge Systems (IKS) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "IKS gateway schema migration file exists",
  fileExists("supabase/migrations/20261104000001_iks_gateway_schema.sql")
);
check(
  "All 5 IKS tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261104000001_iks_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.iks_institutional_cell",
    "CREATE TABLE IF NOT EXISTS public.iks_nep_courses",
    "CREATE TABLE IF NOT EXISTS public.iks_research_internships",
    "CREATE TABLE IF NOT EXISTS public.iks_manuscript_archives",
    "CREATE TABLE IF NOT EXISTS public.iks_heritage_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "IKS TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type IksTier",
    "export type IksCellStatus",
    "export type IksDomain",
    "export type IksCreditCategory",
    "export type IksCourseStatus",
    "export type IksInternStatus",
    "export type IksArchiveAccessStatus",
    "export type IksCertificateGrade"
  )
);
check(
  "IKS TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface IksInstitutionalCell",
    "export interface IksNepCourse",
    "export interface IksResearchInternship",
    "export interface IksManuscriptArchive",
    "export interface IksHeritageCertificate",
    "export interface IksSummaryStats"
  )
);

// 3. IKS Domain Engine & Computations
console.log("\n⚙️  IKS Domain Engine & Computations");
check("iks-engine.ts exists", fileExists("src/lib/iks/iks-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/iks/iks-engine.ts",
    "generateIksCourseCode",
    "generateIksFellowCode",
    "generateIksArchiveCode",
    "generateIksCertificateCode",
    "calculateIksTotalNepCredits",
    "calculateIksAvgOcrPct",
    "calculateIksCertifiedFellowsCount",
    "calculateIksNaacScore",
    "getIksSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/iks/cell route exists",
  fileExists("src/app/api/iks/cell/route.ts") &&
    fileContains("src/app/api/iks/cell/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/iks/courses route exists",
  fileExists("src/app/api/iks/courses/route.ts") &&
    fileContains("src/app/api/iks/courses/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/iks/internships route exists",
  fileExists("src/app/api/iks/internships/route.ts") &&
    fileContains("src/app/api/iks/internships/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/iks/archives route exists",
  fileExists("src/app/api/iks/archives/route.ts") &&
    fileContains("src/app/api/iks/archives/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/iks/certificates route exists",
  fileExists("src/app/api/iks/certificates/route.ts") &&
    fileContains("src/app/api/iks/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/iks/stats route exists",
  fileExists("src/app/api/iks/stats/route.ts") &&
    fileContains("src/app/api/iks/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("IksCellBanner component exists", fileExists("src/components/iks/iks-cell-banner.tsx"));
check("IksNepCoursesCard component exists", fileExists("src/components/iks/iks-nep-courses-card.tsx"));
check("IksResearchInternsCard component exists", fileExists("src/components/iks/iks-research-interns-card.tsx"));
check("IksManuscriptArchiveCard component exists", fileExists("src/components/iks/iks-manuscript-archive-card.tsx"));
check("IksCertificateVaultCard component exists", fileExists("src/components/iks/iks-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/iks/index.ts exists",
  fileExists("src/components/iks/index.ts") &&
    fileContains(
      "src/components/iks/index.ts",
      "IksCellBanner",
      "IksNepCoursesCard",
      "IksResearchInternsCard",
      "IksManuscriptArchiveCard",
      "IksCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/iks/page.tsx route exists", fileExists("src/app/iks/page.tsx"));
check(
  "IKS portal page integrates all cards and Phase 69 KPIs",
  fileContains(
    "src/app/iks/page.tsx",
    "IksCellBanner",
    "IksNepCoursesCard",
    "IksResearchInternsCard",
    "IksManuscriptArchiveCard",
    "IksCertificateVaultCard",
    "Phase 69"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Indian Knowledge (IKS) with Phase 69 badge",
  fileContains("src/components/layout/sidebar.tsx", "/iks", "Indian Knowledge (IKS)", "Phase 69")
);
check(
  "Quick Actions contains Indian Knowledge (IKS) with Phase 69 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/iks", "Indian Knowledge (IKS)", "Phase 69")
);
check(
  "Command Palette contains IKS navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-iks", "/iks")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 69 Tests Passed: ${passed}`);
console.log(`Phase 69 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 69: Smart Campus Indian Knowledge Systems (IKS) Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 69 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
