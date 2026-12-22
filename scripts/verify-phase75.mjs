#!/usr/bin/env node
/**
 * CampusLens AI — Phase 75 Verification Suite
 * Automated test: Smart Campus India Semiconductor Mission (ISM) &
 * Chips-to-Startup (C2S) Institutional VLSI Design Gateway
 * Run: node scripts/verify-phase75.mjs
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

console.log("\n🔬 CampusLens AI — Phase 75 Verification: ISM & C2S VLSI Design Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "ISM C2S gateway schema migration file exists",
  fileExists("supabase/migrations/20261110000001_ism_c2s_gateway_schema.sql")
);
check(
  "All 5 ISM C2S tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261110000001_ism_c2s_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.ism_c2s_lab_profile",
    "CREATE TABLE IF NOT EXISTS public.ism_eda_license_pools",
    "CREATE TABLE IF NOT EXISTS public.ism_tapeout_projects",
    "CREATE TABLE IF NOT EXISTS public.ism_vlsi_scholars",
    "CREATE TABLE IF NOT EXISTS public.ism_silicon_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "ISM TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type IsmLabCategory",
    "export type IsmLabStatus",
    "export type IsmEdaVendor",
    "export type IsmLicensePoolStatus",
    "export type IsmFoundryNode",
    "export type IsmTapeoutStage",
    "export type IsmScholarTrack",
    "export type IsmScholarStatus",
    "export type IsmCertificateType",
    "export type IsmCertificateStatus"
  )
);
check(
  "ISM TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface IsmC2sLabProfile",
    "export interface IsmEdaLicensePool",
    "export interface IsmTapeoutProject",
    "export interface IsmVlsiScholar",
    "export interface IsmSiliconCertificate",
    "export interface IsmSummaryStats"
  )
);

// 3. ISM Domain Engine & Computations
console.log("\n⚙️  ISM Domain Engine & Computations");
check("ism-engine.ts exists", fileExists("src/lib/ism/ism-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/ism/ism-engine.ts",
    "generateIsmPoolCode",
    "generateIsmTapeoutCode",
    "generateIsmScholarCode",
    "generateIsmCertificateCode",
    "calculateIsmEdaSeatUtilizationPct",
    "calculateIsmTotalSiliconDieAreaMm2",
    "calculateIsmTotalFellowshipMonthly",
    "calculateIsmTapeoutsReadyCount",
    "getIsmSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/ism/lab route exists",
  fileExists("src/app/api/ism/lab/route.ts") &&
    fileContains("src/app/api/ism/lab/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST/PATCH /api/ism/eda-pools route exists",
  fileExists("src/app/api/ism/eda-pools/route.ts") &&
    fileContains("src/app/api/ism/eda-pools/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/ism/tapeouts route exists",
  fileExists("src/app/api/ism/tapeouts/route.ts") &&
    fileContains("src/app/api/ism/tapeouts/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/ism/scholars route exists",
  fileExists("src/app/api/ism/scholars/route.ts") &&
    fileContains("src/app/api/ism/scholars/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/ism/certificates route exists",
  fileExists("src/app/api/ism/certificates/route.ts") &&
    fileContains("src/app/api/ism/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/ism/stats route exists",
  fileExists("src/app/api/ism/stats/route.ts") &&
    fileContains("src/app/api/ism/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("IsmLabBanner component exists", fileExists("src/components/ism/ism-lab-banner.tsx"));
check("IsmEdaPoolsCard component exists", fileExists("src/components/ism/ism-eda-pools-card.tsx"));
check("IsmTapeoutsCard component exists", fileExists("src/components/ism/ism-tapeouts-card.tsx"));
check("IsmScholarsCard component exists", fileExists("src/components/ism/ism-scholars-card.tsx"));
check("IsmCertificateVaultCard component exists", fileExists("src/components/ism/ism-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/ism/index.ts exists",
  fileExists("src/components/ism/index.ts") &&
    fileContains(
      "src/components/ism/index.ts",
      "IsmLabBanner",
      "IsmEdaPoolsCard",
      "IsmTapeoutsCard",
      "IsmScholarsCard",
      "IsmCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/ism/page.tsx route exists", fileExists("src/app/ism/page.tsx"));
check(
  "ISM portal page integrates all cards and Phase 75 KPIs",
  fileContains(
    "src/app/ism/page.tsx",
    "IsmLabBanner",
    "IsmEdaPoolsCard",
    "IsmTapeoutsCard",
    "IsmScholarsCard",
    "IsmCertificateVaultCard",
    "Phase 75"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains ISM & C2S VLSI Hub with Phase 75 badge",
  fileContains("src/components/layout/sidebar.tsx", "/ism", "ISM & C2S VLSI Hub", "Phase 75")
);
check(
  "Quick Actions contains ISM & C2S VLSI Hub with Phase 75 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/ism", "ISM & C2S VLSI Hub", "Phase 75")
);
check(
  "Command Palette contains ISM navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-ism", "/ism")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 75 Tests Passed: ${passed}`);
console.log(`Phase 75 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 75: Smart Campus India Semiconductor Mission & C2S VLSI Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 75 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
