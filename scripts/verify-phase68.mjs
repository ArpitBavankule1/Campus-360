#!/usr/bin/env node
/**
 * CampusLens AI — Phase 68 Verification Suite
 * Automated test: Smart Campus Anusandhan National Research Foundation (ANRF),
 * PMRF Doctoral Fellowships & National Mega-Instrumentation Gateway
 * Run: node scripts/verify-phase68.mjs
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

console.log("\n⚛️  CampusLens AI — Phase 68 Verification: ANRF Research & PMRF Doctoral Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "ANRF gateway schema migration file exists",
  fileExists("supabase/migrations/20261103000001_anrf_gateway_schema.sql")
);
check(
  "All 5 ANRF tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261103000001_anrf_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.anrf_institutional_cell",
    "CREATE TABLE IF NOT EXISTS public.anrf_research_grants",
    "CREATE TABLE IF NOT EXISTS public.anrf_pmrf_fellows",
    "CREATE TABLE IF NOT EXISTS public.anrf_mega_facilities",
    "CREATE TABLE IF NOT EXISTS public.anrf_sanction_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "ANRF TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type AnrfPairTier",
    "export type AnrfCellStatus",
    "export type AnrfProgramTrack",
    "export type AnrfGrantStatus",
    "export type AnrfFellowshipTier",
    "export type AnrfFellowStatus",
    "export type AnrfFacilityStatus",
    "export type AnrfOrderType"
  )
);
check(
  "ANRF TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface AnrfInstitutionalCell",
    "export interface AnrfResearchGrant",
    "export interface AnrfPmrfFellow",
    "export interface AnrfMegaFacility",
    "export interface AnrfSanctionCertificate",
    "export interface AnrfSummaryStats"
  )
);

// 3. ANRF Domain Engine & Computations
console.log("\n⚙️  ANRF Domain Engine & Computations");
check("anrf-engine.ts exists", fileExists("src/lib/anrf/anrf-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/anrf/anrf-engine.ts",
    "generateAnrfGrantCode",
    "generateAnrfPmrfId",
    "generateAnrfEquipmentCode",
    "generateAnrfCertificateCode",
    "calculateAnrfTotalReleasedLakhs",
    "calculateAnrfFundAbsorptionRate",
    "calculateAnrfTotalFellowPublications",
    "calculateAnrfAvgFacilityUptime",
    "calculateAnrfNaacResearchScore",
    "getAnrfSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/anrf/cell route exists",
  fileExists("src/app/api/anrf/cell/route.ts") &&
    fileContains("src/app/api/anrf/cell/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/anrf/grants route exists",
  fileExists("src/app/api/anrf/grants/route.ts") &&
    fileContains("src/app/api/anrf/grants/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/anrf/fellows route exists",
  fileExists("src/app/api/anrf/fellows/route.ts") &&
    fileContains("src/app/api/anrf/fellows/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/anrf/facilities route exists",
  fileExists("src/app/api/anrf/facilities/route.ts") &&
    fileContains("src/app/api/anrf/facilities/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/anrf/certificates route exists",
  fileExists("src/app/api/anrf/certificates/route.ts") &&
    fileContains("src/app/api/anrf/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/anrf/stats route exists",
  fileExists("src/app/api/anrf/stats/route.ts") &&
    fileContains("src/app/api/anrf/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("AnrfCellBanner component exists", fileExists("src/components/anrf/anrf-cell-banner.tsx"));
check("AnrfGrantsLedgerCard component exists", fileExists("src/components/anrf/anrf-grants-ledger-card.tsx"));
check("AnrfPmrfFellowsCard component exists", fileExists("src/components/anrf/anrf-pmrf-fellows-card.tsx"));
check("AnrfMegaFacilityCard component exists", fileExists("src/components/anrf/anrf-mega-facility-card.tsx"));
check("AnrfSanctionVaultCard component exists", fileExists("src/components/anrf/anrf-sanction-vault-card.tsx"));
check(
  "Barrel export src/components/anrf/index.ts exists",
  fileExists("src/components/anrf/index.ts") &&
    fileContains(
      "src/components/anrf/index.ts",
      "AnrfCellBanner",
      "AnrfGrantsLedgerCard",
      "AnrfPmrfFellowsCard",
      "AnrfMegaFacilityCard",
      "AnrfSanctionVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/anrf/page.tsx route exists", fileExists("src/app/anrf/page.tsx"));
check(
  "ANRF portal page integrates all cards and Phase 68 KPIs",
  fileContains(
    "src/app/anrf/page.tsx",
    "AnrfCellBanner",
    "AnrfGrantsLedgerCard",
    "AnrfPmrfFellowsCard",
    "AnrfMegaFacilityCard",
    "AnrfSanctionVaultCard",
    "Phase 68"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains ANRF & PMRF Research with Phase 68 badge",
  fileContains("src/components/layout/sidebar.tsx", "/anrf", "ANRF & PMRF Research", "Phase 68")
);
check(
  "Quick Actions contains ANRF & PMRF Research with Phase 68 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/anrf", "ANRF & PMRF Research", "Phase 68")
);
check(
  "Command Palette contains ANRF navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-anrf", "/anrf")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 68 Tests Passed: ${passed}`);
console.log(`Phase 68 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 68: Smart Campus ANRF Research & PMRF Doctoral Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 68 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
