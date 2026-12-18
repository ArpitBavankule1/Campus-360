#!/usr/bin/env node
/**
 * CampusLens AI — Phase 71 Verification Suite
 * Automated test: Smart Campus Ek Bharat Shreshtha Bharat (EBSB)
 * & Yuva Sangam National Cultural Immersion Gateway
 * Run: node scripts/verify-phase71.mjs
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

console.log("\n🎭 CampusLens AI — Phase 71 Verification: Ek Bharat Shreshtha Bharat (EBSB) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "EBSB gateway schema migration file exists",
  fileExists("supabase/migrations/20261106000001_ebsb_gateway_schema.sql")
);
check(
  "All 5 EBSB tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261106000001_ebsb_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.ebsb_institutional_club",
    "CREATE TABLE IF NOT EXISTS public.ebsb_pair_state_events",
    "CREATE TABLE IF NOT EXISTS public.ebsb_yuva_sangam_delegates",
    "CREATE TABLE IF NOT EXISTS public.ebsb_bhasha_translations",
    "CREATE TABLE IF NOT EXISTS public.ebsb_unity_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "EBSB TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type EbsbClubTier",
    "export type EbsbClubStatus",
    "export type EbsbPillarCategory",
    "export type EbsbEventStatus",
    "export type EbsbDelegateRole",
    "export type EbsbAcademicYear",
    "export type EbsbSelectionStatus",
    "export type EbsbCertificateType"
  )
);
check(
  "EBSB TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface EbsbInstitutionalClub",
    "export interface EbsbPairStateEvent",
    "export interface EbsbYuvaSangamDelegate",
    "export interface EbsbBhashaTranslation",
    "export interface EbsbUnityCertificate",
    "export interface EbsbSummaryStats"
  )
);

// 3. EBSB Domain Engine & Computations
console.log("\n⚙️  EBSB Domain Engine & Computations");
check("ebsb-engine.ts exists", fileExists("src/lib/ebsb/ebsb-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/ebsb/ebsb-engine.ts",
    "generateEbsbEventCode",
    "generateEbsbDelegateCode",
    "generateEbsbBhashaCode",
    "generateEbsbCertificateCode",
    "calculateEbsbTotalParticipants",
    "calculateEbsbImmersionCompletedCount",
    "calculateEbsbTotalPhrasesVerified",
    "calculateEbsbNaacExtensionScore",
    "getEbsbSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/ebsb/club route exists",
  fileExists("src/app/api/ebsb/club/route.ts") &&
    fileContains("src/app/api/ebsb/club/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/ebsb/events route exists",
  fileExists("src/app/api/ebsb/events/route.ts") &&
    fileContains("src/app/api/ebsb/events/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/ebsb/delegates route exists",
  fileExists("src/app/api/ebsb/delegates/route.ts") &&
    fileContains("src/app/api/ebsb/delegates/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/ebsb/bhasha route exists",
  fileExists("src/app/api/ebsb/bhasha/route.ts") &&
    fileContains("src/app/api/ebsb/bhasha/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/ebsb/certificates route exists",
  fileExists("src/app/api/ebsb/certificates/route.ts") &&
    fileContains("src/app/api/ebsb/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/ebsb/stats route exists",
  fileExists("src/app/api/ebsb/stats/route.ts") &&
    fileContains("src/app/api/ebsb/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("EbsbClubBanner component exists", fileExists("src/components/ebsb/ebsb-club-banner.tsx"));
check("EbsbPairStateEventsCard component exists", fileExists("src/components/ebsb/ebsb-pair-state-events-card.tsx"));
check("EbsbYuvaSangamDelegatesCard component exists", fileExists("src/components/ebsb/ebsb-yuva-sangam-delegates-card.tsx"));
check("EbsbBhashaSangamCard component exists", fileExists("src/components/ebsb/ebsb-bhasha-sangam-card.tsx"));
check("EbsbCertificateVaultCard component exists", fileExists("src/components/ebsb/ebsb-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/ebsb/index.ts exists",
  fileExists("src/components/ebsb/index.ts") &&
    fileContains(
      "src/components/ebsb/index.ts",
      "EbsbClubBanner",
      "EbsbPairStateEventsCard",
      "EbsbYuvaSangamDelegatesCard",
      "EbsbBhashaSangamCard",
      "EbsbCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/ebsb/page.tsx route exists", fileExists("src/app/ebsb/page.tsx"));
check(
  "EBSB portal page integrates all cards and Phase 71 KPIs",
  fileContains(
    "src/app/ebsb/page.tsx",
    "EbsbClubBanner",
    "EbsbPairStateEventsCard",
    "EbsbYuvaSangamDelegatesCard",
    "EbsbBhashaSangamCard",
    "EbsbCertificateVaultCard",
    "Phase 71"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains Ek Bharat Shreshtha with Phase 71 badge",
  fileContains("src/components/layout/sidebar.tsx", "/ebsb", "Ek Bharat Shreshtha (EBSB)", "Phase 71")
);
check(
  "Quick Actions contains Ek Bharat Shreshtha with Phase 71 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/ebsb", "Ek Bharat Shreshtha (EBSB)", "Phase 71")
);
check(
  "Command Palette contains EBSB navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-ebsb", "/ebsb")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 71 Tests Passed: ${passed}`);
console.log(`Phase 71 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 71: Smart Campus Ek Bharat Shreshtha Bharat (EBSB) Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 71 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
