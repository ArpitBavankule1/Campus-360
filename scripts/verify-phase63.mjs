#!/usr/bin/env node
/**
 * CampusLens AI — Phase 63 Verification Suite
 * Automated test: Smart Campus National Service Scheme (NSS)
 * & Youth Social Action Gateway
 * Run: node scripts/verify-phase63.mjs
 */

import { readFileSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

let passed = 0;
let failed = 0;
const results = [];

function check(label, condition, detail = "") {
  if (condition) {
    passed++;
    results.push({ label, ok: true });
    console.log(`  ✅  ${label}`);
  } else {
    failed++;
    results.push({ label, ok: false, detail });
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

console.log("\n🤝 CampusLens AI — Phase 63 Verification: National Service Scheme (NSS) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NSS gateway schema migration file exists",
  fileExists("supabase/migrations/20261028000001_nss_gateway_schema.sql")
);
check(
  "nss_institutional_unit, nss_volunteer_enrollments, nss_regular_activities, nss_special_camps, nss_certificate_issuances defined with RLS",
  fileContains(
    "supabase/migrations/20261028000001_nss_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.nss_institutional_unit",
    "CREATE TABLE IF NOT EXISTS public.nss_volunteer_enrollments",
    "CREATE TABLE IF NOT EXISTS public.nss_regular_activities",
    "CREATE TABLE IF NOT EXISTS public.nss_special_camps",
    "CREATE TABLE IF NOT EXISTS public.nss_certificate_issuances",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NssUnitTier, NssRegistrationStatus, NssAcademicYear, NssVolunteerStatus, NssActivityCategory, NssCertificateType, NssCertificateStatus, NssCampStatus exported",
  fileContains(
    "src/types/index.ts",
    "export type NssUnitTier",
    "export type NssRegistrationStatus",
    "export type NssAcademicYear",
    "export type NssVolunteerStatus",
    "export type NssActivityCategory",
    "export type NssCertificateType",
    "export type NssCertificateStatus",
    "export type NssCampStatus"
  )
);
check(
  "NssInstitutionalUnit, NssVolunteerEnrollment, NssRegularActivity, NssSpecialCamp, NssCertificateIssuance, NssSummaryStats exported",
  fileContains(
    "src/types/index.ts",
    "export interface NssInstitutionalUnit",
    "export interface NssVolunteerEnrollment",
    "export interface NssRegularActivity",
    "export interface NssSpecialCamp",
    "export interface NssCertificateIssuance",
    "export interface NssSummaryStats"
  )
);

// 3. NSS Domain Engine & Computations
console.log("\n⚙️  NSS Domain Engine & Computations");
check("nss-engine.ts exists", fileExists("src/lib/nss/nss-engine.ts"));
check(
  "Token generators and store operations implemented",
  fileContains(
    "src/lib/nss/nss-engine.ts",
    "generateNssVolunteerCode",
    "generateNssActivityCode",
    "generateNssCampCode",
    "generateNssCertificateCode",
    "calculateNssTotalServiceHours",
    "calculateNssBloodUnitsCollected",
    "calculateNssTreesPlanted",
    "calculateNssSpecialCampCompletionRate",
    "calculateNssNaacExtensionScore",
    "getNssSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH /api/nss/unit route exists",
  fileExists("src/app/api/nss/unit/route.ts") &&
    fileContains("src/app/api/nss/unit/route.ts", "export async function GET", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/nss/volunteers route exists",
  fileExists("src/app/api/nss/volunteers/route.ts") &&
    fileContains("src/app/api/nss/volunteers/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/nss/activities route exists",
  fileExists("src/app/api/nss/activities/route.ts") &&
    fileContains("src/app/api/nss/activities/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/nss/camps route exists",
  fileExists("src/app/api/nss/camps/route.ts") &&
    fileContains("src/app/api/nss/camps/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/nss/certificates route exists",
  fileExists("src/app/api/nss/certificates/route.ts") &&
    fileContains("src/app/api/nss/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/nss/stats route exists",
  fileExists("src/app/api/nss/stats/route.ts") &&
    fileContains("src/app/api/nss/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("NssUnitBanner component exists", fileExists("src/components/nss/nss-unit-banner.tsx"));
check("NssVolunteerDirectoryCard component exists", fileExists("src/components/nss/nss-volunteer-directory-card.tsx"));
check("NssActivityLogCard component exists", fileExists("src/components/nss/nss-activity-log-card.tsx"));
check("NssSpecialCampCard component exists", fileExists("src/components/nss/nss-special-camp-card.tsx"));
check("NssCertificateCard component exists", fileExists("src/components/nss/nss-certificate-card.tsx"));
check(
  "Barrel export src/components/nss/index.ts exists",
  fileExists("src/components/nss/index.ts") &&
    fileContains(
      "src/components/nss/index.ts",
      "NssUnitBanner",
      "NssVolunteerDirectoryCard",
      "NssActivityLogCard",
      "NssSpecialCampCard",
      "NssCertificateCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/nss/page.tsx route exists", fileExists("src/app/nss/page.tsx"));
check(
  "NSS portal page contains all tabs and KPIs",
  fileContains(
    "src/app/nss/page.tsx",
    "NssUnitBanner",
    "NssVolunteerDirectoryCard",
    "NssActivityLogCard",
    "NssSpecialCampCard",
    "NssCertificateCard",
    "Phase 63"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains National Service Scheme with Phase 63 badge",
  fileContains("src/components/layout/sidebar.tsx", "/nss", "National Service Scheme (NSS)", "Phase 63")
);
check(
  "Quick Actions contains National Service Scheme with Phase 63 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/nss", "National Service Scheme (NSS)", "Phase 63")
);
check(
  "Command Palette contains NSS navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-nss", "/nss")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 63 Tests Passed: ${passed}`);
console.log(`Phase 63 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 63: Smart Campus National Service Scheme (NSS) & Youth Social Action Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 63 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
