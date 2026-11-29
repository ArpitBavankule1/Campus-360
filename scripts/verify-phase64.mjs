#!/usr/bin/env node
/**
 * CampusLens AI — Phase 64 Verification Suite
 * Automated test: Smart Campus National Scholarship Portal (NSP 2.0)
 * & Central Welfare Direct Benefit Transfer (DBT) Gateway
 * Run: node scripts/verify-phase64.mjs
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

console.log("\n🎓 CampusLens AI — Phase 64 Verification: National Scholarship Portal (NSP 2.0) Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NSP gateway schema migration file exists",
  fileExists("supabase/migrations/20261029000001_nsp_gateway_schema.sql")
);
check(
  "nsp_institutional_profile, nsp_scholarship_schemes, nsp_student_applications, nsp_pfms_dbt_disbursements, nsp_compliance_certificates defined with RLS",
  fileContains(
    "supabase/migrations/20261029000001_nsp_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.nsp_institutional_profile",
    "CREATE TABLE IF NOT EXISTS public.nsp_scholarship_schemes",
    "CREATE TABLE IF NOT EXISTS public.nsp_student_applications",
    "CREATE TABLE IF NOT EXISTS public.nsp_pfms_dbt_disbursements",
    "CREATE TABLE IF NOT EXISTS public.nsp_compliance_certificates",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NspInstitutionalTier, NspRegistrationStatus, NspAcademicYear, NspSchemeCategory, NspVerificationStage, NspPfmsStatus, NspCertificateStatus exported",
  fileContains(
    "src/types/index.ts",
    "export type NspInstitutionalTier",
    "export type NspRegistrationStatus",
    "export type NspAcademicYear",
    "export type NspSchemeCategory",
    "export type NspVerificationStage",
    "export type NspPfmsStatus",
    "export type NspCertificateStatus"
  )
);
check(
  "NspInstitutionalProfile, NspScholarshipScheme, NspStudentApplication, NspPfmsDbtDisbursement, NspComplianceCertificate, NspSummaryStats exported",
  fileContains(
    "src/types/index.ts",
    "export interface NspInstitutionalProfile",
    "export interface NspScholarshipScheme",
    "export interface NspStudentApplication",
    "export interface NspPfmsDbtDisbursement",
    "export interface NspComplianceCertificate",
    "export interface NspSummaryStats"
  )
);

// 3. NSP Domain Engine & Computations
console.log("\n⚙️  NSP Domain Engine & Computations");
check("nsp-engine.ts exists", fileExists("src/lib/nsp/nsp-engine.ts"));
check(
  "Token generators and store operations implemented",
  fileContains(
    "src/lib/nsp/nsp-engine.ts",
    "generateNspApplicationId",
    "generateNspTransactionId",
    "generateNspUtrNumber",
    "generateNspCertificateCode",
    "calculateNspTotalDisbursed",
    "calculateNspNaacCriterionScore",
    "getNspSummaryStats",
    "getNspProfile",
    "getNspSchemes",
    "getNspApplications",
    "getNspDisbursements",
    "getNspCertificates"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PUT /api/nsp/profile route exists",
  fileExists("src/app/api/nsp/profile/route.ts") &&
    fileContains("src/app/api/nsp/profile/route.ts", "export async function GET", "export async function PUT")
);
check(
  "GET/POST /api/nsp/schemes route exists",
  fileExists("src/app/api/nsp/schemes/route.ts") &&
    fileContains("src/app/api/nsp/schemes/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST/PATCH /api/nsp/applications route exists",
  fileExists("src/app/api/nsp/applications/route.ts") &&
    fileContains("src/app/api/nsp/applications/route.ts", "export async function GET", "export async function POST", "export async function PATCH")
);
check(
  "GET/POST /api/nsp/disbursements route exists",
  fileExists("src/app/api/nsp/disbursements/route.ts") &&
    fileContains("src/app/api/nsp/disbursements/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/nsp/certificates route exists",
  fileExists("src/app/api/nsp/certificates/route.ts") &&
    fileContains("src/app/api/nsp/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/nsp/stats route exists",
  fileExists("src/app/api/nsp/stats/route.ts") &&
    fileContains("src/app/api/nsp/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("NspInoBanner component exists", fileExists("src/components/nsp/nsp-ino-banner.tsx"));
check("NspSchemeExplorerCard component exists", fileExists("src/components/nsp/nsp-scheme-explorer-card.tsx"));
check("NspApplicationDossierCard component exists", fileExists("src/components/nsp/nsp-application-dossier-card.tsx"));
check("NspPfmsDisbursementCard component exists", fileExists("src/components/nsp/nsp-pfms-disbursement-card.tsx"));
check("NspComplianceCertificateCard component exists", fileExists("src/components/nsp/nsp-compliance-certificate-card.tsx"));
check(
  "Barrel export src/components/nsp/index.ts exists",
  fileExists("src/components/nsp/index.ts") &&
    fileContains(
      "src/components/nsp/index.ts",
      "NspInoBanner",
      "NspSchemeExplorerCard",
      "NspApplicationDossierCard",
      "NspPfmsDisbursementCard",
      "NspComplianceCertificateCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/nsp/page.tsx route exists", fileExists("src/app/nsp/page.tsx"));
check(
  "NSP portal page contains all cards and tabs",
  fileContains(
    "src/app/nsp/page.tsx",
    "NspInoBanner",
    "NspSchemeExplorerCard",
    "NspApplicationDossierCard",
    "NspPfmsDisbursementCard",
    "NspComplianceCertificateCard"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains National Scholarship Portal with Phase 64 badge",
  fileContains("src/components/layout/sidebar.tsx", "/nsp", "National Scholarship Portal (NSP)", "Phase 64")
);
check(
  "Quick Actions contains National Scholarship Portal with Phase 64 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/nsp", "National Scholarship Portal (NSP)", "Phase 64")
);
check(
  "Command Palette contains NSP navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-nsp", "/nsp")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 64 Tests Passed: ${passed}`);
console.log(`Phase 64 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 64: Smart Campus National Scholarship Portal (NSP 2.0) Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 64 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
