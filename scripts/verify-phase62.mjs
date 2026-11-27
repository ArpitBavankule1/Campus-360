#!/usr/bin/env node
/**
 * CampusLens AI — Phase 62 Verification Suite
 * Automated test: Smart Campus Smart India Hackathon (SIH 2026)
 * & National Innovation Challenge Gateway
 * Run: node scripts/verify-phase62.mjs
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

console.log("\n🏆 CampusLens AI — Phase 62 Verification: Smart India Hackathon (SIH 2026) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "SIH gateway schema migration file exists",
  fileExists("supabase/migrations/20261027000001_sih_gateway_schema.sql")
);
check(
  "sih_institutional_spoc, sih_problem_statements, sih_team_nominations, sih_internal_evaluations, sih_grand_finale_dossiers defined with RLS",
  fileContains(
    "supabase/migrations/20261027000001_sih_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.sih_institutional_spoc",
    "CREATE TABLE IF NOT EXISTS public.sih_problem_statements",
    "CREATE TABLE IF NOT EXISTS public.sih_team_nominations",
    "CREATE TABLE IF NOT EXISTS public.sih_internal_evaluations",
    "CREATE TABLE IF NOT EXISTS public.sih_grand_finale_dossiers",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "SihInstitutionalTier, SihRegistrationStatus, SihCategory, SihTheme, SihDifficulty, SihAcademicYear, SihTeamStatus, SihJuryRecommendation, SihTrophyTitle, SihFinaleStatus exported",
  fileContains(
    "src/types/index.ts",
    "export type SihInstitutionalTier",
    "export type SihRegistrationStatus",
    "export type SihCategory",
    "export type SihTheme",
    "export type SihDifficulty",
    "export type SihAcademicYear",
    "export type SihTeamStatus",
    "export type SihJuryRecommendation",
    "export type SihTrophyTitle",
    "export type SihFinaleStatus"
  )
);
check(
  "SihInstitutionalSpoc, SihProblemStatement, SihTeamNomination, SihInternalEvaluation, SihGrandFinaleDossier, SihSummaryStats exported",
  fileContains(
    "src/types/index.ts",
    "export interface SihInstitutionalSpoc",
    "export interface SihProblemStatement",
    "export interface SihTeamNomination",
    "export interface SihInternalEvaluation",
    "export interface SihGrandFinaleDossier",
    "export interface SihSummaryStats"
  )
);

// 3. SIH Domain Engine & Computations
console.log("\n⚙️  SIH Domain Engine & Computations");
check("sih-engine.ts exists", fileExists("src/lib/sih/sih-engine.ts"));
check(
  "Token generators and store operations implemented",
  fileContains(
    "src/lib/sih/sih-engine.ts",
    "generateSihTeamCode",
    "generateSihPsCode",
    "generateSihEvaluationCode",
    "generateSihFinaleDossierCode",
    "calculateSihFemaleParticipationRate",
    "calculateSihTotalPrizeWon",
    "calculateSihTotalTravelGrants",
    "calculateSihGrandFinaleSuccessRate",
    "getSihSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH /api/sih/spoc route exists",
  fileExists("src/app/api/sih/spoc/route.ts") &&
    fileContains("src/app/api/sih/spoc/route.ts", "export async function GET", "export async function PATCH")
);
check(
  "GET/POST /api/sih/problem-statements route exists",
  fileExists("src/app/api/sih/problem-statements/route.ts") &&
    fileContains("src/app/api/sih/problem-statements/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/sih/teams route exists",
  fileExists("src/app/api/sih/teams/route.ts") &&
    fileContains("src/app/api/sih/teams/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/sih/evaluations route exists",
  fileExists("src/app/api/sih/evaluations/route.ts") &&
    fileContains("src/app/api/sih/evaluations/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/sih/finale route exists",
  fileExists("src/app/api/sih/finale/route.ts") &&
    fileContains("src/app/api/sih/finale/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/sih/stats route exists",
  fileExists("src/app/api/sih/stats/route.ts") &&
    fileContains("src/app/api/sih/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("SihSpocBanner component exists", fileExists("src/components/sih/sih-spoc-banner.tsx"));
check("SihProblemStatementCard component exists", fileExists("src/components/sih/sih-problem-statement-card.tsx"));
check("SihTeamNominationCard component exists", fileExists("src/components/sih/sih-team-nomination-card.tsx"));
check("SihEvaluationCard component exists", fileExists("src/components/sih/sih-evaluation-card.tsx"));
check("SihGrandFinaleCard component exists", fileExists("src/components/sih/sih-grand-finale-card.tsx"));
check(
  "Barrel export src/components/sih/index.ts exists",
  fileExists("src/components/sih/index.ts") &&
    fileContains(
      "src/components/sih/index.ts",
      "SihSpocBanner",
      "SihProblemStatementCard",
      "SihTeamNominationCard",
      "SihEvaluationCard",
      "SihGrandFinaleCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/sih/page.tsx route exists", fileExists("src/app/sih/page.tsx"));
check(
  "SIH portal page contains all tabs and KPIs",
  fileContains(
    "src/app/sih/page.tsx",
    "SihSpocBanner",
    "SihProblemStatementCard",
    "SihTeamNominationCard",
    "SihEvaluationCard",
    "SihGrandFinaleCard",
    "Phase 62"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Smart India Hackathon with Phase 62 badge",
  fileContains("src/components/layout/sidebar.tsx", "/sih", "Smart India Hackathon (SIH 2026)", "Phase 62")
);
check(
  "Quick Actions contains Smart India Hackathon with Phase 62 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/sih", "Smart India Hackathon (SIH 2026)", "Phase 62")
);
check(
  "Command Palette contains SIH navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-sih", "/sih")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 62 Tests Passed: ${passed}`);
console.log(`Phase 62 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 62: Smart Campus Smart India Hackathon (SIH 2026) & National Innovation Challenge Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 62 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
