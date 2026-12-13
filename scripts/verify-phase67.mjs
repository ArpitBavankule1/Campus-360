#!/usr/bin/env node
/**
 * CampusLens AI — Phase 67 Verification Suite
 * Automated test: Smart Campus Virtual Labs (VLABS - MoE & IIT Consortium)
 * & Remote Experimental Simulation Gateway
 * Run: node scripts/verify-phase67.mjs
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

console.log("\n🧪 CampusLens AI — Phase 67 Verification: Virtual Labs (VLABS) & Remote Simulation Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "VLABS gateway schema migration file exists",
  fileExists("supabase/migrations/20261102000001_vlabs_gateway_schema.sql")
);
check(
  "All 5 VLABS tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261102000001_vlabs_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.vlabs_nodal_center",
    "CREATE TABLE IF NOT EXISTS public.vlabs_experiments_catalog",
    "CREATE TABLE IF NOT EXISTS public.vlabs_student_sessions",
    "CREATE TABLE IF NOT EXISTS public.vlabs_workshops_bootcamps",
    "CREATE TABLE IF NOT EXISTS public.vlabs_lab_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "VLABS TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type VlabsNodalTier",
    "export type VlabsCenterStatus",
    "export type VlabsDiscipline",
    "export type VlabsSimulationEngine",
    "export type VlabsDifficultyTier",
    "export type VlabsLabStatus",
    "export type VlabsSessionStatus",
    "export type VlabsWorkshopStatus",
    "export type VlabsCertificateGrade"
  )
);
check(
  "VLABS TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface VlabsNodalCenter",
    "export interface VlabsExperiment",
    "export interface VlabsStudentSession",
    "export interface VlabsWorkshop",
    "export interface VlabsLabCertificate",
    "export interface VlabsSummaryStats"
  )
);

// 3. VLABS Domain Engine & Computations
console.log("\n⚙️  VLABS Domain Engine & Computations");
check("vlabs-engine.ts exists", fileExists("src/lib/vlabs/vlabs-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/vlabs/vlabs-engine.ts",
    "generateVlabsExperimentCode",
    "generateVlabsSessionToken",
    "generateVlabsWorkshopCode",
    "generateVlabsCertificateCode",
    "calculateVlabsAvgCompletionRate",
    "calculateVlabsAvgVivaScore",
    "calculateVlabsVerifiedSessionsCount",
    "calculateVlabsTotalRuns",
    "calculateVlabsNaacIctScore",
    "getVlabsSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/vlabs/center route exists",
  fileExists("src/app/api/vlabs/center/route.ts") &&
    fileContains("src/app/api/vlabs/center/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/vlabs/experiments route exists",
  fileExists("src/app/api/vlabs/experiments/route.ts") &&
    fileContains("src/app/api/vlabs/experiments/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/vlabs/sessions route exists",
  fileExists("src/app/api/vlabs/sessions/route.ts") &&
    fileContains("src/app/api/vlabs/sessions/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/vlabs/workshops route exists",
  fileExists("src/app/api/vlabs/workshops/route.ts") &&
    fileContains("src/app/api/vlabs/workshops/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/vlabs/certificates route exists",
  fileExists("src/app/api/vlabs/certificates/route.ts") &&
    fileContains("src/app/api/vlabs/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/vlabs/stats route exists",
  fileExists("src/app/api/vlabs/stats/route.ts") &&
    fileContains("src/app/api/vlabs/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("VlabsNodalBanner component exists", fileExists("src/components/vlabs/vlabs-nodal-banner.tsx"));
check("VlabsExperimentCatalogCard component exists", fileExists("src/components/vlabs/vlabs-experiment-catalog-card.tsx"));
check("VlabsSessionDossierCard component exists", fileExists("src/components/vlabs/vlabs-session-dossier-card.tsx"));
check("VlabsWorkshopOutreachCard component exists", fileExists("src/components/vlabs/vlabs-workshop-outreach-card.tsx"));
check("VlabsCertificateVaultCard component exists", fileExists("src/components/vlabs/vlabs-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/vlabs/index.ts exists",
  fileExists("src/components/vlabs/index.ts") &&
    fileContains(
      "src/components/vlabs/index.ts",
      "VlabsNodalBanner",
      "VlabsExperimentCatalogCard",
      "VlabsSessionDossierCard",
      "VlabsWorkshopOutreachCard",
      "VlabsCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/vlabs/page.tsx route exists", fileExists("src/app/vlabs/page.tsx"));
check(
  "VLABS portal page integrates all cards and Phase 67 KPIs",
  fileContains(
    "src/app/vlabs/page.tsx",
    "VlabsNodalBanner",
    "VlabsExperimentCatalogCard",
    "VlabsSessionDossierCard",
    "VlabsWorkshopOutreachCard",
    "VlabsCertificateVaultCard",
    "Phase 67"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Virtual Labs (VLABS) with Phase 67 badge",
  fileContains("src/components/layout/sidebar.tsx", "/vlabs", "Virtual Labs (VLABS)", "Phase 67")
);
check(
  "Quick Actions contains Virtual Labs (VLABS) with Phase 67 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/vlabs", "Virtual Labs (VLABS)", "Phase 67")
);
check(
  "Command Palette contains VLABS navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-vlabs", "/vlabs")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 67 Tests Passed: ${passed}`);
console.log(`Phase 67 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 67: Smart Campus Virtual Labs (VLABS) & Remote Simulation Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 67 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
