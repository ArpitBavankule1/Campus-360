/**
 * CampusLens AI — High-Concurrency Governor & Semaphore
 * Prevents server crash / event-loop starvation when 300 to 500+ students
 * attempt simultaneous logins or burst API requests.
 */

export interface ConcurrencyOptions {
  maxConcurrent: number; // Maximum simultaneous operations (default: 60)
  maxQueueSize: number; // Maximum pending queued requests (default: 600)
  timeoutMs: number; // Maximum wait time in queue before timeout (default: 8000ms)
}

export class ConcurrencyLimiter {
  private activeCount: number = 0;
  private queue: Array<{
    resolve: (value: () => void) => void;
    reject: (reason: Error) => void;
    timer: NodeJS.Timeout;
  }> = [];

  private maxConcurrent: number;
  private maxQueueSize: number;
  private timeoutMs: number;

  constructor(options?: Partial<ConcurrencyOptions>) {
    this.maxConcurrent = options?.maxConcurrent ?? 60;
    this.maxQueueSize = options?.maxQueueSize ?? 600;
    this.timeoutMs = options?.timeoutMs ?? 8000;
  }

  /**
   * Acquire a slot to execute a high-concurrency operation.
   * If slots are full, queues with FIFO order up to maxQueueSize.
   * If queue is full, throws a capacity rejection error (HTTP 429).
   */
  async acquire(): Promise<() => void> {
    if (this.activeCount < this.maxConcurrent) {
      this.activeCount++;
      return () => this.release();
    }

    if (this.queue.length >= this.maxQueueSize) {
      throw new Error("SERVER_LOAD_SHED: System is at peak capacity. Please retry shortly.");
    }

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const index = this.queue.findIndex((item) => item.timer === timer);
        if (index !== -1) {
          this.queue.splice(index, 1);
        }
        reject(new Error("CONCURRENCY_TIMEOUT: Request timed out in concurrency queue."));
      }, this.timeoutMs);

      this.queue.push({
        resolve: (releaseFn) => {
          clearTimeout(timer);
          resolve(releaseFn);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
        timer,
      });
    });
  }

  /**
   * Release an acquired slot and dequeue next waiting request.
   */
  private release(): void {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      if (next) {
        next.resolve(() => this.release());
        return;
      }
    }
    this.activeCount = Math.max(0, this.activeCount - 1);
  }

  /**
   * Helper to execute an async task through the concurrency governor.
   */
  async run<T>(fn: () => Promise<T>): Promise<T> {
    const release = await this.acquire();
    try {
      return await fn();
    } finally {
      release();
    }
  }

  /**
   * Get current telemetry stats
   */
  getMetrics() {
    return {
      activeOperations: this.activeCount,
      queuedOperations: this.queue.length,
      maxConcurrent: this.maxConcurrent,
      maxQueueSize: this.maxQueueSize,
    };
  }
}

// Global shared auth and database concurrency governors
export const authConcurrencyLimiter = new ConcurrencyLimiter({
  maxConcurrent: 75,
  maxQueueSize: 600,
  timeoutMs: 10000,
});

export const apiConcurrencyLimiter = new ConcurrencyLimiter({
  maxConcurrent: 100,
  maxQueueSize: 800,
  timeoutMs: 12000,
});
