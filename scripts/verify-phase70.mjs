#!/usr/bin/env node
/**
 * CampusLens AI — Phase 70 Verification Suite
 * Automated test: Smart Campus One Nation One Subscription (ONOS — INFLIBNET),
 * Global Publisher Consortia & APC Open-Access Gateway
 * Run: node scripts/verify-phase70.mjs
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

console.log("\n🌐 CampusLens AI — Phase 70 Verification: One Nation One Subscription (ONOS) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "ONOS gateway schema migration file exists",
  fileExists("supabase/migrations/20261105000001_onos_gateway_schema.sql")
);
check(
  "All 5 ONOS tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261105000001_onos_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.onos_institutional_node",
    "CREATE TABLE IF NOT EXISTS public.onos_publisher_consortia",
    "CREATE TABLE IF NOT EXISTS public.onos_researcher_entitlements",
    "CREATE TABLE IF NOT EXISTS public.onos_apc_reimbursements",
    "CREATE TABLE IF NOT EXISTS public.onos_access_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "ONOS TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type OnosNodeTier",
    "export type OnosNodeStatus",
    "export type OnosDisciplineDomain",
    "export type OnosPortalStatus",
    "export type OnosDesignationRole",
    "export type OnosAccessStatus",
    "export type OnosApcDisbursementStatus",
    "export type OnosCertificateType"
  )
);
check(
  "ONOS TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface OnosInstitutionalNode",
    "export interface OnosPublisherConsortia",
    "export interface OnosResearcherEntitlement",
    "export interface OnosApcReimbursement",
    "export interface OnosAccessCertificate",
    "export interface OnosSummaryStats"
  )
);

// 3. ONOS Domain Engine & Computations
console.log("\n⚙️  ONOS Domain Engine & Computations");
check("onos-engine.ts exists", fileExists("src/lib/onos/onos-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/onos/onos-engine.ts",
    "generateOnosPublisherCode",
    "generateOnosEntitlementId",
    "generateOnosApcClaimCode",
    "generateOnosCertificateCode",
    "calculateOnosTotalJournals",
    "calculateOnosTotalDownloads",
    "calculateOnosApcReimbursedTotal",
    "calculateOnosActiveRemoteCount",
    "calculateOnosNaacCriterion4Score",
    "getOnosSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/onos/node route exists",
  fileExists("src/app/api/onos/node/route.ts") &&
    fileContains("src/app/api/onos/node/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST /api/onos/publishers route exists",
  fileExists("src/app/api/onos/publishers/route.ts") &&
    fileContains("src/app/api/onos/publishers/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/onos/researchers route exists",
  fileExists("src/app/api/onos/researchers/route.ts") &&
    fileContains("src/app/api/onos/researchers/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/onos/reimbursements route exists",
  fileExists("src/app/api/onos/reimbursements/route.ts") &&
    fileContains("src/app/api/onos/reimbursements/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/onos/certificates route exists",
  fileExists("src/app/api/onos/certificates/route.ts") &&
    fileContains("src/app/api/onos/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/onos/stats route exists",
  fileExists("src/app/api/onos/stats/route.ts") &&
    fileContains("src/app/api/onos/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("OnosNodeBanner component exists", fileExists("src/components/onos/onos-node-banner.tsx"));
check("OnosPublisherConsortiaCard component exists", fileExists("src/components/onos/onos-publisher-consortia-card.tsx"));
check("OnosResearcherEntitlementCard component exists", fileExists("src/components/onos/onos-researcher-entitlement-card.tsx"));
check("OnosApcReimbursementCard component exists", fileExists("src/components/onos/onos-apc-reimbursement-card.tsx"));
check("OnosCertificateVaultCard component exists", fileExists("src/components/onos/onos-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/onos/index.ts exists",
  fileExists("src/components/onos/index.ts") &&
    fileContains(
      "src/components/onos/index.ts",
      "OnosNodeBanner",
      "OnosPublisherConsortiaCard",
      "OnosResearcherEntitlementCard",
      "OnosApcReimbursementCard",
      "OnosCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/onos/page.tsx route exists", fileExists("src/app/onos/page.tsx"));
check(
  "ONOS portal page integrates all cards and Phase 70 KPIs",
  fileContains(
    "src/app/onos/page.tsx",
    "OnosNodeBanner",
    "OnosPublisherConsortiaCard",
    "OnosResearcherEntitlementCard",
    "OnosApcReimbursementCard",
    "OnosCertificateVaultCard",
    "Phase 70"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains One Nation Subscription with Phase 70 badge",
  fileContains("src/components/layout/sidebar.tsx", "/onos", "One Nation Subscription (ONOS)", "Phase 70")
);
check(
  "Quick Actions contains One Nation Subscription with Phase 70 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/onos", "One Nation Subscription (ONOS)", "Phase 70")
);
check(
  "Command Palette contains ONOS navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-onos", "/onos")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 70 Tests Passed: ${passed}`);
console.log(`Phase 70 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 70: Smart Campus One Nation One Subscription (ONOS) Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 70 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
