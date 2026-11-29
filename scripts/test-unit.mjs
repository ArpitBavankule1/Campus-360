#!/usr/bin/env node
/**
 * CampusLens AI — Automated Unit Testing Suite
 * Tests security sanitization, anti-injection, rate limiting,
 * concurrency governor, token formats, and domain computations.
 * Run with: node scripts/test-unit.mjs
 */

let passed = 0;
let failed = 0;

function assert(description, condition, detail = "") {
  if (condition) {
    passed++;
    console.log(`  ✅ PASS: ${description}`);
  } else {
    failed++;
    console.log(`  ❌ FAIL: ${description}${detail ? ` — ${detail}` : ""}`);
  }
}

console.log("\n🧪 CAMPUSLENS AI — AUTOMATED UNIT TEST SUITE");
console.log("═".repeat(60));

// ============================================================================
// 1. Anti-Injection & Sanitization Logic
// ============================================================================
console.log("\n1. Security Defense & Anti-Injection Engine:");

const SQLI_PATTERNS = [
  /(\bUNION\s+(ALL\s+)?SELECT\b)/i,
  /(\bSELECT\s+.+\s+FROM\b)/i,
  /(\bINSERT\s+INTO\s+.+\s+VALUES\b)/i,
  /(\bDELETE\s+FROM\b)/i,
  /(\bDROP\s+(TABLE|DATABASE|VIEW|INDEX|COLUMN)\b)/i,
  /(\bALTER\s+(TABLE|DATABASE)\b)/i,
  /(\bTRUNCATE\s+TABLE\b)/i,
  /(--|#|\/\*|\*\/)/,
  /(\bOR\b|\bAND\b)\s+['"]?\w+['"]?\s*=\s*['"]?\w+/i,
  /;\s*(DROP|DELETE|UPDATE|INSERT|TRUNCATE)\b/i,
  /('|"|`)\s*(OR|AND)\s*('|"|`)/i,
  /\bEXEC(\s+XP_)?\b/i,
  /\b(BENCHMARK|SLEEP|PG_SLEEP)\s*\(/i,
];

const XSS_PATTERNS = [
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /javascript\s*:/gi,
  /on\w+\s*=/gi,
  /<iframe\b[^>]*>/gi,
  /<embed\b[^>]*>/gi,
  /<object\b[^>]*>/gi,
];

function containsSQLInjection(str) {
  if (typeof str !== "string") return false;
  return SQLI_PATTERNS.some((p) => p.test(str));
}

function containsXSS(str) {
  if (typeof str !== "string") return false;
  return XSS_PATTERNS.some((p) => p.test(str));
}

function sanitizeInput(input, maxLength = 500) {
  if (!input) return "";
  const str = String(input).trim();
  return str
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "")
    .slice(0, maxLength);
}

function isValidUUID(uuid) {
  if (typeof uuid !== "string") return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uuid.trim());
}

assert("Detects classic UNION SELECT SQLi", containsSQLInjection("1 UNION SELECT * FROM users--"));
assert("Detects tautological OR 1=1 SQLi", containsSQLInjection("' OR '1'='1"));
assert("Detects stacked query DROP TABLE SQLi", containsSQLInjection("active; DROP TABLE students;"));
assert("Detects time-based blind SQLi (SLEEP)", containsSQLInjection("admin' AND SLEEP(5)--"));
assert("Allows benign normal English strings", !containsSQLInjection("Please update my hostel room assignment"));
assert("Allows legitimate search query", !containsSQLInjection("Lecture hall for physics 101"));

assert("Detects direct <script> XSS", containsXSS("<script>alert('xss')</script>"));
assert("Detects inline onerror event XSS", containsXSS("<img src=x onerror=alert(1)>"));
assert("Detects javascript: pseudo-protocol XSS", containsXSS("javascript:alert(1)"));
assert("Allows clean plain text without tags", !containsXSS("Normal clean input text"));

assert("Strips dangerous HTML tags cleanly", sanitizeInput("<b>Bold</b><script>alert(1)</script>") === "Bold");
assert("Enforces maximum length boundary", sanitizeInput("abcdefghijklmnopqrstuvwxyz", 10).length === 10);
assert("Validates correct UUIDv4", isValidUUID("c1111111-1111-4111-8111-111111111111"));
assert("Rejects invalid malformed UUID", !isValidUUID("not-a-uuid-12345"));

// ============================================================================
// 2. Sliding Window Rate Limiter
// ============================================================================
console.log("\n2. High-Throughput Rate Limiter Logic:");

class SlidingWindowRateLimiter {
  constructor() {
    this.store = new Map();
    this.blockedKeys = new Map();
  }

  check(key, config) {
    const now = Date.now();
    const blockExpiry = this.blockedKeys.get(key);
    if (blockExpiry && now < blockExpiry) {
      return { allowed: false, remaining: 0, retryAfterSeconds: Math.ceil((blockExpiry - now) / 1000) };
    }

    let record = this.store.get(key);
    if (!record) {
      record = { timestamps: [] };
      this.store.set(key, record);
    }

    const windowStart = now - config.windowMs;
    record.timestamps = record.timestamps.filter((ts) => ts > windowStart);

    if (record.timestamps.length >= config.maxRequests) {
      if (config.blockDurationMs) {
        this.blockedKeys.set(key, now + config.blockDurationMs);
      }
      return { allowed: false, remaining: 0, retryAfterSeconds: 1 };
    }

    record.timestamps.push(now);
    return { allowed: true, remaining: config.maxRequests - record.timestamps.length };
  }

  reset(key) {
    this.store.delete(key);
    this.blockedKeys.delete(key);
  }
}

const rateLimiter = new SlidingWindowRateLimiter();
const testKey = "192.168.1.100";
const rlConfig = { maxRequests: 5, windowMs: 1000, blockDurationMs: 5000 };

for (let i = 0; i < 5; i++) {
  const res = rateLimiter.check(testKey, rlConfig);
  assert(`Request #${i + 1} permitted within sliding window`, res.allowed);
}

const excessRes = rateLimiter.check(testKey, rlConfig);
assert("Request #6 strictly blocked with retryAfter", !excessRes.allowed && excessRes.retryAfterSeconds > 0);

rateLimiter.reset(testKey);
assert("Reset successfully unlocks blocked client key", rateLimiter.check(testKey, rlConfig).allowed);

// ============================================================================
// 3. Concurrency Limiter & Load Governor
// ============================================================================
console.log("\n3. Concurrency Limiter & Throttling Semaphore:");

class ConcurrencyLimiter {
  constructor(options = {}) {
    this.activeCount = 0;
    this.queue = [];
    this.maxConcurrent = options.maxConcurrent || 60;
    this.maxQueueSize = options.maxQueueSize || 600;
  }

  async acquire() {
    if (this.activeCount < this.maxConcurrent) {
      this.activeCount++;
      return () => this.release();
    }

    if (this.queue.length >= this.maxQueueSize) {
      throw new Error("SERVER_LOAD_SHED: Peak capacity reached.");
    }

    return new Promise((resolve) => {
      this.queue.push(resolve);
    });
  }

  release() {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      if (next) {
        next(() => this.release());
        return;
      }
    }
    this.activeCount = Math.max(0, this.activeCount - 1);
  }

  async run(fn) {
    const release = await this.acquire();
    try {
      return await fn();
    } finally {
      release();
    }
  }
}

