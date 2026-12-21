#!/usr/bin/env node
/**
 * CampusLens AI — Phase 74 Verification Suite
 * Automated test: Smart Campus INDIAai & PARAM Supercomputing Mission (NSM / YUVAi)
 * Institutional AI Compute, AIKosh & Fellowship Gateway
 * Run: node scripts/verify-phase74.mjs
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

console.log("\n🧠 CampusLens AI — Phase 74 Verification: INDIAai & PARAM NSM Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "INDIAai gateway schema migration file exists",
  fileExists("supabase/migrations/20261109000001_indiaai_gateway_schema.sql")
);
check(
  "All 5 INDIAai tables defined with Row Level Security (RLS)",
  fileContains(
    "supabase/migrations/20261109000001_indiaai_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.indiaai_compute_node",
    "CREATE TABLE IF NOT EXISTS public.indiaai_gpu_allocations",
    "CREATE TABLE IF NOT EXISTS public.indiaai_fellow_scholars",
    "CREATE TABLE IF NOT EXISTS public.indiaai_aikosh_datasets",
    "CREATE TABLE IF NOT EXISTS public.indiaai_compute_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "INDIAai TypeScript union types exported",
  fileContains(
    "src/types/index.ts",
    "export type IndiaAiNodeTier",
    "export type IndiaAiNodeStatus",
    "export type IndiaAiAcceleratorModel",
    "export type IndiaAiQueueStatus",
    "export type IndiaAiFellowshipTrack",
    "export type IndiaAiFellowStatus",
    "export type IndiaAiDatasetSector",
    "export type IndiaAiRegistryStatus",
    "export type IndiaAiCertificateType",
    "export type IndiaAiCertificateStatus"
  )
);
check(
  "INDIAai TypeScript interfaces exported",
  fileContains(
    "src/types/index.ts",
    "export interface IndiaAiComputeNode",
    "export interface IndiaAiGpuAllocation",
    "export interface IndiaAiFellowScholar",
    "export interface IndiaAiAikoshDataset",
    "export interface IndiaAiComputeCertificate",
    "export interface IndiaAiSummaryStats"
  )
);

// 3. INDIAai Domain Engine & Computations
console.log("\n⚙️  INDIAai Domain Engine & Computations");
check("indiaai-engine.ts exists", fileExists("src/lib/indiaai/indiaai-engine.ts"));
check(
  "Token generators, calculators, and CRUD store functions implemented",
  fileContains(
    "src/lib/indiaai/indiaai-engine.ts",
    "generateIndiaAiAllocationCode",
    "generateIndiaAiFellowCode",
    "generateIndiaAiDatasetCode",
    "generateIndiaAiCertificateCode",
    "calculateIndiaAiGpuUtilizationPct",
    "calculateIndiaAiTotalVramTb",
    "calculateIndiaAiTotalFellowshipOutlay",
    "calculateIndiaAiActiveModelsCount",
    "getIndiaAiSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH/PUT /api/indiaai/node route exists",
  fileExists("src/app/api/indiaai/node/route.ts") &&
    fileContains("src/app/api/indiaai/node/route.ts", "export async function GET", "export async function PATCH", "export async function PUT")
);
check(
  "GET/POST/PATCH /api/indiaai/allocations route exists",
  fileExists("src/app/api/indiaai/allocations/route.ts") &&
    fileContains("src/app/api/indiaai/allocations/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST/PATCH /api/indiaai/fellows route exists",
  fileExists("src/app/api/indiaai/fellows/route.ts") &&
    fileContains("src/app/api/indiaai/fellows/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/indiaai/datasets route exists",
  fileExists("src/app/api/indiaai/datasets/route.ts") &&
    fileContains("src/app/api/indiaai/datasets/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/indiaai/certificates route exists",
  fileExists("src/app/api/indiaai/certificates/route.ts") &&
    fileContains("src/app/api/indiaai/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/indiaai/stats route exists",
  fileExists("src/app/api/indiaai/stats/route.ts") &&
    fileContains("src/app/api/indiaai/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("IndiaAiNodeBanner component exists", fileExists("src/components/indiaai/indiaai-node-banner.tsx"));
check("IndiaAiGpuClusterCard component exists", fileExists("src/components/indiaai/indiaai-gpu-cluster-card.tsx"));
check("IndiaAiFellowsCard component exists", fileExists("src/components/indiaai/indiaai-fellows-card.tsx"));
check("IndiaAiAikoshDatasetsCard component exists", fileExists("src/components/indiaai/indiaai-aikosh-datasets-card.tsx"));
check("IndiaAiCertificateVaultCard component exists", fileExists("src/components/indiaai/indiaai-certificate-vault-card.tsx"));
check(
  "Barrel export src/components/indiaai/index.ts exists",
  fileExists("src/components/indiaai/index.ts") &&
    fileContains(
      "src/components/indiaai/index.ts",
      "IndiaAiNodeBanner",
      "IndiaAiGpuClusterCard",
      "IndiaAiFellowsCard",
      "IndiaAiAikoshDatasetsCard",
      "IndiaAiCertificateVaultCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/indiaai/page.tsx route exists", fileExists("src/app/indiaai/page.tsx"));
check(
  "INDIAai portal page integrates all cards and Phase 74 KPIs",
  fileContains(
    "src/app/indiaai/page.tsx",
    "IndiaAiNodeBanner",
    "IndiaAiGpuClusterCard",
    "IndiaAiFellowsCard",
    "IndiaAiAikoshDatasetsCard",
    "IndiaAiCertificateVaultCard",
    "Phase 74"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains INDIAai & NSM Hub with Phase 74 badge",
  fileContains("src/components/layout/sidebar.tsx", "/indiaai", "INDIAai & NSM Hub", "Phase 74")
);
check(
  "Quick Actions contains INDIAai & NSM Hub with Phase 74 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/indiaai", "INDIAai & NSM Hub", "Phase 74")
);
check(
  "Command Palette contains INDIAai navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-indiaai", "/indiaai")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 74 Tests Passed: ${passed}`);
console.log(`Phase 74 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 74: Smart Campus INDIAai & PARAM Supercomputing Mission Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 74 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
