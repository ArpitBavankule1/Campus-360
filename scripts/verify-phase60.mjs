#!/usr/bin/env node
/**
 * CampusLens AI — Phase 60 Verification Suite
 * Automated test: Smart Campus National Apprenticeship Training Scheme (NATS 2.0)
 * & Industry Internship Gateway
 * Run: node scripts/verify-phase60.mjs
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

console.log("\n💼 CampusLens AI — Phase 60 Verification: NATS 2.0 Apprenticeship & Internship Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NATS gateway schema migration file exists",
  fileExists("supabase/migrations/20261025000001_nats_gateway_schema.sql")
);
check(
  "nats_institutional_profiles, nats_student_enrollments, nats_apprenticeship_contracts, nats_stipend_disbursements, nats_certificate_issuances defined with RLS",
  fileContains(
    "supabase/migrations/20261025000001_nats_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.nats_institutional_profiles",
    "CREATE TABLE IF NOT EXISTS public.nats_student_enrollments",
    "CREATE TABLE IF NOT EXISTS public.nats_apprenticeship_contracts",
    "CREATE TABLE IF NOT EXISTS public.nats_stipend_disbursements",
    "CREATE TABLE IF NOT EXISTS public.nats_certificate_issuances",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NatsBoatRegion, NatsQualificationTier, NatsDossierStatus, NatsApprenticeCategory, NatsContractStatus, NatsDisbursementStatus, NatsCertificateType, NatsCertificateGrade, NatsValidityStatus exported",
  fileContains(
    "src/types/index.ts",
    "export type NatsBoatRegion",
    "export type NatsQualificationTier",
    "export type NatsDossierStatus",
    "export type NatsApprenticeCategory",
    "export type NatsContractStatus",
    "export type NatsDisbursementStatus",
    "export type NatsCertificateType",
    "export type NatsCertificateGrade",
    "export type NatsValidityStatus"
  )
);
check(
  "NatsInstitutionalProfile, NatsStudentEnrollment, NatsApprenticeshipContract, NatsStipendDisbursement, NatsCertificateIssuance, NatsSummaryStats exported",
  fileContains(
    "src/types/index.ts",
    "export interface NatsInstitutionalProfile",
    "export interface NatsStudentEnrollment",
    "export interface NatsApprenticeshipContract",
    "export interface NatsStipendDisbursement",
    "export interface NatsCertificateIssuance",
    "export interface NatsSummaryStats"
  )
);

// 3. NATS Domain Engine & Computations
console.log("\n⚙️  NATS Domain Engine & Computations");
check("nats-engine.ts exists", fileExists("src/lib/nats/nats-engine.ts"));
check(
  "Token generators and store operations implemented",
  fileContains(
    "src/lib/nats/nats-engine.ts",
    "generateNatsStudentCode",
    "generateNatsContractCode",
    "generateNatsDisbursementCode",
    "generateNatsCertificateCode",
    "generateNatsSecurityHash",
    "getNatsProfile",
    "getNatsStudents",
    "getNatsContracts",
    "getNatsDisbursements",
    "getNatsCertificates",
    "getNatsSummaryStats",
    "calculateNatsPlacementRate",
    "calculateDbtDisbursementTotal",
    "calculateActiveApprenticeshipsCount",
    "calculateBoatComplianceScore"
  )
);

// 4. API Endpoints
console.log("\n🔌 API Endpoints");
check(
  "GET/PATCH /api/nats/profile route exists",
  fileExists("src/app/api/nats/profile/route.ts") &&
    fileContains("src/app/api/nats/profile/route.ts", "GET", "PATCH")
);
check(
  "GET/POST /api/nats/students route exists",
  fileExists("src/app/api/nats/students/route.ts") &&
    fileContains("src/app/api/nats/students/route.ts", "GET", "POST")
);
check(
  "GET/POST/PATCH /api/nats/contracts route exists",
  fileExists("src/app/api/nats/contracts/route.ts") &&
    fileContains("src/app/api/nats/contracts/route.ts", "GET", "POST", "PATCH")
);
check(
  "GET/POST /api/nats/stipends route exists",
  fileExists("src/app/api/nats/stipends/route.ts") &&
    fileContains("src/app/api/nats/stipends/route.ts", "GET", "POST")
);
check(
  "GET/POST /api/nats/certificates route exists",
  fileExists("src/app/api/nats/certificates/route.ts") &&
    fileContains("src/app/api/nats/certificates/route.ts", "GET", "POST")
);
check(
  "GET /api/nats/stats route exists",
  fileExists("src/app/api/nats/stats/route.ts") &&
    fileContains("src/app/api/nats/stats/route.ts", "GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check(
  "NatsProfileBanner component exists",
  fileExists("src/components/nats/nats-profile-banner.tsx")
);
check(
  "StudentEnrollmentCard component exists",
  fileExists("src/components/nats/student-enrollment-card.tsx")
);
check(
  "ApprenticeshipContractCard component exists",
  fileExists("src/components/nats/apprenticeship-contract-card.tsx")
);
check(
  "StipendDisbursementCard component exists",
  fileExists("src/components/nats/stipend-disbursement-card.tsx")
);
check(
  "ApprenticeshipCertificateCard component exists",
  fileExists("src/components/nats/apprenticeship-certificate-card.tsx")
);
check(
  "Barrel export src/components/nats/index.ts exists",
  fileExists("src/components/nats/index.ts") &&
    fileContains(
      "src/components/nats/index.ts",
      "nats-profile-banner",
      "student-enrollment-card",
      "apprenticeship-contract-card",
      "stipend-disbursement-card",
      "apprenticeship-certificate-card"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/nats/page.tsx route exists", fileExists("src/app/nats/page.tsx"));
check(
  "NATS portal page contains all tabs and KPIs",
  fileContains(
    "src/app/nats/page.tsx",
    "Phase 60: Ministry of Education NATS 2.0 Gateway",
    "Smart Campus National Apprenticeship Training Scheme (NATS 2.0) & Industry Internship Gateway",
    "NatsProfileBanner",
    "StudentEnrollmentCard",
    "ApprenticeshipContractCard",
    "StipendDisbursementCard",
    "ApprenticeshipCertificateCard"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains NATS 2.0 Apprenticeship with Phase 60 badge",
  fileContains("src/components/layout/sidebar.tsx", "/nats", "NATS 2.0 Apprenticeship", "Phase 60")
);
check(
  "Quick Actions contains NATS Internship Gateway with Phase 60 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/nats", "NATS Internship Gateway", "Phase 60")
);
check(
  "Command Palette contains NATS navigation item",
  fileContains("src/components/layout/command-palette.tsx", "/nats", "p-nats")
);

// Summary
console.log("\n" + "═".repeat(65));
console.log(`Phase 60 Tests Passed: ${passed}`);
console.log(`Phase 60 Tests Failed: ${failed}`);

if (failed > 0) {
  console.log("\n❌ Phase 60 verification FAILED\n");
  process.exit(1);
} else {
  console.log("\n✨ Phase 60: Smart Campus National Apprenticeship Training Scheme (NATS 2.0) & Industry Internship Gateway VERIFIED SUCCESSFULLY!\n");
  process.exit(0);
}