const limiter = new ConcurrencyLimiter({ maxConcurrent: 3, maxQueueSize: 10 });
let currentInFlight = 0;
let peakInFlight = 0;

const runWorker = async (id) => {
  return limiter.run(async () => {
    currentInFlight++;
    peakInFlight = Math.max(peakInFlight, currentInFlight);
    await new Promise((r) => setTimeout(r, 15));
    currentInFlight--;
    return `worker-${id}-done`;
  });
};

const workers = Array.from({ length: 9 }, (_, i) => runWorker(i));
await Promise.all(workers);

assert("Concurrency never exceeds maxConcurrent limit of 3", peakInFlight <= 3);
assert("All 9 concurrent workers resolved without dropping", currentInFlight === 0);

// ============================================================================
// 4. Token Generators & Math Verification
// ============================================================================
console.log("\n4. Token Generators & Math Calculations:");

function generateNssVolunteerCode() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NSS-VOL-2026-${rand}`;
}

function calculateNssTotalServiceHours(vols) {
  return vols.reduce((acc, v) => acc + (v.total_service_hours || 0), 0);
}

function calculateNssSpecialCampCompletionRate(vols) {
  if (!vols.length) return 0;
  const attended = vols.filter((v) => v.special_camp_attended).length;
  return Number(((attended / vols.length) * 100).toFixed(1));
}

const testCode = generateNssVolunteerCode();
assert("Generates valid NSS volunteer code format", /^NSS-VOL-2026-\d{4}$/.test(testCode));

const vols = [
  { total_service_hours: 120, special_camp_attended: true },
  { total_service_hours: 125, special_camp_attended: true },
  { total_service_hours: 95, special_camp_attended: false },
];
assert("Calculates total volunteer service hours accurately", calculateNssTotalServiceHours(vols) === 340);
assert("Calculates special camp completion rate", calculateNssSpecialCampCompletionRate(vols) === 66.7);

console.log("\n═".repeat(60));
console.log(`Unit Tests Passed: ${passed}`);
console.log(`Unit Tests Failed: ${failed}`);

if (failed === 0) {
  console.log("\n🎉 ALL UNIT TESTS PASSED SUCCESSFULLY!\n");
  process.exit(0);
} else {
  console.error(`\n❌ ${failed} unit tests failed.\n`);
  process.exit(1);
}
