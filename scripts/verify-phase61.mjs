#!/usr/bin/env node
/**
 * CampusLens AI — Phase 61 Verification Suite
 * Automated test: Smart Campus National Digital Library of India (NDLI)
 * & Institutional Club Gateway
 * Run: node scripts/verify-phase61.mjs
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

console.log("\n📚 CampusLens AI — Phase 61 Verification: NDLI Digital Library & Institutional Club Gateway\n");
console.log("═".repeat(65));

// 1. Database Migration
console.log("\n📦 Database Migration");
check(
  "NDLI gateway schema migration file exists",
  fileExists("supabase/migrations/20261026000001_ndli_gateway_schema.sql")
);
check(
  "ndli_institutional_clubs, ndli_member_registrations, ndli_digital_resources, ndli_club_events, ndli_certificate_issuances defined with RLS",
  fileContains(
    "supabase/migrations/20261026000001_ndli_gateway_schema.sql",
    "CREATE TABLE IF NOT EXISTS public.ndli_institutional_clubs",
    "CREATE TABLE IF NOT EXISTS public.ndli_member_registrations",
    "CREATE TABLE IF NOT EXISTS public.ndli_digital_resources",
    "CREATE TABLE IF NOT EXISTS public.ndli_club_events",
    "CREATE TABLE IF NOT EXISTS public.ndli_certificate_issuances",
    "ENABLE ROW LEVEL SECURITY"
  )
);

// 2. TypeScript Domain Definitions
console.log("\n🔷 TypeScript Domain Definitions");
check(
  "NdliClubTier, NdliMemberRole, NdliRegistrationStatus, NdliResourceType, NdliDiscipline, NdliEventCategory, NdliCertificateType exported",
  fileContains(
    "src/types/index.ts",
    "export type NdliClubTier",
    "export type NdliMemberRole",
    "export type NdliRegistrationStatus",
    "export type NdliResourceType",
    "export type NdliDiscipline",
    "export type NdliEventCategory",
    "export type NdliCertificateType"
  )
);
check(
  "NdliInstitutionalClub, NdliMemberRegistration, NdliDigitalResource, NdliClubEvent, NdliCertificateIssuance, NdliSummaryStats exported",
  fileContains(
    "src/types/index.ts",
    "export interface NdliInstitutionalClub",
    "export interface NdliMemberRegistration",
    "export interface NdliDigitalResource",
    "export interface NdliClubEvent",
    "export interface NdliCertificateIssuance",
    "export interface NdliSummaryStats"
  )
);

// 3. NDLI Domain Engine & Computations
console.log("\n⚙️  NDLI Domain Engine & Computations");
check("ndli-engine.ts exists", fileExists("src/lib/ndli/ndli-engine.ts"));
check(
  "Token generators and store operations implemented",
  fileContains(
    "src/lib/ndli/ndli-engine.ts",
    "generateNdliMemberCode",
    "generateNdliResourceCode",
    "generateNdliEventCode",
    "generateNdliCertificateCode",
    "calculateNdliActiveMembershipRate",
    "calculateNdliReadingHoursTotal",
    "calculateNdliEventParticipationCount",
    "calculateNdliNaacComplianceScore",
    "getNdliSummaryStats"
  )
);

// 4. API Endpoints
console.log("\n🌐 API Endpoints");
check(
  "GET/PATCH /api/ndli/club route exists",
  fileExists("src/app/api/ndli/club/route.ts") &&
    fileContains("src/app/api/ndli/club/route.ts", "export async function GET", "export async function PATCH")
);
check(
  "GET/POST /api/ndli/members route exists",
  fileExists("src/app/api/ndli/members/route.ts") &&
    fileContains("src/app/api/ndli/members/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/ndli/resources route exists",
  fileExists("src/app/api/ndli/resources/route.ts") &&
    fileContains("src/app/api/ndli/resources/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/ndli/events route exists",
  fileExists("src/app/api/ndli/events/route.ts") &&
    fileContains("src/app/api/ndli/events/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET/POST /api/ndli/certificates route exists",
  fileExists("src/app/api/ndli/certificates/route.ts") &&
    fileContains("src/app/api/ndli/certificates/route.ts", "export async function GET", "export async function POST")
);
check(
  "GET /api/ndli/stats route exists",
  fileExists("src/app/api/ndli/stats/route.ts") &&
    fileContains("src/app/api/ndli/stats/route.ts", "export async function GET")
);

// 5. UI Components
console.log("\n🎨 UI Components");
check("NdliClubBanner component exists", fileExists("src/components/ndli/ndli-club-banner.tsx"));
check("MemberDirectoryCard component exists", fileExists("src/components/ndli/member-directory-card.tsx"));
check("DigitalRepositoryCard component exists", fileExists("src/components/ndli/digital-repository-card.tsx"));
check("ClubEventCard component exists", fileExists("src/components/ndli/club-event-card.tsx"));
check("NdliCertificateCard component exists", fileExists("src/components/ndli/ndli-certificate-card.tsx"));
check(
  "Barrel export src/components/ndli/index.ts exists",
  fileExists("src/components/ndli/index.ts") &&
    fileContains(
      "src/components/ndli/index.ts",
      "NdliClubBanner",
      "MemberDirectoryCard",
      "DigitalRepositoryCard",
      "ClubEventCard",
      "NdliCertificateCard"
    )
);

// 6. Dedicated Portal Page
console.log("\n🖥️  Dedicated Portal Page");
check("src/app/ndli/page.tsx route exists", fileExists("src/app/ndli/page.tsx"));
check(
  "NDLI portal page contains all tabs and KPIs",
  fileContains(
    "src/app/ndli/page.tsx",
    "NdliClubBanner",
    "MemberDirectoryCard",
    "DigitalRepositoryCard",
    "ClubEventCard",
    "NdliCertificateCard",
    "Phase 61"
  )
);

// 7. Global Navigation & Quick Actions
console.log("\n🧭 Global Navigation & Quick Actions");
check(
  "Sidebar contains NDLI Digital Library Club with Phase 61 badge",
  fileContains("src/components/layout/sidebar.tsx", "/ndli", "NDLI Digital Library Club", "Phase 61")
);
check(
  "Quick Actions contains NDLI Digital Library Club with Phase 61 badge",
  fileContains("src/components/dashboard/quick-actions.tsx", "/ndli", "NDLI Digital Library Club", "Phase 61")
);
check(
  "Command Palette contains NDLI navigation item",
  fileContains("src/components/layout/command-palette.tsx", "p-ndli", "/ndli")
);

console.log("\n" + "═".repeat(65));
console.log(`Phase 61 Tests Passed: ${passed}`);
console.log(`Phase 61 Tests Failed: ${failed}`);

if (failed === 0) {
  console.log(
    "\n🎉 Phase 61: Smart Campus National Digital Library of India (NDLI) & Institutional Club Gateway VERIFIED SUCCESSFULLY!\n"
  );
  process.exit(0);
} else {
  console.error(
    `\n❌ Phase 61 Verification Failed: ${failed} assertions did not pass.\n`
  );
  process.exit(1);
}
