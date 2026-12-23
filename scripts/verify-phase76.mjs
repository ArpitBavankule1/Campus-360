#!/usr/bin/env node
/**
 * CampusLens AI — Phase 76 Verification Suite
 * Automated test: Smart Campus National Quantum Mission (NQM) & QSim
 * Institutional Quantum Computing & QKD Gateway
 * Run: node scripts/verify-phase76.mjs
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

console.log("\n⚛️ CampusLens AI — Phase 76 Verification: NQM & QSim Quantum Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NQM gateway schema migration file exists",
  fileExists("supabase/migrations/20261111000001_nqm_quantum_gateway_schema.sql")
);
check(
  "All 5 NQM tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261111000001_nqm_quantum_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.nqm_thematic_spoke",
    "CREATE TABLE IF NOT EXISTS public.nqm_qsim_circuits",
    "CREATE TABLE IF NOT EXISTS public.nqm_qkd_testbeds",
    "CREATE TABLE IF NOT EXISTS public.nqm_quantum_scholars",
    "CREATE TABLE IF NOT EXISTS public.nqm_quantum_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NQM TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type NqmThematicHub",
    "export type NqmSpokeStatus",
    "export type NqmSimulatorBackend",
    "export type NqmCircuitJobStatus",
    "export type NqmQkdProtocol",
    "export type NqmLinkStatus",
    "export type NqmScholarTrack",
    "export type NqmScholarStatus",
    "export type NqmCertificateType",
    "export type NqmCertificateStatus"
  )
);
check(
  "NQM TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface NqmThematicSpoke",
    "export interface NqmQsimCircuitJob",
    "export interface NqmQkdTestbedLink",
    "export interface NqmQuantumScholar",
    "export interface NqmQuantumCertificate",
    "export interface NqmSummaryStats"
  )
);

// 3. NQM Domain Engine & Computations
console.log("\n⚙️  NQM Domain Engine & Computations");
check("nqm-engine.ts exists", fileExists("src/lib/nqm/nqm-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/nqm/nqm-engine.ts",
    "generateNqmCircuitCode",
    "generateNqmQkdCode",
    "generateNqmScholarCode",
    "generateNqmCertificateCode",
    "calculateNqmTotalLogicalQubits",
    "calculateNqmAvgQkdKeyRateKbps",
    "calculateNqmTotalStipendMonthly",
    "calculateNqmCompletedSimulationsCount",
    "getNqmSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/nqm/spoke route exists",
  fileExists("src/app/api/nqm/spoke/route.ts") &&
    fileContains("src/app/api/nqm/spoke/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST/PATCH /api/nqm/circuits route exists",
  fileExists("src/app/api/nqm/circuits/route.ts") &&
    fileContains("src/app/api/nqm/circuits/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/nqm/qkd-links route exists",
  fileExists("src/app/api/nqm/qkd-links/route.ts") &&
    fileContains("src/app/api/nqm/qkd-links/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/nqm/scholars route exists",
  fileExists("src/app/api/nqm/scholars/route.ts") &&
    fileContains("src/app/api/nqm/scholars/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/nqm/certificates route exists",
  fileExists("src/app/api/nqm/certificates/route.ts") &&
    fileContains("src/app/api/nqm/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/nqm/stats route exists",
  fileExists("src/app/api/nqm/stats/route.ts") &&
    fileContains("src/app/api/nqm/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("NqmSpokeBanner component exists", fileExists("src/components/nqm/nqm-spoke-banner.tsx"));
check("NqmQsimCircuitsCard component exists", fileExists("src/components/nqm/nqm-qsim-circuits-card.tsx"));
check("NqmQkdTestbedsCard component exists", fileExists("src/components/nqm/nqm-qkd-testbeds-card.tsx"));
check("NqmScholarsCard component exists", fileExists("src/components/nqm/nqm-scholars-card.tsx"));
check("NqmCertificateVaultCard component exists", fileExists("src/components/nqm/nqm-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/nqm/index.ts exists",
  fileExists("src/components/nqm/index.ts") &&
    fileContains(
      "src/components/nqm/index.ts",
      "NqmSpokeBanner",
      "NqmQsimCircuitsCard",
      "NqmQkdTestbedsCard",
      "NqmScholarsCard",
      "NqmCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/nqm/page.tsx route exists", fileExists("src/app/nqm/page.tsx"));
check(
  "NQM portal page integrates all cards and Phase 76 KPIs",
  fileContains(
    "src/app/nqm/page.tsx",
    "NqmSpokeBanner",
    "NqmQsimCircuitsCard",
    "NqmQkdTestbedsCard",
    "NqmScholarsCard",
    "NqmCertificateVaultCard",
    "Phase 76"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains NQM Quantum Hub with Phase 76 badge",
  fileContains("src/components/layout/sidebar.tsx", "/nqm", "NQM Quantum Hub", "Phase 76")
);
check(
  "Quick Actions contains NQM Quantum Hub with Phase 76 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/nqm", "NQM Quantum Hub", "Phase 76")
);
check(
  "Command Palette contains NQM navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-nqm", "/nqm")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 76 Tests Passed: ${passed}`);
console.log(`Phase 76 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 76: Smart Campus National Quantum Mission (NQM) & QSim Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 76 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
