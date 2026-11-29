/**
 * CampusLens AI — High-Throughput Sliding Window Rate Limiter
 * Guards endpoints against DoS, brute force, and credential stuffing
 * while allowing legitimate burst traffic from 500+ campus students.
 */

interface RateLimitRecord {
  timestamps: number[];
}

export interface RateLimitConfig {
  maxRequests: number; // Max requests allowed within window (e.g. 100)
  windowMs: number; // Time window in milliseconds (e.g. 60000)
  blockDurationMs?: number; // Optional penalty lockout period (e.g. 15000)
}

export class SlidingWindowRateLimiter {
  private store: Map<string, RateLimitRecord> = new Map();
  private blockedKeys: Map<string, number> = new Map();
  private cleanupTimer: NodeJS.Timeout | null = null;

  constructor() {
    // Periodically prune stale entries every 60 seconds
    this.cleanupTimer = setInterval(() => this.cleanup(), 60000);
    if (this.cleanupTimer && typeof this.cleanupTimer.unref === "function") {
      this.cleanupTimer.unref();
    }
  }

  /**
   * Evaluates if a request is permitted under rate limit thresholds.
   * Returns { allowed: boolean, remaining: number, resetMs: number, retryAfterSeconds: number }
   */
  check(key: string, config: RateLimitConfig) {
    const now = Date.now();

    // Check if key is temporarily locked out
    const blockExpiry = this.blockedKeys.get(key);
    if (blockExpiry) {
      if (now < blockExpiry) {
        const retryAfter = Math.ceil((blockExpiry - now) / 1000);
        return {
          allowed: false,
          remaining: 0,
          resetMs: blockExpiry - now,
          retryAfterSeconds: Math.max(1, retryAfter),
        };
      } else {
        this.blockedKeys.delete(key);
      }
    }

    let record = this.store.get(key);
    if (!record) {
      record = { timestamps: [] };
      this.store.set(key, record);
    }

    // Filter out timestamps outside the current window
    const windowStart = now - config.windowMs;
    record.timestamps = record.timestamps.filter((ts) => ts > windowStart);

    if (record.timestamps.length >= config.maxRequests) {
      if (config.blockDurationMs) {
        this.blockedKeys.set(key, now + config.blockDurationMs);
      }
      const oldestInWindow = record.timestamps[0] || windowStart;
      const resetMs = Math.max(0, oldestInWindow + config.windowMs - now);
      const retryAfter = Math.ceil(resetMs / 1000);

      return {
        allowed: false,
        remaining: 0,
        resetMs,
        retryAfterSeconds: Math.max(1, retryAfter),
      };
    }

    // Record this request
    record.timestamps.push(now);
    const remaining = config.maxRequests - record.timestamps.length;
    const resetMs = config.windowMs;

    return {
      allowed: true,
      remaining,
      resetMs,
      retryAfterSeconds: 0,
    };
  }

  /**
   * Resets rate limit for a specific key (e.g. upon successful authentication)
   */
  reset(key: string): void {
    this.store.delete(key);
    this.blockedKeys.delete(key);
  }

  /**
   * Prunes expired keys to prevent memory leaks during prolonged uptime
   */
  private cleanup(): void {
    const now = Date.now();
    // 5 minutes max retention for idle keys
    const threshold = now - 300000;

    for (const [key, record] of this.store.entries()) {
      record.timestamps = record.timestamps.filter((ts) => ts > threshold);
      if (record.timestamps.length === 0) {
        this.store.delete(key);
      }
    }

    for (const [key, expiry] of this.blockedKeys.entries()) {
      if (now >= expiry) {
        this.blockedKeys.delete(key);
      }
    }
  }

  /**
   * Current size of memory store
   */
  getTrackedKeyCount(): number {
    return this.store.size;
  }
}

// Global singleton rate limiters
export const globalRateLimiter = new SlidingWindowRateLimiter();

// Preconfigured rate limit policies
export const AUTH_RATE_LIMIT_POLICY: RateLimitConfig = {
  maxRequests: 50, // Allow up to 50 attempts per minute per IP
  windowMs: 60000,
  blockDurationMs: 15000, // 15 seconds temporary penalty on abuse
};

export const API_RATE_LIMIT_POLICY: RateLimitConfig = {
  maxRequests: 300, // 300 API requests per minute
  windowMs: 60000,
};
