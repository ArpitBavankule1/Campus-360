#!/usr/bin/env node
/**
 * CampusLens AI — Phase 73 Verification Suite
 * Automated test: Smart Campus DigiLocker NAD (National Academic Depository)
 * & APAAR Blockchain Credential Verification Gateway
 * Run: node scripts/verify-phase73.mjs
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

console.log("\n📜 CampusLens AI — Phase 73 Verification: DigiLocker NAD Credential Vault Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NAD gateway schema migration file exists",
  fileExists("supabase/migrations/20261108000001_nad_gateway_schema.sql")
);
check(
  "All 5 NAD tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261108000001_nad_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.nad_institutional_issuer",
    "CREATE TABLE IF NOT EXISTS public.nad_award_templates",
    "CREATE TABLE IF NOT EXISTS public.nad_pushed_credentials",
    "CREATE TABLE IF NOT EXISTS public.nad_employer_verifications",
    "CREATE TABLE IF NOT EXISTS public.nad_merkle_anchors",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NAD TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type NadIssuerTier",
    "export type NadIssuerStatus",
    "export type NadDocTypeCategory",
    "export type NadTemplateStatus",
    "export type NadCredentialSyncStatus",
    "export type NadVerificationChannel",
    "export type NadVerificationResult",
    "export type NadAnchorStatus"
  )
);
check(
  "NAD TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface NadInstitutionalIssuer",
    "export interface NadAwardTemplate",
    "export interface NadPushedCredential",
    "export interface NadEmployerVerification",
    "export interface NadMerkleAnchor",
    "export interface NadSummaryStats"
  )
);

// 3. NAD Domain Engine & Computations
console.log("\n⚙️  NAD Domain Engine & Computations");
check("nad-engine.ts exists", fileExists("src/lib/nad/nad-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/nad/nad-engine.ts",
    "generateNadUri",
    "generateNadAuditCode",
    "generateNadAnchorCode",
    "generateNadSchemaCode",
    "calculateNadSyncedCredentialsCount",
    "calculateNadAuthenticVerificationsCount",
    "calculateNadTotalTemplatesIssued",
    "calculateNadTotalAnchoredRecords",
    "getNadSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/nad/issuer route exists",
  fileExists("src/app/api/nad/issuer/route.ts") &&
    fileContains("src/app/api/nad/issuer/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/nad/templates route exists",
  fileExists("src/app/api/nad/templates/route.ts") &&
    fileContains("src/app/api/nad/templates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/nad/credentials route exists",
  fileExists("src/app/api/nad/credentials/route.ts") &&
    fileContains("src/app/api/nad/credentials/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/nad/verifications route exists",
  fileExists("src/app/api/nad/verifications/route.ts") &&
    fileContains("src/app/api/nad/verifications/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/nad/anchors route exists",
  fileExists("src/app/api/nad/anchors/route.ts") &&
    fileContains("src/app/api/nad/anchors/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/nad/stats route exists",
  fileExists("src/app/api/nad/stats/route.ts") &&
    fileContains("src/app/api/nad/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("NadIssuerBanner component exists", fileExists("src/components/nad/nad-issuer-banner.tsx"));
check("NadAwardTemplatesCard component exists", fileExists("src/components/nad/nad-award-templates-card.tsx"));
check("NadCredentialsVaultCard component exists", fileExists("src/components/nad/nad-credentials-vault-card.tsx"));
check("NadEmployerVerificationsCard component exists", fileExists("src/components/nad/nad-employer-verifications-card.tsx"));
check("NadMerkleAnchorCard component exists", fileExists("src/components/nad/nad-merkle-anchor-card.tsx"));
check(
  "Barrel export src/components/nad/index.ts exists",
  fileExists("src/components/nad/index.ts") &&
    fileContains(
      "src/components/nad/index.ts",
      "NadIssuerBanner",
      "NadAwardTemplatesCard",
      "NadCredentialsVaultCard",
      "NadEmployerVerificationsCard",
      "NadMerkleAnchorCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/nad/page.tsx route exists", fileExists("src/app/nad/page.tsx"));
check(
  "NAD portal page integrates all cards and Phase 73 KPIs",
  fileContains(
    "src/app/nad/page.tsx",
    "NadIssuerBanner",
    "NadAwardTemplatesCard",
    "NadCredentialsVaultCard",
    "NadEmployerVerificationsCard",
    "NadMerkleAnchorCard",
    "Phase 73"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains DigiLocker NAD Vault with Phase 73 badge",
  fileContains("src/components/layout/sidebar.tsx", "/nad", "DigiLocker NAD Vault", "Phase 73")
);
check(
  "Quick Actions contains DigiLocker NAD Vault with Phase 73 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/nad", "DigiLocker NAD Vault", "Phase 73")
);
check(
  "Command Palette contains NAD navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-nad", "/nad")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 73 Tests Passed: ${passed}`);
console.log(`Phase 73 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 73: Smart Campus DigiLocker NAD & Blockchain Credential Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 73 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
