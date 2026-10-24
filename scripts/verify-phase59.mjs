#!/usr/bin/env node
/**
 * CampusLens AI — Phase 59 Verification Suite
 * Automated test: Smart Campus Unnat Bharat Abhiyan (UBA) & Gram Panchayat
 * Rural Development Gateway
 * Run: node scripts/verify-phase59.mjs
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

console.log("\n🌾 CampusLens AI — Phase 59 Verification: Unnat Bharat Abhiyan (UBA) Rural Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "UBA gateway schema migration file exists",
  fileExists("supabase/migrations/20261024000001_uba_gateway_schema.sql")
);
check(
  "uba_institutional_profiles, uba_adopted_villages, uba_household_surveys, uba_technology_projects, uba_grant_allocations defined with RLS",
  fileContains(
    "supabase/migrations/20261024000001_uba_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.uba_institutional_profiles",
    "CREATE TABLE IF NOT EXISTS public.uba_adopted_villages",
    "CREATE TABLE IF NOT EXISTS public.uba_household_surveys",
    "CREATE TABLE IF NOT EXISTS public.uba_technology_projects",
    "CREATE TABLE IF NOT EXISTS public.uba_grant_allocations",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "UbaClusterStatus, UbaSurveyStatus, UbaVdpStatus, UbaSegTheme, UbaToiletStatus, UbaEnergySource, UbaProjectStage, UbaImplementationStatus, UbaGrantScheme, UbaUcStatus exported",
  fileContains(
    "src/types/index.ts",
    "export type UbaClusterStatus",
    "export type UbaSurveyStatus",
    "export type UbaVdpStatus",
    "export type UbaSegTheme",
    "export type UbaToiletStatus",
    "export type UbaEnergySource",
    "export type UbaProjectStage",
    "export type UbaImplementationStatus",
    "export type UbaGrantScheme",
    "export type UbaUcStatus"
  )
);
check(
  "UbaInstitutionalProfile, UbaAdoptedVillage, UbaHouseholdSurvey, UbaTechnologyProject, UbaGrantAllocation, UbaSummaryStats exported",
  fileContains(
    "src/types/index.ts",
    "export interface UbaInstitutionalProfile",
    "export interface UbaAdoptedVillage",
    "export interface UbaHouseholdSurvey",
    "export interface UbaTechnologyProject",
    "export interface UbaGrantAllocation",
    "export interface UbaSummaryStats"
  )
);

// 3. UBA Domain Engine & Computations
console.log("\n⚙️  UBA Domain Engine & Computations");
check("uba-engine.ts exists", fileExists("src/lib/uba/uba-engine.ts"));
check(
  "Token generators and store operations implemented",
  fileContains(
    "src/lib/uba/uba-engine.ts",
    "generateUbaVillageCode",
    "generateUbaSurveyCode",
    "generateUbaProjectCode",
    "generateUbaGrantCode",
    "generateUbaSecurityHash",
    "getUbaProfile",
    "getUbaVillages",
    "getUbaSurveys",
    "getUbaProjects",
    "getUbaGrants",
    "getUbaSummaryStats",
    "calculateSurveyCompletionRate",
    "calculateGrantUtilizationRate",
    "calculateRuralBeneficiariesTotal",
    "calculateActiveDeploymentsCount"
  )
);

// 4. API Endpoints
console.log("\n🔌 API Endpoints");
check(
  "GET/PATCH /api/uba/profile route exists",
  fileExists("src/app/api/uba/profile/route.ts") &&
    fileContains("src/app/api/uba/profile/route.ts", "GET", "PATCH")
);
check(
  "GET/POST/PATCH /api/uba/villages route exists",
  fileExists("src/app/api/uba/villages/route.ts") &&
    fileContains("src/app/api/uba/villages/route.ts", "GET", "POST", "PATCH")
);
check(
  "GET/POST /api/uba/surveys route exists",
  fileExists("src/app/api/uba/surveys/route.ts") &&
    fileContains("src/app/api/uba/surveys/route.ts", "GET", "POST")
);
check(
  "GET/POST/PATCH /api/uba/projects route exists",
  fileExists("src/app/api/uba/projects/route.ts") &&
    fileContains("src/app/api/uba/projects/route.ts", "GET", "POST", "PATCH")
);
check(
  "GET/POST /api/uba/grants route exists",
  fileExists("src/app/api/uba/grants/route.ts") &&
    fileContains("src/app/api/uba/grants/route.ts", "GET", "POST")
);
check(
  "GET /api/uba/stats route exists",
  fileExists("src/app/api/uba/stats/route.ts") &&
    fileContains("src/app/api/uba/stats/route.ts", "GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check(
  "UbaProfileBanner component exists",
  fileExists("src/components/uba/uba-profile-banner.tsx")
);
check(
  "AdoptedVillageCard component exists",
  fileExists("src/components/uba/adopted-village-card.tsx")
);
check(
  "HouseholdSurveyCard component exists",
  fileExists("src/components/uba/household-survey-card.tsx")
);
check(
  "TechnologyProjectCard component exists",
  fileExists("src/components/uba/technology-project-card.tsx")
);
check(
  "GrantAllocationCard component exists",
  fileExists("src/components/uba/grant-allocation-card.tsx")
);
check(
  "Barrel export src/components/uba/index.ts exists",
  fileExists("src/components/uba/index.ts") &&
    fileContains(
      "src/components/uba/index.ts",
      "uba-profile-banner",
      "adopted-village-card",
      "household-survey-card",
      "technology-project-card",
      "grant-allocation-card"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/uba/page.tsx route exists", fileExists("src/app/uba/page.tsx"));
check(
  "UBA portal page contains all tabs and KPIs",
  fileContains(
    "src/app/uba/page.tsx",
    "Phase 59: Ministry of Education Unnat Bharat Abhiyan",
    "Smart Campus Unnat Bharat Abhiyan (UBA) & Village Development Gateway",
    "UbaProfileBanner",
    "AdoptedVillageCard",
    "HouseholdSurveyCard",
    "TechnologyProjectCard",
    "GrantAllocationCard"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Unnat Bharat Abhiyan (UBA) with Phase 59 badge",
  fileContains("src/components/layout/sidebar.tsx", "/uba", "Unnat Bharat Abhiyan (UBA)", "Phase 59")
);
check(
  "Quick Actions contains UBA Rural Gateway with Phase 59 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/uba", "UBA Rural Gateway", "Phase 59")
);
check(
  "Command Palette contains UBA navigation item",
  fileContains("src/components/layout/command-palette.tsx", "/uba", "p-uba")
);

// Summary
console.log("\n" + "═".repeat(65));
console.log(`Phase 59 Tests Passed: ${passed}`);
console.log(`Phase 59 Tests Failed: ${failed}`);

if (failed > 0) {
  console.log("\n❌ Phase 59 verification FAILED\n");
  process.exit(1);
} else {
  console.log("\n✨ Phase 59: Smart Campus Unnat Bharat Abhiyan (UBA) & Village Development Gateway VERIFIED SUCCESSFULLY!\n");
  process.exit(0);
}
