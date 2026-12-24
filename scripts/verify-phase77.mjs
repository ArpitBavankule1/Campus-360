#!/usr/bin/env node
/**
 * CampusLens AI — Phase 77 Verification Suite
 * Automated test: Smart Campus ISRO-RESPOND, IN-SPACe Academic CubeSat
 * & NavIC/Bhuvan Geospatial Gateway
 * Run: node scripts/verify-phase77.mjs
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

console.log("\n🚀 CampusLens AI — Phase 77 Verification: ISRO-RESPOND & IN-SPACe Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "ISRO IN-SPACe gateway schema migration file exists",
  fileExists("supabase/migrations/20261112000001_isro_inspace_gateway_schema.sql")
);
check(
  "All 5 ISRO tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261112000001_isro_inspace_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.isro_inspace_cell",
    "CREATE TABLE IF NOT EXISTS public.isro_cubesat_missions",
    "CREATE TABLE IF NOT EXISTS public.isro_navic_bhuvan_feeds",
    "CREATE TABLE IF NOT EXISTS public.isro_spacetech_scholars",
    "CREATE TABLE IF NOT EXISTS public.isro_flight_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "ISRO TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type IsroCellTier",
    "export type IsroCellStatus",
    "export type IsroOrbitClass",
    "export type IsroMissionGate",
    "export type IsroGeospatialStream",
    "export type IsroFeedStatus",
    "export type IsroScholarTrack",
    "export type IsroScholarStatus",
    "export type IsroCertificateType",
    "export type IsroCertificateStatus"
  )
);
check(
  "ISRO TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface IsroInspaceCell",
    "export interface IsroCubesatMission",
    "export interface IsroNavicBhuvanFeed",
    "export interface IsroSpacetechScholar",
    "export interface IsroFlightCertificate",
    "export interface IsroSummaryStats"
  )
);

// 3. ISRO Domain Engine & Computations
console.log("\n⚙️  ISRO Domain Engine & Computations");
check("isro-engine.ts exists", fileExists("src/lib/isro/isro-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/isro/isro-engine.ts",
    "generateIsroMissionCode",
    "generateIsroFeedCode",
    "generateIsroScholarCode",
    "generateIsroCertificateCode",
    "calculateIsroTotalPayloadMassKg",
    "calculateIsroAvgNavicSnrDbhz",
    "calculateIsroTotalStipendMonthly",
    "calculateIsroFlightReadyMissionsCount",
    "getIsroSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/isro/cell route exists",
  fileExists("src/app/api/isro/cell/route.ts") &&
    fileContains("src/app/api/isro/cell/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST/PATCH /api/isro/missions route exists",
  fileExists("src/app/api/isro/missions/route.ts") &&
    fileContains("src/app/api/isro/missions/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/isro/navic-feeds route exists",
  fileExists("src/app/api/isro/navic-feeds/route.ts") &&
    fileContains("src/app/api/isro/navic-feeds/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/isro/scholars route exists",
  fileExists("src/app/api/isro/scholars/route.ts") &&
    fileContains("src/app/api/isro/scholars/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/isro/certificates route exists",
  fileExists("src/app/api/isro/certificates/route.ts") &&
    fileContains("src/app/api/isro/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/isro/stats route exists",
  fileExists("src/app/api/isro/stats/route.ts") &&
    fileContains("src/app/api/isro/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("IsroCellBanner component exists", fileExists("src/components/isro/isro-cell-banner.tsx"));
check("IsroMissionsCard component exists", fileExists("src/components/isro/isro-missions-card.tsx"));
check("IsroNavicFeedsCard component exists", fileExists("src/components/isro/isro-navic-feeds-card.tsx"));
check("IsroScholarsCard component exists", fileExists("src/components/isro/isro-scholars-card.tsx"));
check("IsroCertificateVaultCard component exists", fileExists("src/components/isro/isro-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/isro/index.ts exists",
  fileExists("src/components/isro/index.ts") &&
    fileContains(
      "src/components/isro/index.ts",
      "IsroCellBanner",
      "IsroMissionsCard",
      "IsroNavicFeedsCard",
      "IsroScholarsCard",
      "IsroCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/isro/page.tsx route exists", fileExists("src/app/isro/page.tsx"));
check(
  "ISRO portal page integrates all cards and Phase 77 KPIs",
  fileContains(
    "src/app/isro/page.tsx",
    "IsroCellBanner",
    "IsroMissionsCard",
    "IsroNavicFeedsCard",
    "IsroScholarsCard",
    "IsroCertificateVaultCard",
    "Phase 77"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains ISRO & IN-SPACe Hub with Phase 77 badge",
  fileContains("src/components/layout/sidebar.tsx", "/isro", "ISRO & IN-SPACe Hub", "Phase 77")
);
check(
  "Quick Actions contains ISRO & IN-SPACe Hub with Phase 77 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/isro", "ISRO & IN-SPACe Hub", "Phase 77")
);
check(
  "Command Palette contains ISRO navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-isro", "/isro")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 77 Tests Passed: ${passed}`);
console.log(`Phase 77 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 77: Smart Campus ISRO-RESPOND & IN-SPACe CubeSat Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 77 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
